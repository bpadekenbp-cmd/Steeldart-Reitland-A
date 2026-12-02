export default async function handler(req, res) {
  try {
    const url = 'https://portal.3k-darts.com/api/frontend/events/1436/phase/2130/group/34024/matches';
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept': 'application/json'
      }
    });
    const data = await response.json();
    const matchesList = Array.isArray(data) ? data : (data.data || data.matches || []);
    res.status(200).json({ matches: matchesList });
  } catch (error) {
    res.status(500).json({ error: 'Fehler beim Laden', details: error.message });
  }
}
