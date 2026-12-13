const apiKey = "871b6f74";
const url = "https://www.omdbapi.com/?apikey=" + apiKey;

const zoneFilm = document.getElementById("film");

// Lire l'identifiant dans l'adresse : movie.html?id=tt0418279
const parametres = new URLSearchParams(window.location.search);
const id = parametres.get("id");

async function afficherFilm() {
    try {
        const reponse = await fetch(url + "&i=" + id);
        const film = await reponse.json();

        zoneFilm.innerHTML = `
            <h2>${film.Title} (${film.Year})</h2>
            <img src="${film.Poster}" alt="${film.Title}" width="300">
            <p>Genre : ${film.Genre}</p>
            <p>Réalisateur : ${film.Director}</p>
            <p>${film.Plot}</p>
        `;
    } catch (erreur) {
        zoneFilm.textContent = "Impossible de charger le film.";
        console.log(erreur);
    }
}

if (id === null) {
    zoneFilm.textContent = "Choisis un film depuis la page d'accueil.";
} else {
    afficherFilm();
}
