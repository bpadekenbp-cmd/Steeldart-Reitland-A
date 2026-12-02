export default async function handler(req, res) {
  try {
    // Die offizielle API-Adresse eurer Gruppe bei 3K-Darts
    const url = 'https://portal.3k-darts.com/api/frontend/events/10/event/1436/phase/2130/group/34024/matches';
    
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept': 'application/json'
      }
    });

    const data = await response.json();
    const matchesList = Array.isArray(data) ? data : (data.data || data.matches || data.content || []);

    res.setHeader('Access-Control-Allow-Origin', '*');
    res.status(200).json({ matches: matchesList });
  } catch (error) {
    // Falls die direkte API blockiert, versuchen wir die HTML-Seite zu laden
    try {
      const htmlUrl = 'https://portal.3k-darts.com/frontend/events/10/event/1436/phase/2130/group/34024';
      const htmlRes = await fetch(htmlUrl);
      const htmlText = await htmlRes.text();
      
      res.status(200).json({ matches: [], raw: htmlText });
    } catch (err) {
      res.status(500).json({ error: 'Fehler beim Laden der 3K-Darts Daten', details: err.message });
    }
  }
}
