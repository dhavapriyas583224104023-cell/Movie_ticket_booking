
const selectedMovie = JSON.parse(localStorage.getItem("selectedMovie"));

if (!selectedMovie) {
  document.body.innerHTML = "<h2>Movie Not Found</h2>";
} else {
  document.getElementById("movie-name").innerText = selectedMovie.name;
  document.getElementById("movie-price").innerText = `Ticket Price: ₹${selectedMovie.price}`;
  document.getElementById("movie-poster").src = selectedMovie.poster;
}
const movies = [
  {
    id: 1,
    name: "Leo",
    price: 180,
    poster: "https://resizing.flixster.com/-BOvYVtW6LKWOdfbFz12hVdYzGk=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzL2RlNzVkZjM0LWRiZmEtNGE0YS1hYTUyLTU1YzlhYjQwMzViZi5qcGc=",
    trailer: "https://www.w3schools.com/html/mov_bbb.mp4"
  },
  {
    id: 2,
    name: "Jailer",
    price: 150,
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRomcnIbTiziW7MkyBGKA5PF2SmVoHA4sTZQA&s"
  },
  {
    id: 3,
    name: "RRR",
    price: 200,
    poster: "https://upload.wikimedia.org/wikipedia/en/d/d7/RRR_Poster.jpg"
  },
  {
    id: 4,
    name: "Happy raj",
    price: 300,
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScjZQOEvyCwjCnwk172ZsldtI9nXhT6HkgBw&s"
  },
  {
    id: 5,
    name: "Hi Naina",
    price: 350,
    poster: "https://upload.wikimedia.org/wikipedia/en/d/d7/Hi_Nanna_poster.jpg"
  },
  {
    id: 6,
    name: "Youth",
    price: 400,
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0hK2ycmTMWF5eBmEu_C86pd8lUU8v7T8l2A&s"
  },
  {
    id: 7,
    name: "With Love",
    price: 200,
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlI8-laweMb5IjYLwm3uUppJlPAh5BMvDpQw&s"
  },
  {
    id: 8,
    name: "Nanban",
    price: 300,
    poster: "https://m.media-amazon.com/images/M/MV5BNWY4YThjYzYtNWVhMC00YzZkLWI2ZDktYzAzYzIwNDM5ZjY3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
  },
  {
    id: 9,
    name: "Fidaa",
    price: 340,
    poster: "https://m.media-amazon.com/images/M/MV5BYTZjYjhlZTMtYzg1OC00OWYwLThhNGEtY2M2MmNjM2FmMzhiXkEyXkFqcGc@._V1_.jpg"
  },
  {
    id: 10,
    name: "Raja Rani",
    price: 250,
    poster: "https://media-cache.cinematerial.com/p/500x/srleqm8b/raja-rani-indian-movie-poster.jpg?v=1456496467"
  }
];



const seatContainer = document.getElementById("seat-container");
const totalElement = document.getElementById("total");
const continueBtn = document.getElementById("continue-btn");


let total = 0;
let selectedSeats = [];


for (let row = 1; row <= 5; row++) {

  const rowDiv = document.createElement("div");
  rowDiv.classList.add("seat-row");

  for (let col = 1; col <= 8; col++) {

    const seatNumber = `R${row}S${col}`;
    const seat = document.createElement("button");

    seat.classList.add("seat");
    seat.innerText = seatNumber;

    if (Math.random() < 0.3) {
      seat.classList.add("booked");
      seat.disabled = true;
    }

    seat.addEventListener("click", () => {

      seat.classList.toggle("selected");

      if (seat.classList.contains("selected")) {
        total += selectedMovie.price;
        selectedSeats.push(seatNumber);
      } else {
        total -= selectedMovie.price;
        selectedSeats = selectedSeats.filter(s => s !== seatNumber);
      }

      totalElement.innerText = total;
    });

    rowDiv.appendChild(seat);
  }

  seatContainer.appendChild(rowDiv);
}


continueBtn.addEventListener("click", () => {

  if (selectedSeats.length === 0) {
    alert("Please select at least one seat!");
    return;
  }

  
  localStorage.setItem("movieName", selectedMovie.name);
  localStorage.setItem("totalAmount", total);
  localStorage.setItem("selectedSeats", JSON.stringify(selectedSeats));

  window.location.href = "summary.html";
});



if (selectedMovie.trailer) {
  document.getElementById("trailer-source").src = selectedMovie.trailer;
  document.getElementById("bg-trailer").load();
}


