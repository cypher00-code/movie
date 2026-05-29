const MOVIES = [
  {
    id: 1, title: "Inception", languages: ["English", "Hindi"],
    genres: ["Sci-Fi", "Thriller"], rating: 9.0, year: 2010,
    posterGradient: "scifi",
    posterUrl: "https://image.tmdb.org/t/p/w500/xlaY2zyzMfkhk0HSC5VUwzoZPU1.jpg",
    review: "A mind-bending masterpiece. Nolan crafts a labyrinth of dreams within dreams, delivering breathtaking visuals and a story that lingers long after the credits roll."
  },
  {
    id: 2, title: "The Dark Knight", languages: ["English", "Hindi"],
    genres: ["Action", "Thriller", "Crime"], rating: 9.3, year: 2008,
    posterGradient: "action",
    posterUrl: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    review: "Heath Ledger's Joker is iconic. This isn't just a superhero film — it's a riveting crime saga that redefined what comic book movies could achieve."
  },
  {
    id: 3, title: "Interstellar", languages: ["English", "Hindi"],
    genres: ["Sci-Fi", "Drama", "Adventure"], rating: 8.7, year: 2014,
    posterGradient: "scifi",
    posterUrl: "https://image.tmdb.org/t/p/w500/yQvGrMoipbRoddT0ZR8tPoR7NfX.jpg",
    review: "A cosmic odyssey powered by love and sacrifice. Stunning visuals of black holes and wormholes pair with Hans Zimmer's transcendent score."
  },
  {
    id: 4, title: "Oppenheimer", languages: ["English"],
    genres: ["Drama", "Biography"], rating: 8.9, year: 2023,
    posterGradient: "biography",
    posterUrl: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    review: "Nolan's most mature work — a haunting portrait of genius, guilt, and the atomic age. Cillian Murphy delivers a career-defining performance."
  },
  {
    id: 5, title: "The Shawshank Redemption", languages: ["English"],
    genres: ["Drama"], rating: 9.3, year: 1994,
    posterGradient: "drama",
    posterUrl: "https://image.tmdb.org/t/p/w500/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg",
    review: "Hope is a powerful thing. Tim Robbins and Morgan Freeman deliver performances of quiet brilliance in this timeless tale of resilience behind bars."
  },
  {
    id: 6, title: "Parasite", languages: ["Korean", "English"],
    genres: ["Thriller", "Drama", "Comedy"], rating: 8.6, year: 2019,
    posterGradient: "thriller",
    posterUrl: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    review: "Bong Joon-ho's Oscar-sweeping social satire is as unpredictable as it is devastating. Every frame is meticulously composed and thematically loaded."
  },
  {
    id: 7, title: "Dune: Part Two", languages: ["English"],
    genres: ["Sci-Fi", "Action", "Adventure"], rating: 8.6, year: 2024,
    posterGradient: "scifi",
    posterUrl: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    review: "Villeneuve delivers sci-fi grandeur at an unprecedented scale. The sandworm riding sequence alone is worth the price of IMAX admission."
  },
  {
    id: 8, title: "Spirited Away", languages: ["Japanese", "English"],
    genres: ["Fantasy", "Adventure", "Drama"], rating: 8.6, year: 2001,
    posterGradient: "fantasy",
    posterUrl: "https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg",
    review: "Miyazaki's magnum opus — a lush, dreamlike journey through a spirit world that enchants children and moves adults to tears. Pure animated poetry."
  },
  {
    id: 9, title: "Dangal", languages: ["Hindi", "Telugu", "Tamil"],
    genres: ["Sports", "Drama", "Biography"], rating: 8.4, year: 2016,
    posterGradient: "sports",
    posterUrl: "https://image.tmdb.org/t/p/w500/jLiA1WW3kL1K9lYfYmVj57RD74N.jpg",
    review: "Aamir Khan transforms into wrestler Mahavir Phogat in this rousing true story. An emotional powerhouse that champions women's empowerment through sport."
  },
  {
    id: 10, title: "3 Idiots", languages: ["Hindi", "Telugu", "Tamil"],
    genres: ["Comedy", "Drama"], rating: 8.4, year: 2009,
    posterGradient: "comedy",
    posterUrl: "https://image.tmdb.org/t/p/w500/66A9MqXOyVFCssoloscw79z8Tew.jpg",
    review: "A joyful rebellion against rote learning. Aamir Khan, Madhavan, and Sharman Joshi deliver laughs, tears, and a powerful message about following passion."
  },
  {
    id: 11, title: "Tumbbad", languages: ["Hindi"],
    genres: ["Horror", "Fantasy", "Thriller"], rating: 8.3, year: 2018,
    posterGradient: "horror",
    posterUrl: "https://image.tmdb.org/t/p/w500/tk1h0lXd0WkrVo4BC36sOO3gi9P.jpg",
    review: "A visual feast of folk horror. Tumbbad weaves mythology and greed into a genuinely terrifying, atmospheric tale unlike anything in Indian cinema."
  },
  {
    id: 12, title: "Gangs of Wasseypur", languages: ["Hindi"],
    genres: ["Crime", "Action", "Drama"], rating: 8.2, year: 2012,
    posterGradient: "crime",
    posterUrl: "https://image.tmdb.org/t/p/w500/xAy208Znkingmfnb5ZbULwLyIwW.jpg",
    review: "Anurag Kashyap's sprawling crime epic spans decades of blood feuds in Bihar. Raw, unrelenting, and featuring an electric soundtrack."
  },
  {
    id: 13, title: "Andhadhun", languages: ["Hindi", "Telugu", "Tamil"],
    genres: ["Thriller", "Crime", "Mystery"], rating: 8.3, year: 2018,
    posterGradient: "mystery",
    posterUrl: "https://image.tmdb.org/t/p/w500/dy3K6hNvwE05siGgiLJcEiwgpdO.jpg",
    review: "A blind pianist stumbles into a murder mystery — or does he? Sriram Raghavan crafts a wickedly entertaining puzzle that keeps you guessing till the end."
  },
  {
    id: 14, title: "Lagaan", languages: ["Hindi"],
    genres: ["Sports", "Drama"], rating: 8.1, year: 2001,
    posterGradient: "sports",
    posterUrl: "https://image.tmdb.org/t/p/w500/yNX9lFRAFeNLNRIXdqZK9gYrYKa.jpg",
    review: "Cricket meets colonialism in this Oscar-nominated epic. The final match sequence is among the most thrilling climaxes in Indian cinema history."
  },
  {
    id: 15, title: "Dil Chahta Hai", languages: ["Hindi"],
    genres: ["Romance", "Comedy", "Drama"], rating: 8.1, year: 2001,
    posterGradient: "romance",
    posterUrl: "https://image.tmdb.org/t/p/w500/c6Cicaf2FFmfcInfsbPTxMLk5CS.jpg",
    review: "The film that made Goa cool. A fresh, modern take on friendship and love that defined a generation of urban Indian youth."
  },
  {
    id: 16, title: "Baahubali 2: The Conclusion", languages: ["Telugu", "Hindi", "Tamil", "Malayalam"],
    genres: ["Action", "Drama", "Fantasy"], rating: 8.0, year: 2017,
    posterGradient: "fantasy",
    posterUrl: "https://image.tmdb.org/t/p/w500/21sC2assImQIYCEDA84Qh9d1RsK.jpg",
    review: "Rajamouli answers 'Why did Katappa kill Baahubali?' in the most spectacular way possible. A monumental achievement in Indian visual storytelling."
  },
  {
    id: 17, title: "RRR", languages: ["Telugu", "Hindi", "Tamil", "Malayalam"],
    genres: ["Action", "Drama"], rating: 7.8, year: 2022,
    posterGradient: "action",
    posterUrl: "https://image.tmdb.org/t/p/w500/u0XUBNQWlOvrh0Gd97ARGpIkL0.jpg",
    review: "Rajamouli unleashes pure cinematic adrenaline. The Naatu Naatu sequence is Oscar-winning joy, and the bromance between NTR and Ram Charan is legendary."
  },
  {
    id: 18, title: "Pushpa: The Rise", languages: ["Telugu", "Hindi", "Tamil", "Malayalam"],
    genres: ["Action", "Thriller"], rating: 7.6, year: 2021,
    posterGradient: "action",
    posterUrl: "https://image.tmdb.org/t/p/w500/oaRk2HgOirEeNuDCwwScmq7rKvS.jpg",
    review: "Allu Arjun commands every frame as the red sandalwood smuggler. The swag, dialogue delivery, and DSP's soundtrack created a cultural phenomenon."
  },
  {
    id: 19, title: "Eega", languages: ["Telugu", "Hindi", "Tamil"],
    genres: ["Fantasy", "Comedy", "Action"], rating: 7.9, year: 2012,
    posterGradient: "fantasy",
    posterUrl: "https://image.tmdb.org/t/p/w500/pX7fn4EZrg2YFlV4GNMIfHDOQZ6.jpg",
    review: "A man reincarnated as a housefly to avenge his murder — sounds absurd, yet Rajamouli makes it work brilliantly. Endlessly inventive and wildly fun."
  },
  {
    id: 20, title: "Vikram", languages: ["Tamil", "Telugu", "Hindi"],
    genres: ["Action", "Thriller"], rating: 8.4, year: 2022,
    posterGradient: "action",
    posterUrl: "https://image.tmdb.org/t/p/w500/774UV1aCURb4s4JfEFg3IEMu5Zj.jpg",
    review: "Lokesh Kanagaraj's action-packed thriller unites Kamal Haasan, Vijay Sethupathi, and Fahadh Faasil in an explosive cinematic universe entry."
  },
  {
    id: 21, title: "Super Deluxe", languages: ["Tamil"],
    genres: ["Drama", "Thriller", "Comedy"], rating: 8.4, year: 2019,
    posterGradient: "drama",
    posterUrl: "https://image.tmdb.org/t/p/w500/rTsYDdFWyw87CTk4YgJO6nYmVcJ.jpg",
    review: "Four interwoven stories explore identity, morality, and cosmic absurdity. Vijay Sethupathi's transgender performance is heart-wrenching and groundbreaking."
  },
  {
    id: 22, title: "Jai Bhim", languages: ["Tamil", "Telugu", "Hindi"],
    genres: ["Drama", "Crime"], rating: 8.7, year: 2021,
    posterGradient: "crime",
    posterUrl: "https://image.tmdb.org/t/p/w500/ehybiOtBUtrMkmtB39zQEtq1Jie.jpg",
    review: "Suriya delivers a powerful courtroom drama based on true events of caste injustice. Raw, unflinching, and deeply important storytelling."
  },
  {
    id: 23, title: "Drishyam", languages: ["Malayalam", "Hindi", "Telugu", "Tamil"],
    genres: ["Thriller", "Crime", "Drama"], rating: 8.5, year: 2013,
    posterGradient: "thriller",
    posterUrl: "https://image.tmdb.org/t/p/w500/456FlpiU1iOBnaOxSd783QhZKWw.jpg",
    review: "Mohanlal is magnetic as a simple man who outsmarts the police to protect his family. Jeethu Joseph crafts a masterclass in slow-burn suspense."
  },
  {
    id: 24, title: "Premam", languages: ["Malayalam"],
    genres: ["Romance", "Drama", "Comedy"], rating: 8.0, year: 2015,
    posterGradient: "romance",
    posterUrl: "https://image.tmdb.org/t/p/w500/wfMgsfDrtouYOM6MbrkHtU96Xij.jpg",
    review: "A fresh, visually gorgeous love story across three phases of life. Nivin Pauly's charm and Alphonse Puthren's direction make this a modern classic."
  },
  {
    id: 25, title: "Minnal Murali", languages: ["Malayalam", "Hindi", "Telugu", "Tamil"],
    genres: ["Superhero", "Action", "Drama"], rating: 7.8, year: 2021,
    posterGradient: "superhero",
    posterUrl: "https://image.tmdb.org/t/p/w500/efetKFDyptrRpoHBb103Tg3Auw5.jpg",
    review: "India's most grounded superhero film. Tovino Thomas shines as a tailor-turned-hero in rural Kerala, blending heart, humor, and thrilling action."
  }
];

