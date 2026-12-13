const apiKey = "871b6f74";
const url = "https://www.omdbapi.com/?apikey=" + apiKey;

const zoneFilms = document.getElementById("films");
const bouton = document.getElementById("charger");

let films = [];
let compteur = 0;
let page = 1;

async function chargerFilms() {
    try {
        const reponse = await fetch(url + "&s=Transformers&page=" + page);
        const donnees = await reponse.json();

        // S'il reste des films, on les ajoute à la liste
        if (donnees.Response === "True") {
            films = films.concat(donnees.Search);
            page = page + 1;
        }

        afficherFilms();
    } catch (erreur) {
        zoneFilms.textContent = "Impossible de charger les films.";
        console.log(erreur);
    }
}

// Affiche un seul film : le suivant dans la liste
function afficherUnFilm() {
    // S'il n'y a plus de film, on s'arrête
    if (compteur >= films.length) {
        return;
    }

    const film = films[compteur];

    const lien = document.createElement("a");
    lien.href = "movie.html?id=" + film.imdbID;

    const image = document.createElement("img");
    image.src = film.Poster;
    image.alt = film.Title;
    image.width = 200;

    lien.appendChild(image);
    zoneFilms.appendChild(lien);

    compteur = compteur + 1;
}

// Affiche 3 films
function afficherFilms() {
    afficherUnFilm();
    afficherUnFilm();
    afficherUnFilm();
}

function voirPlus() {
    // Pas assez de films en réserve : on charge la page suivante
    if (compteur + 3 > films.length) {
        chargerFilms();
    } else {
        afficherFilms();
    }
}

bouton.addEventListener("click", voirPlus);
chargerFilms();