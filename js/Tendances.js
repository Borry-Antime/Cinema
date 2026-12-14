const mesFilms = ["Inception", "Interstellar", "Gladiator", "Titanic", "Avatar"];
const zoneTendances = document.getElementById("FilmsTendances");

async function afficherTendances() {
    for (const titre of mesFilms) {
        const reponse = await fetch("https://www.omdbapi.com/?apikey=871b6f74&t=" + encodeURIComponent(titre));
        const film = await reponse.json();

        const lien = document.createElement("a");
        lien.href = "movie.html?id=" + film.imdbID;

        const image = document.createElement("img");
        image.src = film.Poster;
        image.alt = film.Title;
        image.width = 200;

        lien.appendChild(image);
        zoneTendances.appendChild(lien);
    }
}

afficherTendances();