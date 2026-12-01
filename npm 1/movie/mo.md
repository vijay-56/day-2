<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Movie Suggester</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f4f4f4;
        }
        h1 {
            text-align: center;
            color: #333;
        }
        .container {
            background: white;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 0 10px rgba(0,0,0,0.1);
        }
        select, button {
            padding: 10px;
            margin: 10px 0;
            font-size: 16px;
        }
        button {
            background-color: #4CAF50;
            color: white;
            border: none;
            cursor: pointer;
            border-radius: 4px;
        }
        button:hover {
            background-color: #45a049;
        }
        .movie {
            background: #f9f9f9;
            border: 1px solid #ddd;
            border-radius: 4px;
            padding: 15px;
            margin: 10px 0;
        }
        .movie h3 {
            margin-top: 0;
            color: #333;
        }
        .movie p {
            margin: 5px 0;
        }
    </style>
</head>
<body>
    <h1>Movie Suggester</h1>
    <div class="container">
        <label for="genre">Select a genre:</label>
        <select id="genre">
            <option value="">--Choose a genre--</option>
            <option value="Action">Action</option>
            <option value="Comedy">Comedy</option>
            <option value="Drama">Drama</option>
            <option value="Sci-Fi">Sci-Fi</option>
            <option value="Crime">Crime</option>
        </select>
        <button id="suggest-btn">Suggest a Movie</button>
        <div id="movie-display"></div>
    </div>

    <script>
        const movies = [
            { title: 'The Dark Knight', genre: 'Action', year: 2008, rating: 9.0 },
            { title: 'Inception', genre: 'Sci-Fi', year: 2010, rating: 8.8 },
            { title: 'The Shawshank Redemption', genre: 'Drama', year: 1994, rating: 9.3 },
            { title: 'Pulp Fiction', genre: 'Crime', year: 1994, rating: 8.9 },
            { title: 'The Avengers', genre: 'Action', year: 2012, rating: 8.0 },
            { title: 'Interstellar', genre: 'Sci-Fi', year: 2014, rating: 8.6 },
            { title: 'Forrest Gump', genre: 'Drama', year: 1994, rating: 8.8 },
            { title: 'The Godfather', genre: 'Crime', year: 1972, rating: 9.2 },
            { title: 'Guardians of the Galaxy', genre: 'Action', year: 2014, rating: 8.0 },
            { title: 'The Matrix', genre: 'Sci-Fi', year: 1999, rating: 8.7 },
            { title: 'Goodfellas', genre: 'Crime', year: 1990, rating: 8.7 },
            { title: 'The Hangover', genre: 'Comedy', year: 2009, rating: 7.7 },
            { title: 'Superbad', genre: 'Comedy', year: 2007, rating: 7.6 },
            { title: 'The Grand Budapest Hotel', genre: 'Comedy', year: 2014, rating: 8.1 },
            { title: 'Groundhog Day', genre: 'Comedy', year: 1993, rating: 8.0 }
        ];

        document.getElementById('suggest-btn').addEventListener('click', function() {
            const selectedGenre = document.getElementById('genre').value;
            if (!selectedGenre) {
                alert('Please select a genre first!');
                return;
            }

            const filteredMovies = movies.filter(movie => movie.genre === selectedGenre);
            if (filteredMovies.length === 0) {
                document.getElementById('movie-display').innerHTML = '<p>No movies found for this genre.</p>';
                return;
            }

            const randomMovie = filteredMovies[Math.floor(Math.random() * filteredMovies.length)];
            displayMovie(randomMovie);
        });

        function displayMovie(movie) {
            const movieDiv = document.createElement('div');
            movieDiv.className = 'movie';
            movieDiv.innerHTML = `
                <h3>${movie.title}</h3>
                <p><strong>Genre:</strong> ${movie.genre}</p>
                <p><strong>Year:</strong> ${movie.year}</p>
                <p><strong>Rating:</strong> ${movie.rating}/10</p>
            `;
            document.getElementById('movie-display').innerHTML = '';
            document.getElementById('movie-display').appendChild(movieDiv);
        }
    </script>
</body>
</html># Code Citations

## License: unknown
https://github.com/AkshayPrasad25/JavaScript_Bootcamp/blob/1e87ac5184f0c80b8088a6bec17d2bea69f9cef0/MapFilter/app.js

```
{ title: 'The Shawshank Redemption', genre: 'Drama', year: 1994, rating: 9.3 },
  { title: 'The Godfather', genre: 'Crime', year: 1972, rating: 9.2 },
  { title: 'The Dark Knight', genre: 'Action', year: 2008, rating: 9.0 },
  { title: 'Pulp Fiction', genre: 'Crime', year: 1994, rating: 8.9 },
  { title: 'Forrest Gump', genre: 'Drama', year: 1994, rating: 8.8 },
  {
```


## License: unknown
https://github.com/AnkitaKengale23/Array-mapping-and-filtering-in-javascript/blob/b075d567492d20e2bfa288575052348435439a4f/data_operations.js

```
{ title: 'The Shawshank Redemption', genre: 'Drama', year: 1994, rating: 9.3 },
  { title: 'The Godfather', genre: 'Crime', year: 1972, rating: 9.2 },
  { title: 'The Dark Knight', genre: 'Action', year: 2008, rating: 9.0 },
  { title: 'Pulp Fiction', genre: 'Crime', year: 1994, rating: 8.9 },
  { title: 'Forrest Gump', genre: 'Drama', year: 1994, rating: 8.8 },
  {
```


## License: unknown
https://github.com/arjun258/arrays-mapping-assignment/blob/b92b5e5d82e01bcb258f6efd1877779d57ecd82d/app.js

```
{ title: 'The Shawshank Redemption', genre: 'Drama', year: 1994, rating: 9.3 },
  { title: 'The Godfather', genre: 'Crime', year: 1972, rating: 9.2 },
  { title: 'The Dark Knight', genre: 'Action', year: 2008, rating: 9.0 },
  { title: 'Pulp Fiction', genre: 'Crime', year: 1994, rating: 8.9 },
  { title: 'Forrest Gump', genre: 'Drama', year: 1994, rating: 8.8 },
  {
```