var GENRE_PALETTES = {
  action:    { bg: ['#b91c1c','#dc2626','#f97316'] },
  drama:     { bg: ['#1e3a5f','#2563eb','#6366f1'] },
  scifi:     { bg: ['#0c4a6e','#0ea5e9','#22d3ee'] },
  thriller:  { bg: ['#1c1917','#57534e','#78716c'] },
  comedy:    { bg: ['#b45309','#f59e0b','#fbbf24'] },
  romance:   { bg: ['#be185d','#ec4899','#f472b6'] },
  crime:     { bg: ['#1e1b4b','#4338ca','#6366f1'] },
  horror:    { bg: ['#14532d','#166534','#4ade80'] },
  sports:    { bg: ['#065f46','#059669','#34d399'] },
  fantasy:   { bg: ['#581c87','#7c3aed','#a78bfa'] },
  superhero: { bg: ['#b91c1c','#7c3aed','#2563eb'] },
  biography: { bg: ['#78350f','#b45309','#d97706'] },
  adventure: { bg: ['#065f46','#0d9488','#2dd4bf'] },
  mystery:   { bg: ['#1e1b4b','#312e81','#4f46e5'] },
  default:   { bg: ['#1f1f30','#2a2a40','#3a3a55'] }
};

var STORAGE_KEY = "cinevault_data";
var currentTab = "all";
var userData = loadUserData();

