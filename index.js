const movies = [
  {
    id: 1,
    name: "Leo",
    price: 180,
    rating: 4.7,
    poster: "https://resizing.flixster.com/-BOvYVtW6LKWOdfbFz12hVdYzGk=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzL2RlNzVkZjM0LWRiZmEtNGE0YS1hYTUyLTU1YzlhYjQwMzViZi5qcGc="
  },
  {
    id: 2,
    name: "Jailer",
    price: 150,
    rating: 2.2,
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRomcnIbTiziW7MkyBGKA5PF2SmVoHA4sTZQA&s"
  },
  {
    id: 3,
    name: "RRR",
    price: 200,
    rating: 3.2,
    poster: "https://upload.wikimedia.org/wikipedia/en/d/d7/RRR_Poster.jpg"
  },
  {
    id: 4,
    name: "Happy raj",
    price: 300,
    rating: 4.2,
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScjZQOEvyCwjCnwk172ZsldtI9nXhT6HkgBw&s"
  },
  {
    id: 5,
    name: "Hi Naina",
    price: 350,
    rating: 5.0,
    poster: "https://upload.wikimedia.org/wikipedia/en/d/d7/Hi_Nanna_poster.jpg"
  },
  {
    id: 6,
    name: "Youth",
    price: 400,
    rating: 3.0,
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0hK2ycmTMWF5eBmEu_C86pd8lUU8v7T8l2A&s"
  },
  {
    id: 7,
    name: "With Love",
    price: 200,
    rating: 4.1,
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlI8-laweMb5IjYLwm3uUppJlPAh5BMvDpQw&s"
  },
  {
    id: 8,
    name: "Nanban",
    price: 300,
    rating: 4.5,
    poster: "https://m.media-amazon.com/images/M/MV5BNWY4YThjYzYtNWVhMC00YzZkLWI2ZDktYzAzYzIwNDM5ZjY3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
  },
  {
    id: 9,
    name: "Fidaa",
    price: 340,
    rating: 4.9,
    poster: "https://m.media-amazon.com/images/M/MV5BYTZjYjhlZTMtYzg1OC00OWYwLThhNGEtY2M2MmNjM2FmMzhiXkEyXkFqcGc@._V1_.jpg"
  },
  {
    id: 10,
    name: "Raja Rani",
    price: 250,
    rating: 3.9,
    poster: "https://media-cache.cinematerial.com/p/500x/srleqm8b/raja-rani-indian-movie-poster.jpg?v=1456496467"
  }
];

const container = document.getElementById("movie-container");


function createMovieCard(movie) {
  const card = document.createElement("div");
  card.classList.add("movie-card");

  // card.innerHTML = `
  //   <img src="${movie.poster}" class="poster">
  //   <h3>${movie.name}</h3>
  //   <p>₹${movie.price}</p>
  //   <p class="rating">${getStars(movie.rating)} (${movie.rating})</p>
  //   <button onclick="selectMovie(${movie.id})">Book Now</button>
  // `;
card.innerHTML = `
  <img src="${movie.poster}" class="poster">
  <h3>${movie.name}</h3>
  <p class="rating">${getStars(movie.rating)} (${movie.rating})</p>
  <p>₹${movie.price}</p>
  <button onclick="selectMovie(${movie.id})">Book Now</button>
`;
  container.appendChild(card);
}


movies.forEach(movie => createMovieCard(movie));


function selectMovie(id) {
  const movie = movies.find(m => m.id === id);

 
  localStorage.setItem("selectedMovie", JSON.stringify(movie));

  
  window.location.href = "seat.html";
}


const searchInput = document.getElementById("search");

searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();

  container.innerHTML = "";

  movies
    .filter(movie => movie.name.toLowerCase().includes(value))
    .forEach(movie => createMovieCard(movie));
});

function getStars(rating) {
  let stars = "";
  for (let i = 1; i <= 5; i++) {
    stars += i <= Math.floor(rating) ? "⭐" : "☆";
  }
  return stars;
}

if (selectedMovie && selectedMovie.trailer) {
  const video = document.getElementById("bg-trailer");
  const source = document.getElementById("trailer-source");

  source.src = selectedMovie.trailer;
  video.load();
}


// const searchInput = document.getElementById("search");
// const contain = document.getElementById("movie-container");

// searchInput.addEventListener("input", () => {
//   const value = searchInput.value.toLowerCase();

//   container.innerHTML = "";

//   const filteredMovies = movies.filter(movie =>
//     movie.name.toLowerCase().includes(value)
//   );

//   if (filteredMovies.length === 0) {
//     container.innerHTML = "<h2>No movies found 😢</h2>";
//   } else {
//     filteredMovies.forEach(movie => createMovieCard(movie));
//   }
// });
