/* =========================================================
   MOVIE DETAIL PAGE LOGIC
========================================================= */

// ⚠️ Same database yahan bhi (future me API se aayega)
const MOVIE_DB = [
  {id:1,title:"Inception",year:2010,type:"movie",poster:"https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",description:"A mind-bending sci-fi thriller by Christopher Nolan.",view:"#",download:"#"},
  {id:2,title:"Interstellar",year:2014,type:"movie",poster:"https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",description:"A journey beyond the stars to save humanity.",view:"#",download:"#"},
  {id:3,title:"Joker",year:2019,type:"movie",poster:"https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",description:"The origin story of Gotham’s villain.",view:"#",download:"#"},
  {id:4,title:"Money Heist",year:2017,type:"series",poster:"https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg",description:"A criminal mastermind plans the biggest heist.",view:"#",download:"#"}
];

/* ===============================
   GET MOVIE ID FROM URL
=============================== */
const params = new URLSearchParams(window.location.search);
const movieId = Number(params.get("id"));

/* ===============================
   FIND MOVIE
=============================== */
const movie = MOVIE_DB.find(m => m.id === movieId);

const box = document.getElementById("movieBox");

if (!movie) {
  box.innerHTML = "<h2>Movie not found</h2>";
} else {

  /* 🔥 SEO DYNAMIC TITLE + DESCRIPTION */
  document.title = movie.title + " (" + movie.year + ") | MOVIESTOWN";
  document.querySelector("meta[name='description']")
    .setAttribute("content", movie.description);

  box.innerHTML = `
    <img src="${movie.poster}">
    <div>
      <h1>${movie.title}</h1>
      <p><b>Year:</b> ${movie.year}</p>
      <p><b>Type:</b> ${movie.type}</p>
      <p>${movie.description}</p>

      <div class="buttons">
        <button class="view" onclick="window.open('${movie.view}','_blank')">Watch</button>
        <button class="download" onclick="window.open('${movie.download}','_blank')">Download</button>
      </div>
    </div>
  `;
}

function goBack(){
  window.history.back();
}