function loadUserData() {
  try { var r = localStorage.getItem(STORAGE_KEY); if (r) return JSON.parse(r); } catch(e) {}
  return { watched: [], wishlist: [] };
}

function saveUserData() { localStorage.setItem(STORAGE_KEY, JSON.stringify(userData)); }
function isWatched(id) { return userData.watched.includes(id); }
function isWishlisted(id) { return userData.wishlist.includes(id); }

function toggleWatched(id) {
  var idx = userData.watched.indexOf(id);
  if (idx > -1) { userData.watched.splice(idx, 1); showToast("✅", "Removed from Watched"); }
  else { userData.watched.push(id); showToast("✅", "Marked as Watched!"); }
  saveUserData(); renderAll(); updateModalButtons(id);
}

function toggleWishlist(id) {
  var idx = userData.wishlist.indexOf(id);
  if (idx > -1) { userData.wishlist.splice(idx, 1); showToast("🔖", "Removed from Wishlist"); }
  else { userData.wishlist.push(id); showToast("🔖", "Added to Wishlist!"); }
  saveUserData(); renderAll(); updateModalButtons(id);
}

function getFilteredMovies() {
  var searchVal = document.getElementById("searchInput").value.toLowerCase().trim();
  var langVal = document.getElementById("filterLanguage").value;
  var genreVal = document.getElementById("filterGenre").value;
  var list = MOVIES.slice();

  if (currentTab === "watched") list = list.filter(function(m) { return isWatched(m.id); });
  else if (currentTab === "wishlist") list = list.filter(function(m) { return isWishlisted(m.id); });
  if (langVal !== "all") list = list.filter(function(m) { return m.languages.includes(langVal); });
  if (genreVal !== "all") list = list.filter(function(m) { return m.genres.includes(genreVal); });
  if (searchVal) list = list.filter(function(m) {
    return m.title.toLowerCase().includes(searchVal) ||
      m.genres.some(function(g) { return g.toLowerCase().includes(searchVal); }) ||
      m.languages.some(function(l) { return l.toLowerCase().includes(searchVal); }) ||
      m.review.toLowerCase().includes(searchVal);
  });
  return list;
}

