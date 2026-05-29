const https = require('https');

const ttIds = {
  'Inception': 'tt1375666',
  'The Dark Knight': 'tt0468569',
  'Interstellar': 'tt0816692',
  'Oppenheimer': 'tt15398776',
  'The Shawshank Redemption': 'tt0111161',
  'Parasite': 'tt6751668',
  'Dune: Part Two': 'tt15239678',
  'Spirited Away': 'tt0245429',
  'Dangal': 'tt5074352',
  '3 Idiots': 'tt1187043',
  'Tumbbad': 'tt8239946',
  'Gangs of Wasseypur': 'tt1954470',
  'Andhadhun': 'tt8108198',
  'Lagaan': 'tt0169102',
  'Dil Chahta Hai': 'tt0292490',
  'Baahubali 2: The Conclusion': 'tt4849438',
  'RRR': 'tt8178634',
  'Pushpa: The Rise': 'tt9389998',
  'Eega': 'tt2258337',
  'Vikram': 'tt9179430',
  'Super Deluxe': 'tt7010780',
  'Jai Bhim': 'tt15097216',
  'Drishyam': 'tt3415174',
  'Premam': 'tt4314244',
  'Minnal Murali': 'tt10806040'
};

function getPoster(id) {
  return new Promise(res => {
    https.get('https://www.imdb.com/title/' + id + '/', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/109.0.0.0 Safari/537.36'
      }
    }, r => {
      let d = '';
      r.on('data', c => d += c);
      r.on('end', () => {
        const m = d.match(/<meta property="og:image" content="([^"]+)"/);
        res(m ? m[1] : null);
      });
    }).on('error', () => res(null));
  });
}

async function run() {
  const result = {};
  for (const [title, id] of Object.entries(ttIds)) {
    const url = await getPoster(id);
    result[title] = url;
    console.log(title, url);
    await new Promise(r => setTimeout(r, 500));
  }
  require('fs').writeFileSync('posters.json', JSON.stringify(result, null, 2));
}

run();
