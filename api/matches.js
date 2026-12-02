export default async function handler(req, res) {
  try {
    // Abruf der 3K-Darts API für Event 1436 / Gruppe 34024
    const response = await fetch('https://portal.3k-darts.com/api/frontend/events/1436/phase/2130/group/34024/matches');
    const data = await response.json();

    const teamName = "Steeldart Reitland A";
    
    // Filtert nur die Spiele heraus, an denen eure Mannschaft beteiligt ist
    const matchesList = Array.isArray(data) ? data : (data.data || data.matches || []);
    const myMatches = matchesList.filter(m => 
      JSON.stringify(m).toLowerCase().includes(teamName.toLowerCase())
    );

    res.status(200).json({ matches: myMatches, raw_fallback: matchesList.slice(0, 2) });
  } catch (error) {
    res.status(500).json({ error: 'Fehler beim Laden von 3K-Darts', details: error.message });
  }
}

