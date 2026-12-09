const searchBox = document.getElementById("search");
const genreSelect = document.getElementById("genre");
const list = document.getElementById("list");
const status = document.getElementById("status");

// Ask the server for games, using the current search and genre values
async function loadGames() {
  const params = new URLSearchParams({
    search: searchBox.value,
    genre: genreSelect.value,
  });
  try {
    const res = await fetch("/api/games?" + params);
    const games = await res.json();
    showGames(games);
  } catch (err) {
    status.textContent = "Could not load games. Please try again.";
  }
}

// Build one list item per game (textContent keeps user data safe)
function showGames(games) {
  list.innerHTML = "";
  status.textContent = games.length + " game(s) found";
  games.forEach((game) => {
    const li = document.createElement("li");
    li.textContent = `${game.title} (${game.release_year}) - ${game.genre} - ${game.publisher}, ${game.headquarters}`;
    list.appendChild(li);
  });
}

// Fill the genre dropdown from the data (runs once at start)
async function setupGenres() {
  const res = await fetch("/api/games");
  const games = await res.json();
  const genres = [...new Set(games.map((g) => g.genre))].sort();
  genres.forEach((genre) => {
    const option = document.createElement("option");
    option.value = genre;
    option.textContent = genre;
    genreSelect.appendChild(option);
  });
}

// Reload results whenever the user types or changes the dropdown
searchBox.addEventListener("input", loadGames);
genreSelect.addEventListener("change", loadGames);
document
  .getElementById("filters")
  .addEventListener("submit", (e) => e.preventDefault());

setupGenres();
loadGames();
// Register the service worker so the app can work offline
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("/sw.js");
}