function makeStars(rating) {
  var full = Math.floor(rating), s = '';
  for (var i = 0; i < 5; i++) {
    s += (i < Math.min(full, 5) || (i === full && rating % 1 >= 0.3)) ? '★' : '☆';
  }
  return s;
}

function getFallbackStyle(movie) {
  var p = GENRE_PALETTES[movie.posterGradient] || GENRE_PALETTES.default;
  return 'background:linear-gradient(135deg,' + p.bg.join(',') + ')';
}

function createMovieCard(movie, index) {
  var watched = isWatched(movie.id), wishlisted = isWishlisted(movie.id);
  var card = document.createElement("div");
  card.className = "movie-card";
  card.style.setProperty("--card-index", index);

  var ribbonHTML = '';
  if (watched || wishlisted) {
    ribbonHTML = '<div class="card-status-ribbon">';
    if (watched)    ribbonHTML += '<span class="ribbon-badge ribbon-watched">✅</span>';
    if (wishlisted) ribbonHTML += '<span class="ribbon-badge ribbon-wishlist">🔖</span>';
    ribbonHTML += '</div>';
  }

  var langBadges = movie.languages.map(function(l) {
    return '<span class="card-language-badge">' + l + '</span>';
  }).join('');

  var genreTags = movie.genres.map(function(g) {
    return '<span class="card-genre">' + g + '</span>';
  }).join('');

  var stars = makeStars(movie.rating);
  var fbStyle = getFallbackStyle(movie);

  card.innerHTML =
    ribbonHTML +
    '<img class="card-poster-img" src="' + movie.posterUrl + '" alt="' + movie.title + '" loading="lazy" onerror="this.style.display=\'none\'" />' +
    '<div class="card-poster-fallback" style="' + fbStyle + ';display:none"><span class="poster-initial">' + movie.title.charAt(0) + '</span></div>' +

    '<div class="card-base-info">' +
      '<div class="base-lang">' + langBadges + '</div>' +
      '<h3 class="base-title">' + movie.title + '</h3>' +
      '<div class="base-rating"><span class="star-gold">' + stars + '</span> <span class="score-gold">' + movie.rating.toFixed(1) + '</span></div>' +
    '</div>' +

    '<div class="card-hover-panel">' +
      '<div class="hover-lang">' + langBadges + '</div>' +
      '<h3 class="hover-title">' + movie.title + '</h3>' +
      '<div class="hover-year">🗓️ ' + movie.year + '</div>' +
      '<div class="hover-rating"><span class="star-gold">' + stars + '</span> <span class="score-gold">' + movie.rating.toFixed(1) + ' / 10</span></div>' +
      '<div class="hover-genres">' + genreTags + '</div>' +
      '<p class="hover-review">' + movie.review + '</p>' +
      '<div class="hover-actions">' +
        '<button class="action-btn ' + (watched ? 'watched-active' : '') + '" onclick="event.stopPropagation();toggleWatched(' + movie.id + ')" id="watched-btn-' + movie.id + '">' +
          '<span>' + (watched ? '✅' : '☑️') + '</span>' + (watched ? 'Watched' : 'Mark Watched') +
        '</button>' +
        '<button class="action-btn ' + (wishlisted ? 'wishlist-active' : '') + '" onclick="event.stopPropagation();toggleWishlist(' + movie.id + ')" id="wishlist-btn-' + movie.id + '">' +
          '<span>' + (wishlisted ? '🔖' : '📌') + '</span>' + (wishlisted ? 'Wishlisted' : 'Wishlist') +
        '</button>' +
      '</div>' +
    '</div>';

  card.addEventListener('mouseenter', function() {
    var img = card.querySelector('.card-poster-img');
    var fallback = card.querySelector('.card-poster-fallback');
    if (img && img.style.display === 'none' && fallback) {
      fallback.style.display = 'flex';
    }
  });

  return card;
}

