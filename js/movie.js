import { recupererDonnees } from "./commun.js";

const zoneFilm = document.getElementById("film");

// Lire l'identifiant dans l'adresse : movie.html?id=tt0418279
const parametres = new URLSearchParams(window.location.search);
const id = parametres.get("id");

async function afficherFilm() {
    try {
        const film = await recupererDonnees("&i=" + id + "&plot=full");

        if (film.Response === "False") {
            zoneFilm.textContent = "Film introuvable.";
            return;
        }

        let dateDVD = "Non disponible";

        if (film.DVD && film.DVD !== "N/A") {
            dateDVD = new Date(film.DVD).toLocaleDateString("fr-FR");
        }

        zoneFilm.innerHTML = `
            <h2 id="titre"></h2>
            <img id="poster" width="300">
            <p id="genre"></p>
            <p id="realisateur"></p>
            <p id="acteurs"></p>
            <p id="dvd"></p>
            <h3>Résumé</h3>
            <p id="resume"></p>
            <h3>Notes</h3>
            <div id="notes"></div>
        `;

        document.getElementById("titre").textContent = film.Title + " (" + film.Year + ")";
        document.getElementById("poster").src = film.Poster;
        document.getElementById("poster").alt = film.Title;

        document.getElementById("genre").textContent = "Genre : " + film.Genre;
        document.getElementById("realisateur").textContent = "Réalisateur : " + film.Director;
        document.getElementById("acteurs").textContent = "Acteurs : " + film.Actors;
        document.getElementById("dvd").textContent = "Sortie DVD : " + dateDVD;
        document.getElementById("resume").textContent = film.Plot;

        film.Ratings.forEach(function(note) {
            const paragraphe = document.createElement("p");
            paragraphe.textContent = note.Source + " : " + note.Value;
            document.getElementById("notes").appendChild(paragraphe);
        });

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
