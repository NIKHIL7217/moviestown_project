
/* ================= DATABASE ================= */
const MOVIE_DB=[
{id:1,title:"Inception",year:2010,type:"movie",poster:"https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg"},
{id:2,title:"Interstellar",year:2014,type:"movie",poster:"https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg"},
{id:3,title:"Joker",year:2019,type:"movie",poster:"https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"},
{id:4,title:"Money Heist",year:2017,type:"series",poster:"https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg"},
{id:1,title:"Inception",year:2010,type:"movie",poster:"https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg"},
{id:2,title:"Interstellar",year:2014,type:"movie",poster:"https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg"},
{id:3,title:"Joker",year:2019,type:"movie",poster:"https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"},
{id:4,title:"Money Heist",year:2017,type:"series",poster:"https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg"},
{id:1,title:"Inception",year:2010,type:"movie",poster:"https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg"},
{id:2,title:"Interstellar",year:2014,type:"movie",poster:"https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg"},
{id:3,title:"Joker",year:2019,type:"movie",poster:"https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"},
{id:4,title:"Money Heist",year:2017,type:"series",poster:"https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg"},
{id:5,title:"Sacred Games",year:2018,type:"series",poster:"https://image.tmdb.org/t/p/w500/3jL1CzJxG9ZKx8hC7RZx7rV1JkL.jpg"},
{id:2,title:"Interstellar",year:2014,type:"movie",poster:"https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg"},
{id:3,title:"Joker",year:2019,type:"movie",poster:"https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"},
{id:4,title:"Money Heist",year:2017,type:"series",poster:"https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg"},
{id:1,title:"Inception",year:2010,type:"movie",poster:"https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg"},
{id:2,title:"Interstellar",year:2014,type:"movie",poster:"https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg"},
{id:3,title:"Joker",year:2019,type:"movie",poster:"https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"},
{id:4,title:"Money Heist",year:2017,type:"series",poster:"https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg"},
{id:1,title:"Inception",year:2010,type:"movie",poster:"https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg"},
{id:2,title:"Interstellar",year:2014,type:"movie",poster:"https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg"},
{id:3,title:"Joker",year:2019,type:"movie",poster:"https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"},
{id:4,title:"Money Heist",year:2017,type:"series",poster:"https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg"},
{id:5,title:"Sacred Games",year:2018,type:"series",poster:"https://image.tmdb.org/t/p/w500/3jL1CzJxG9ZKx8hC7RZx7rV1JkL.jpg"},
{id:2,title:"Interstellar",year:2014,type:"movie",poster:"https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg"},
{id:3,title:"Joker",year:2019,type:"movie",poster:"https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"},
{id:4,title:"Money Heist",year:2017,type:"series",poster:"https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg"},
{id:1,title:"Inception",year:2010,type:"movie",poster:"https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg"},
{id:2,title:"Interstellar",year:2014,type:"movie",poster:"https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg"},
{id:3,title:"Joker",year:2019,type:"movie",poster:"https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"},
{id:4,title:"Money Heist",year:2017,type:"series",poster:"https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg"},
{id:1,title:"Inception",year:2010,type:"movie",poster:"https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg"},
{id:2,title:"Interstellar",year:2014,type:"movie",poster:"https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg"},
{id:3,title:"Joker",year:2019,type:"movie",poster:"https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"},
{id:4,title:"Money Heist",year:2017,type:"series",poster:"https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg"},
{id:5,title:"Sacred Games",year:2018,type:"series",poster:"https://image.tmdb.org/t/p/w500/3jL1CzJxG9ZKx8hC7RZx7rV1JkL.jpg"},
{id:2,title:"Interstellar",year:2014,type:"movie",poster:"https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg"},
{id:3,title:"Joker",year:2019,type:"movie",poster:"https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"},
{id:4,title:"Money Heist",year:2017,type:"series",poster:"https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg"},
{id:1,title:"Inception",year:2010,type:"movie",poster:"https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg"},
{id:2,title:"Interstellar",year:2014,type:"movie",poster:"https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg"},
{id:3,title:"Joker",year:2019,type:"movie",poster:"https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"},
{id:4,title:"Money Heist",year:2017,type:"series",poster:"https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg"},
{id:1,title:"Inception",year:2010,type:"movie",poster:"https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg"},
{id:2,title:"Interstellar",year:2014,type:"movie",poster:"https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg"},
{id:3,title:"Joker",year:2019,type:"movie",poster:"https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"},
{id:4,title:"Money Heist",year:2017,type:"series",poster:"https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg"},
{id:5,title:"Sacred Games",year:2018,type:"series",poster:"https://image.tmdb.org/t/p/w500/3jL1CzJxG9ZKx8hC7RZx7rV1JkL.jpg"},
{id:2,title:"Interstellar",year:2014,type:"movie",poster:"https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg"},
{id:3,title:"Joker",year:2019,type:"movie",poster:"https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"},
{id:4,title:"Money Heist",year:2017,type:"series",poster:"https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg"},
{id:1,title:"Inception",year:2010,type:"movie",poster:"https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg"},
{id:2,title:"Interstellar",year:2014,type:"movie",poster:"https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg"},
{id:3,title:"Joker",year:2019,type:"movie",poster:"https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"},
{id:4,title:"Money Heist",year:2017,type:"series",poster:"https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg"},
{id:1,title:"Inception",year:2010,type:"movie",poster:"https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg"},
{id:2,title:"Interstellar",year:2014,type:"movie",poster:"https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg"},
{id:3,title:"Joker",year:2019,type:"movie",poster:"https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"},
{id:4,title:"Money Heist",year:2017,type:"series",poster:"https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg"},
{id:5,title:"Sacred Games",year:2018,type:"series",poster:"https://image.tmdb.org/t/p/w500/3jL1CzJxG9ZKx8hC7RZx7rV1JkL.jpg"},
{id:2,title:"Interstellar",year:2014,type:"movie",poster:"https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg"},
{id:3,title:"Joker",year:2019,type:"movie",poster:"https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"},
{id:4,title:"Money Heist",year:2017,type:"series",poster:"https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg"},
{id:1,title:"Inception",year:2010,type:"movie",poster:"https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg"},
{id:2,title:"Interstellar",year:2014,type:"movie",poster:"https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg"},
{id:3,title:"Joker",year:2019,type:"movie",poster:"https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"},
{id:4,title:"Money Heist",year:2017,type:"series",poster:"https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg"},
{id:1,title:"Inception",year:2010,type:"movie",poster:"https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg"},
{id:2,title:"Interstellar",year:2014,type:"movie",poster:"https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg"},
{id:3,title:"Joker",year:2019,type:"movie",poster:"https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"},
{id:4,title:"Money Heist",year:2017,type:"series",poster:"https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg"},
{id:5,title:"Sacred Games",year:2018,type:"series",poster:"https://image.tmdb.org/t/p/w500/3jL1CzJxG9ZKx8hC7RZx7rV1JkL.jpg"}
];