function renderMovieGrid() {
  var grid = document.getElementById("movieGrid");
  var movies = getFilteredMovies();
  grid.innerHTML = '';
  if (movies.length === 0) {
    var icon = currentTab==='watched' ? '👀' : currentTab==='wishlist' ? '📋' : '🎬';
    var title = currentTab==='watched' ? 'No watched movies yet' : currentTab==='wishlist' ? 'Your wishlist is empty' : 'No movies found';
    var text = currentTab==='watched' ? 'Mark films as watched!' : currentTab==='wishlist' ? 'Add some to your wishlist!' : 'Try adjusting your filters.';
    grid.innerHTML = '<div class="empty-state"><div class="empty-icon">' + icon + '</div><h3 class="empty-title">' + title + '</h3><p class="empty-text">' + text + '</p></div>';
    return;
  }
  movies.forEach(function(movie, idx) { grid.appendChild(createMovieCard(movie, idx)); });
}

function updateCounts() {
  document.getElementById("count-all").textContent = MOVIES.length;
  document.getElementById("count-watched").textContent = userData.watched.length;
  document.getElementById("count-wishlist").textContent = userData.wishlist.length;
}

function updateStats() {
  var movies = getFilteredMovies();
  var label = currentTab==="watched" ? "watched" : currentTab==="wishlist" ? "wishlisted" : "all";
  document.getElementById("statsText").innerHTML = 'Showing <strong>' + movies.length + '</strong> ' + label + ' movie' + (movies.length !== 1 ? 's' : '');
}

function renderAll() { renderMovieGrid(); updateCounts(); updateStats(); }

function switchTab(tab) {
  currentTab = tab;
  document.querySelectorAll('.nav-tab').forEach(function(t) { t.classList.toggle('active', t.dataset.tab === tab); });
  renderAll();
}

function showToast(icon, message) {
  var container = document.getElementById("toastContainer");
  var toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = '<span class="toast-icon">' + icon + '</span>' + message;
  container.appendChild(toast);
  setTimeout(function() { if (toast.parentNode) toast.remove(); }, 3000);
}

var currentSuggestionId = null;

function showRandomSuggestion() {
  var movie = MOVIES[Math.floor(Math.random() * MOVIES.length)];
  while (MOVIES.length > 1 && movie.id === currentSuggestionId) {
    movie = MOVIES[Math.floor(Math.random() * MOVIES.length)];
  }
  populateSuggestionModal(movie);
}

