const user = 'abdullahverse9176'

async function read(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(6000) })
  if (!response.ok) return null
  return url.startsWith('https://api.') ? response.json() : response.text()
}

export async function GET() {
  const api = 'https://api.github.com'
  const [html, repos, search] = await Promise.all([
    read(`https://github.com/users/${user}/contributions`),
    read(`${api}/users/${user}/repos?type=owner&sort=pushed&per_page=100`),
    read(`${api}/search/commits?q=author:${user}&sort=author-date&order=desc&per_page=3`),
  ].map(request => request.catch(() => null)))

  // GitHub's public calendar is grouped by weekday, not by date.
  const days = Array.from((html || '').matchAll(/data-date="([\d-]+)"[^>]*data-level="([0-4])"/g),
    ([, date, level]) => [date, Number(level)]).sort(([a], [b]) => a.localeCompare(b))
  const owned = (repos || []).filter(repo => !repo.fork)
  const counts = {}
  for (const { language } of owned) {
    if (language) counts[language] = (counts[language] || 0) + 1
  }
  const languages = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 4)
  const featured = ['service-markaz-app', 'rag-ai-assistant', 'site-equipment-ledger']
  const projects = owned.filter(repo => featured.includes(repo.name))
    .map(({ name, language }) => ({ name, language }))
  const commits = (search?.items || []).map(({ html_url, repository, commit }) => ({
    url: html_url, repo: repository.name, message: commit.message.split('\n')[0].slice(0, 120),
    date: commit.author.date.slice(0, 10),
  }))
  return Response.json({ days, languages, projects, commits }, {
    headers: { 'Cache-Control': 'public, max-age=300, s-maxage=1800, stale-while-revalidate=3600' },
  })
}
