export default async function handler(req, res) {
  try {
    const url = 'https://portal.3k-darts.com/api/frontend/events/1436/phase/2130/group/34024/matches';
    
    // Wichtig: 3K-Darts blockiert Anfragen ohne User-Agent, daher tarnen wir uns als Browser
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'application/json'
      }
    });

    const data = await response.json();
    const matchesList = Array.isArray(data) ? data : (data.data || data.matches || []);
    
    // Nach unserer Mannschaft filtern
    const teamName = "Steeldart Reitland";
    const myMatches = matchesList.filter(m => 
      JSON.stringify(m).toLowerCase().includes(teamName.toLowerCase())
    );

    res.status(200).json({ 
      matches: myMatches.length > 0 ? myMatches : matchesList, 
      raw_fallback: matchesList.slice(0, 5) 
    });
  } catch (error) {
    res.status(500).json({ error: 'Fehler beim Laden von 3K-Darts', details: error.message });
  }
}