const ALL_MOVIES=[...MOVIE_DB];
let filteredMovies=[...ALL_MOVIES];
let currentPage=1;
const PER_PAGE=6;

let activeType="all",searchQuery="",sortBy="",yearRange="";
let lastState=null;

/* ================= CATEGORY ================= */
function setType(type,el){
  activeType=type;
  currentPage=1;
  document.querySelectorAll(".categories button").forEach(b=>b.classList.remove("active"));
  el.classList.add("active");
  applyAllFilters();
  document.title=
    type==="movie"?"Movies Collection | MovieTown":
    type==="series"?"Web Series Collection | MovieTown":
    "MovieTown – Movies & Web Series Platform";
}

/* ================= FILTER ================= */
function applyAllFilters(){
  lastState={activeType,searchQuery,sortBy,yearRange,currentPage};
  filteredMovies=ALL_MOVIES.filter(m=>{
    if(activeType!=="all" && m.type!==activeType) return false;
    if(searchQuery && !m.title.toLowerCase().includes(searchQuery)) return false;
    if(yearRange){
      const [f,t]=yearRange.split("-").map(Number);
      if(m.year<f||m.year>t) return false;
    }
    return true;
  });
  renderMovies();
}

/* ================= SEARCH ================= */
function searchMovies(){
  searchQuery=searchInput.value.toLowerCase().trim();
  currentPage=1;
  applyAllFilters();
  if(searchQuery) document.title=`Search results for "${searchQuery}" | MovieTown`;
}

