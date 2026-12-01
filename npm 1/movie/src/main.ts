import './style.css'

interface Movie {
  title: string;
  genre: string;
  year: number;
  rating: number;
}

const movies: Movie[] = [
  { title: 'The Shawshank Redemption', genre: 'Drama', year: 1994, rating: 9.3 },
  { title: 'The Godfather', genre: 'Crime', year: 1972, rating: 9.2 },
  { title: 'The Dark Knight', genre: 'Action', year: 2008, rating: 9.0 },
  { title: 'Pulp Fiction', genre: 'Crime', year: 1994, rating: 8.9 },
  { title: 'Forrest Gump', genre: 'Drama', year: 1994, rating: 8.8 },
  { title: 'Inception', genre: 'Sci-Fi', year: 2010, rating: 8.8 },
  { title: 'The Matrix', genre: 'Sci-Fi', year: 1999, rating: 8.7 },
  { title: 'Goodfellas', genre: 'Crime', year: 1990, rating: 8.7 },
  { title: 'One Flew Over the Cuckoo\'s Nest', genre: 'Drama', year: 1975, rating: 8.7 },
  { title: 'Se7en', genre: 'Crime', year: 1995, rating: 8.6 },
];

function displayMovies(movieList: Movie[]) {
  const movieContainer = document.getElementById('movies')!;
  movieContainer.innerHTML = '';
  movieList.forEach(movie => {
    const movieDiv = document.createElement('div');
    movieDiv.className = 'movie';
    movieDiv.innerHTML = `
      <h3>${movie.title}</h3>
      <p>Genre: ${movie.genre}</p>
      <p>Year: ${movie.year}</p>
      <p>Rating: ${movie.rating}/10</p>
    `;
    movieContainer.appendChild(movieDiv);
  });
}

function getRandomRecommendation() {
  const randomIndex = Math.floor(Math.random() * movies.length);
  displayMovies([movies[randomIndex]]);
}

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <h1>Movie Recommendations</h1>
  <button id="random-btn">Get Random Recommendation</button>
  <button id="all-btn">Show All Movies</button>
  <div id="movies"></div>
`;

document.getElementById('random-btn')!.addEventListener('click', getRandomRecommendation);
document.getElementById('all-btn')!.addEventListener('click', () => displayMovies(movies));

// Initially show all movies
displayMovies(movies);
      <li><a href="https://bsky.app/profile/vite.dev" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#bluesky-icon"></use></svg>Bluesky</a></li>
    </ul>
  </div>
</section>

<div class="ticks"></div>
<section id="spacer"></section>
`

setupCounter(document.querySelector<HTMLButtonElement>('#counter')!)
