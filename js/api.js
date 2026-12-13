const apiKey = "871b6f74";
const url = "https://www.omdbapi.com/?apikey=" + apiKey;

const zoneFilms = document.getElementById("films");
const bouton = document.getElementById("charger");
const recherche = document.getElementById("recherche");

let page = 1;
let numeroRecherche = 0;

async function chargerFilms() {
    const numero = numeroRecherche;
    bouton.disabled = true;

    try {
        const reponse = await fetch(url + "&s=" + encodeURIComponent(recherche.value) + "&type=movie&page=" + page);
        const donnees = await reponse.json();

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
    numeroRecherche++;
    page = 1;
    zoneFilms.innerHTML = "";
    bouton.disabled = true;

    if (recherche.value.length >= 3) {
        chargerFilms();
    }
}

recherche.addEventListener("input", rechercherFilms);
bouton.addEventListener("click", chargerFilms);

bouton.disabled = true;