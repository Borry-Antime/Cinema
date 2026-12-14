import { recupererDonnees } from "./commun.js";

const zoneFilms = document.getElementById("films");
const bouton = document.getElementById("charger");
const recherche = document.getElementById("recherche");

let page = 1;
let numeroRecherche = 0;

async function chargerFilms() {
    const numero = numeroRecherche;
    bouton.disabled = true;

    try {
        const donnees = await recupererDonnees("&s=" + encodeURIComponent(recherche.value) + "&type=movie&page=" + page);

        if (numero !== numeroRecherche) {
            return;
        }

        if (donnees.Response === "True") {
            donnees.Search.forEach(afficherUnFilm);

            bouton.disabled = page * 10 >= Number(donnees.totalResults);
            page++;
        } else {
            if (page === 1) {
                zoneFilms.textContent = "Aucun film trouvé";
            }
        }
    } catch (erreur) {
        console.log(erreur);

        if (numero === numeroRecherche) {
            bouton.disabled = false;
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
    lien.href = "movie.html?id=" + film.imdbID;
    lien.textContent = "En savoir plus";

    carte.appendChild(image);
    carte.appendChild(titre);
    carte.appendChild(lien);

    zoneFilms.appendChild(carte);
}

function rechercherFilms() {
    page = 1;
    zoneFilms.innerHTML = "";
    bouton.disabled = true;
    chargerFilms();
}

recherche.addEventListener("input", rechercherFilms);
bouton.addEventListener("click", chargerFilms);

bouton.disabled = true;