function reshuffleSuggestion() {
  var btn = document.querySelector('.modal-reshuffle');
  if (btn) { btn.classList.add('reshuffling'); setTimeout(function(){ btn.classList.remove('reshuffling'); }, 450); }
  var movie = MOVIES[Math.floor(Math.random() * MOVIES.length)];
  while (MOVIES.length > 1 && movie.id === currentSuggestionId) {
    movie = MOVIES[Math.floor(Math.random() * MOVIES.length)];
  }
  populateSuggestionModal(movie);
}

function populateSuggestionModal(movie) {
  currentSuggestionId = movie.id;
  var fbStyle = getFallbackStyle(movie);
  var posterEl = document.getElementById("modalPoster");
  posterEl.innerHTML =
    '<img src="' + movie.posterUrl + '" alt="' + movie.title + '" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\';" />' +
    '<div class="card-poster-fallback" style="' + fbStyle + ';display:none;"><span class="poster-initial">' + movie.title.charAt(0) + '</span></div>';

  document.getElementById("modalBadges").innerHTML = movie.languages.map(function(l) { return '<span class="card-language-badge">' + l + '</span>'; }).join('');
  document.getElementById("modalTitle").textContent = movie.title + ' (' + movie.year + ')';
  document.getElementById("modalMeta").innerHTML =
    '<div class="card-rating"><span class="star-gold">' + makeStars(movie.rating) + '</span><span class="score-gold"> ' + movie.rating.toFixed(1) + '</span></div>' +
    movie.genres.map(function(g) { return '<span class="card-genre">' + g + '</span>'; }).join('');
  document.getElementById("modalReview").textContent = movie.review;

  var watched = isWatched(movie.id), wishlisted = isWishlisted(movie.id);
  var wBtn = document.getElementById("modalWatchedBtn");
  var wiBtn = document.getElementById("modalWishlistBtn");
  wBtn.className = 'action-btn' + (watched ? ' watched-active' : '');
  wBtn.innerHTML = '<span>' + (watched ? '✅' : '☑️') + '</span>' + (watched ? 'Watched' : 'Watched');
  wBtn.onclick = function() { toggleWatched(movie.id); };
  wiBtn.className = 'action-btn' + (wishlisted ? ' wishlist-active' : '');
  wiBtn.innerHTML = '<span>' + (wishlisted ? '🔖' : '📌') + '</span>' + (wishlisted ? 'Wishlisted' : 'Wishlist');
  wiBtn.onclick = function() { toggleWishlist(movie.id); };

  document.getElementById('suggestionModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function updateModalButtons(movieId) {
  if (currentSuggestionId !== movieId) return;
  var movie = MOVIES.find(function(m) { return m.id === movieId; });
  if (!movie) return;
  var watched = isWatched(movieId), wishlisted = isWishlisted(movieId);
  var wBtn = document.getElementById("modalWatchedBtn");
  var wiBtn = document.getElementById("modalWishlistBtn");
  if (wBtn) { wBtn.className = 'action-btn' + (watched ? ' watched-active' : ''); wBtn.innerHTML = '<span>' + (watched ? '✅' : '☑️') + '</span>' + (watched ? 'Watched' : 'Watched'); }
  if (wiBtn) { wiBtn.className = 'action-btn' + (wishlisted ? ' wishlist-active' : ''); wiBtn.innerHTML = '<span>' + (wishlisted ? '🔖' : '📌') + '</span>' + (wishlisted ? 'Wishlisted' : 'Wishlist'); }
}

function closeSuggestion(e) {
  if (e.target === document.getElementById("suggestionModal")) closeSuggestionForce();
}

function closeSuggestionForce() {
  document.getElementById("suggestionModal").classList.remove("active");
  document.body.style.overflow = "";
}

document.addEventListener("DOMContentLoaded", function() {
  document.querySelectorAll('.nav-tab').forEach(function(tab) {
    tab.addEventListener('click', function() { switchTab(tab.dataset.tab); });
  });
  document.getElementById("filterLanguage").addEventListener("change", renderAll);
  document.getElementById("filterGenre").addEventListener("change", renderAll);
  var searchTimeout;
  document.getElementById("searchInput").addEventListener("input", function() {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(renderAll, 200);
  });
  document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") closeSuggestionForce();
  });
  renderAll();
});