/* ================= SORT/YEAR ================= */
function onFilterChange(){
  sortBy=sortSelect.value;
  yearRange=yearFilter.value;
  yearFilter.style.display=sortBy?"inline-block":"none";
  applyBtn.style.display=resetBtn.style.display=(sortBy||yearRange)?"inline-block":"none";
}
function applyFilters(){currentPage=1;applyAllFilters();}

/* ================= RESET ================= */
function resetFilters(){
  activeType="all";searchQuery="";sortBy="";yearRange="";currentPage=1;
  searchInput.value="";sortSelect.value="";yearFilter.value="";
  yearFilter.style.display="none";applyBtn.style.display=resetBtn.style.display="none";
  document.querySelectorAll(".categories button").forEach(b=>b.classList.remove("active"));
  document.querySelector(".categories button").classList.add("active");
  document.title="MovieTown – Movies & Web Series Platform";
  applyAllFilters();
}

/* ================= BACK HOME ================= */
function goHome(){resetFilters();}

/* ================= PREVIOUS ================= */
function goPrevious(){
  if(!lastState) return;
  activeType=lastState.activeType;
  searchQuery=lastState.searchQuery;
  sortBy=lastState.sortBy;
  yearRange=lastState.yearRange;
  currentPage=lastState.currentPage;
  searchInput.value=searchQuery;
  sortSelect.value=sortBy;
  yearFilter.value=yearRange;
  yearFilter.style.display=sortBy?"inline-block":"none";
  document.querySelectorAll(".categories button").forEach(b=>b.classList.remove("active"));
  document.querySelectorAll(".categories button")[{all:0,movie:1,series:2}[activeType]].classList.add("active");
  applyAllFilters();
}

/* ================= RENDER ================= */
function renderMovies(){
  grid.innerHTML="";

  if(!filteredMovies.length){
    noResult.style.display="block";
    paginationTop.innerHTML=paginationBottom.innerHTML="";
    return;
  }

  noResult.style.display="none";

  const frag=document.createDocumentFragment();

  filteredMovies
    .slice((currentPage-1)*PER_PAGE,currentPage*PER_PAGE)
    .forEach(m=>{

      const c=document.createElement("div");
      c.className="movie-card";

      /* 🔥 ONLY CHANGE IS HERE */
      c.innerHTML=`
        <img src="${m.poster}" onclick="openMovie(${m.id})" style="cursor:pointer">

        <!-- 🔥 HOVER INFO -->
        <div class="movie-info">
          <h4>${m.title}</h4>
          <span>${m.year} • ${m.type==="movie"?"Movie":"Web Series"}</span>
        </div>

        <div class="btns">
          <button class="view" onclick="openMovie(${m.id})">View</button>
          <button class="download">Get Info</button>

        </div>
      `;

      frag.appendChild(c);
    });

  grid.appendChild(frag);
  renderPagination();
}

