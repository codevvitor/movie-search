const API_KEY = 'e029b5b6351870dfbe5ff937b873d05a';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMG_URL = 'https://image.tmdb.org/t/p/w300';

async function searchMovies(query) {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}&language=pt-BR`
  );
  const data = await response.json();
  return data.results;
}

function renderMovies(movies) {
  const results = document.getElementById('results');
  results.innerHTML = '';

  if (!movies.length) {
    results.innerHTML = '<p>Nenhum filme encontrado.</p>';
    return;
  }

  movies.forEach(movie => {
    const card = document.createElement('div');
    card.classList.add('movie-card');

    const poster = movie.poster_path
      ? `<img src="${IMG_URL}${movie.poster_path}" alt="${movie.title}">`
      : `<div class="no-poster">Sem imagem</div>`;

    const rating = movie.vote_average
      ? `⭐ ${movie.vote_average.toFixed(1)}`
      : 'Sem avaliação';

    card.innerHTML = `
      ${poster}
      <div class="movie-info">
        <div class="movie-title">${movie.title}</div>
        <div class="movie-rating">${rating}</div>
      </div>
    `;

    results.appendChild(card);
  });
}

async function handleSearch() {
  const input = document.getElementById('searchInput');
  const query = input.value.trim();

  if (!query) return;

  const movies = await searchMovies(query);
  renderMovies(movies);
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('searchBtn').addEventListener('click', handleSearch);
  document.getElementById('searchInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleSearch();
  });
});