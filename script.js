const APILINK =
'https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=c649b6a7cc44b98991c4fd4f2584f4f6&page=1';

const SEARCHAPI =
'https://api.themoviedb.org/3/search/movie?api_key=c649b6a7cc44b98991c4fd4f2584f4f6&query=';

const IMGPATH = 'https://image.tmdb.org/t/p/w500';

const searchInput = document.getElementById("search-input");
const movieContainer = document.getElementById("movie-container");

const modal = document.getElementById("movie-modal");
const closeBtn = document.getElementById("close-btn");

const modalTitle = document.getElementById("modal-title");
const modalPlot = document.getElementById("modal-plot");
const modalCast = document.getElementById("modal-cast");
const modalDirector = document.getElementById("modal-director");
const modalPoster = document.getElementById("modal-poster");
const modalRating = document.getElementById("modal-rating");

// load popular movies
async function loadDefaultMovies(){

const res = await fetch(APILINK);
const data = await res.json();

displayMovies(data.results);

}

// search movies
searchInput.addEventListener("keypress", function(e){

if(e.key === "Enter"){
searchMovies();
}

});

async function searchMovies(){

const search = searchInput.value.trim();

if(!search) return;

const res = await fetch(SEARCHAPI + search);
const data = await res.json();

movieContainer.innerHTML = "";

if(data.results.length > 0){

displayMovies(data.results);

}else{

movieContainer.innerHTML = "<h2>No movies found</h2>";


}

}

// display movies
function displayMovies(movies){

movieContainer.innerHTML = "";

movies.forEach(movie => {

const card = document.createElement("div");
card.className = "movie-card";

const poster = movie.poster_path
  ? IMGPATH + movie.poster_path
  : "https://via.placeholder.com/300x450?text=No+Image";

const rating = movie.vote_average;

card.innerHTML = `
  <img src="${poster}">
  <div class="movie-info">
    <h3>${movie.title}</h3>
    <span class="${getRatingColor(rating)}">${rating}</span>
  </div>
`;

card.onclick = () => getMovieDetails(movie.id);

movieContainer.appendChild(card);

});

}

// rating color
function getRatingColor(vote){

if(vote >= 7){
return "green";
}
else if(vote >= 5){
return "orange";
}
else{
return "red";
}

}

// movie details popup
async function getMovieDetails(id){

const res = await fetch(
`https://api.themoviedb.org/3/movie/${id}?api_key=c649b6a7cc44b98991c4fd4f2584f4f6&append_to_response=credits`
);

const movie = await res.json();

modalTitle.innerText = movie.title;
modalPlot.innerText = movie.overview;
modalRating.innerText = movie.vote_average;

modalPoster.src = movie.poster_path
? IMGPATH + movie.poster_path
: "https://via.placeholder.com/300x450?text=No+Image";

const cast = movie.credits.cast
.slice(0,5)
.map(actor => actor.name)
.join(", ");

modalCast.innerText = cast || "Not available";

const director = movie.credits.crew.find(
person => person.job === "Director"
);

modalDirector.innerText = director ? director.name : "Not available";

modal.classList.add("show");

}

// close popup
closeBtn.onclick = () => modal.classList.remove("show");

modal.addEventListener("click", function(e){

if(e.target === modal){
modal.classList.remove("show");
}

});

// start app
loadDefaultMovies();

