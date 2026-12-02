export default async function handler(req, res) {
  try {
    const url = 'https://portal.3k-darts.com/frontend/events/10/event/1436/phase/2130/group/34024';
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept': 'application/json, text/plain, */*'
      }
    });

    const text = await response.text();

    // Wir parsen die Daten oder geben sie im passenden Format zurück
    res.setHeader('Content-Type', 'application/json');
    res.status(200).json({ matches: [], raw: text });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