/* ================= PAGINATION ================= */
/* ===============================
   SMART PAGINATION (WITH DOTS)
   UI SAFE – SPACE EFFICIENT
=============================== */
function renderPagination() {
  const total = Math.ceil(filteredMovies.length / PER_PAGE);
  paginationTop.innerHTML = paginationBottom.innerHTML = "";

  const addBtn = (p, text, page, disabled = false, active = false) => {
    const b = document.createElement("button");
    b.textContent = text;
    if (active) b.classList.add("active");
    b.disabled = disabled;
    b.onclick = () => {
      currentPage = page;
      renderMovies();
    };
    p.appendChild(b);
  };

  const render = (p) => {
    // Prev
    addBtn(p, "Prev", currentPage - 1, currentPage === 1);

    // Always show first 3 pages
    for (let i = 1; i <= Math.min(3, total); i++) {
      addBtn(p, i, i, false, i === currentPage);
    }

    // Left dots
    if (currentPage > 5) {
      addBtn(p, "...", currentPage, true);
    }

    // Middle pages (current -1, current, current +1)
    const start = Math.max(4, currentPage - 1);
    const end = Math.min(total - 2, currentPage + 1);

    for (let i = start; i <= end; i++) {
      if (i > 3 && i < total - 1) {
        addBtn(p, i, i, false, i === currentPage);
      }
    }

    // Right dots
    if (currentPage < total - 4) {
      addBtn(p, "...", currentPage, true);
    }

    // Always show last 2 pages
    for (let i = Math.max(total - 1, 4); i <= total; i++) {
      addBtn(p, i, i, false, i === currentPage);
    }

    // Next
    addBtn(p, "Next", currentPage + 1, currentPage === total);
  };

  render(paginationTop);
  render(paginationBottom);
}

/* =========================================================
   PATCH: REAL PREVIOUS MENU (HISTORY STACK)
   NO UI / LOGIC BREAK
========================================================= */

// History stack (multiple previous states)
const stateStack = [];

// Save current state safely
function pushState() {
  stateStack.push({
    activeType,
    searchQuery,
    sortBy,
    yearRange,
    currentPage
  });
}

/* ---- WRAP EXISTING FUNCTIONS (SAFE) ---- */

// wrap setType
const __setType = setType;
setType = function(type, el){
  pushState();
  __setType(type, el);
};

// wrap search
const __searchMovies = searchMovies;
searchMovies = function(){
  pushState();
  __searchMovies();
};

// wrap applyFilters
const __applyFilters = applyFilters;
applyFilters = function(){
  pushState();
  __applyFilters();
};

/* ---- FIXED PREVIOUS MENU ---- */
function goPrevious(){
  if(!stateStack.length) return;

  const prev = stateStack.pop();

  activeType = prev.activeType;
  searchQuery = prev.searchQuery;
  sortBy = prev.sortBy;
  yearRange = prev.yearRange;
  currentPage = prev.currentPage;

  // Restore inputs
  searchInput.value = searchQuery;
  sortSelect.value = sortBy;
  yearFilter.value = yearRange;
  yearFilter.style.display = sortBy ? "inline-block" : "none";

  // Restore category active state
  document.querySelectorAll(".categories button")
    .forEach(btn => btn.classList.remove("active"));

  const map = { all:0, movie:1, series:2 };
  document.querySelectorAll(".categories button")[map[activeType]]
    .classList.add("active");

  applyAllFilters();
}

renderMovies();
/* =========================================================
   UX PATCH: SKELETON LOADER (SAFE)
========================================================= */

const SHOW_SKELETON_MS = 250;

// show skeleton cards
function showSkeleton(){
  grid.innerHTML = "";
  for(let i=0;i<PER_PAGE;i++){
    const sk = document.createElement("div");
    sk.className = "skeleton-card";
    grid.appendChild(sk);
  }
}

// wrap renderMovies for smooth loading
const __renderMovies = renderMovies;
renderMovies = function(){
  showSkeleton();

  setTimeout(()=>{
    __renderMovies();
  }, SHOW_SKELETON_MS);
};

/* =========================================================
   UX PATCH: ENTER KEY SEARCH + EMPTY HANDLING
   NO UI / LOGIC BREAK
========================================================= */

// ENTER key support on search input
searchInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    // prevent empty search
    if (!searchInput.value.trim()) return;

    searchMovies();
  }
});

// Extra safety: prevent search on empty input (button click)
const __searchBtn = searchMovies;
searchMovies = function () {
  if (!searchInput.value.trim()) return;
  __searchBtn();
};
/* ===============================
   MOVIE DETAIL REDIRECT (SAFE)
=============================== */
function openMovie(id){
  // movie.html pe redirect with ID
  window.location.href = `movie.html?id=${id}`;
}