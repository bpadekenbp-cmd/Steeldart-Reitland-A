export default async function handler(req, res) {
  const urls = [
    'https://portal.3k-darts.com/api/frontend/events/10/event/1436/phase/2130/group/34024/matches',
    'https://portal.3k-darts.com/api/frontend/events/10/event/1436/phase/2130/group/34024',
    'https://portal.3k-darts.com/frontend/events/10/event/1436/phase/2130/group/34024'
  ];

  const headers = {
    'User-Agent': 'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
    'Accept': 'application/json, text/plain, */*'
  };

  for (const url of urls) {
    try {
      const response = await fetch(url, { headers });
      const text = await response.text();

      if (response.ok && (text.trim().startsWith('{') || text.trim().startsWith('['))) {
        const data = JSON.parse(text);
        const matches = extractMatches(data);
        if (matches.length > 0) {
          return res.status(200).json({ source: url, matches });
        }
      }
    } catch (e) {
      // Nächste URL probieren
    }
  }

  return res.status(200).json({ matches: [] });
}

function extractMatches(obj) {
  let results = [];
  function search(node) {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) {
      node.forEach(search);
      return;
    }
    const str = JSON.stringify(node).toLowerCase();
    // Sucht alle Spiel-Objekte, in denen "reitland" vorkommt
    if ((node.home_team || node.away_team || node.home || node.team1 || node.participant_home) && str.includes('reitland')) {
      results.push(node);
      return;
    }
    Object.values(node).forEach(search);
  }
  search(obj);
  return results;
}
