import { recupererDonnees } from "./commun.js";

const zoneFilms = document.getElementById("films");
const bouton = document.getElementById("charger");
const recherche = document.getElementById("recherche");

let page = 1;
let numeroRecherche = 0;

async function chargerFilms() {
    let numero = numeroRecherche;
    bouton.disabled = true;

    let nomFilm = recherche.value;
    let url = "&s=" + encodeURIComponent(nomFilm) + "&type=movie&page=" + page;

    const donnees = await recupererDonnees(url);

    if (numero != numeroRecherche) {
        return;
    }

    if (donnees.Response == "True") {
        let films = donnees.Search;

        for (let i = 0; i < films.length; i++) {
            let film = films[i];
            afficherUnFilm(film);
        }

        if (page * 10 >= Number(donnees.totalResults)) {
            bouton.disabled = true;
        } else {
            bouton.disabled = false;
        }

        page = page + 1;

    } else {
        bouton.disabled = true;

        if (page == 1) {
            zoneFilms.innerHTML = "";
            zoneFilms.textContent = "Aucun film trouvé";
        }
    }
}

function afficherUnFilm(film) {
    const carte = document.createElement("div");

    const image = document.createElement("img");
    image.src = film.Poster;
    image.width = 200;

    const titre = document.createElement("h3");
    titre.textContent = film.Title;

    const lien = document.createElement("a");
    let id = film.imdbID;
    lien.href = "movie.html?id=" + id;
    lien.textContent = "En savoir plus";

    carte.appendChild(image);
    carte.appendChild(titre);
    carte.appendChild(lien);

    zoneFilms.appendChild(carte);
}

function rechercherFilms() {
    page = 1;
    numeroRecherche++;

    zoneFilms.innerHTML = "";
    bouton.disabled = true;

    if (recherche.value != "") {
        chargerFilms();
    } else {
        zoneFilms.innerHTML = "";
        bouton.disabled = true;
    }
}

recherche.addEventListener("input", rechercherFilms);
bouton.addEventListener("click", chargerFilms);

bouton.disabled = true;