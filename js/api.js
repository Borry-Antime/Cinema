const apiKey = "871b6f74";
const url = "https://www.omdbapi.com/?apikey=" + apiKey;

console.log("api.js chargé");

const zoneFilms = document.getElementById("films");
const bouton = document.getElementById("charger");

const films2024 = [
    "Inside Out 2",
    "Deadpool & Wolverine",
    "Moana 2",
    "Despicable Me 4",
    "Wicked",
    "Mufasa: The Lion King",
    "Dune: Part Two",
    "Godzilla x Kong: The New Empire",
    "Kung Fu Panda 4",
    "Sonic the Hedgehog 3",
    "Venom: The Last Dance",
    "Gladiator II",
    "Beetlejuice Beetlejuice",
    "Bad Boys: Ride or Die",
    "Kingdom of the Planet of the Apes",
    "Twisters",
    "It Ends with Us",
    "Alien: Romulus",
    "The Wild Robot",
    "A Quiet Place: Day One"
];

let compteur2024 = 0;

async function chargerFilms2024() {
    bouton.disabled = true;
    console.log("Bouton cliqué");
    try {
        for (let i = 0; i < 5 && compteur2024 < films2024.length; i++) {
            const titre = films2024[compteur2024];

            const reponse = await fetch(url + "&t=" + encodeURIComponent(titre) + "&y=2024&type=movie&plot=short");
            const film = await reponse.json();

            if (film.Response === "True") {
                afficherUnFilm(film);
            } else {
                console.log(film.Error);
            }

            compteur2024++;
        }
    } catch (erreur) {
        console.log(erreur);
    }

    bouton.disabled = compteur2024 >= films2024.length;
}

function afficherUnFilm(film) {
    const carte = document.createElement("div");

    const image = document.createElement("img");
    image.src = film.Poster;
    image.alt = film.Title;
    image.width = 200;

    const titre = document.createElement("h3");
    titre.textContent = film.Title;

    const resume = document.createElement("p");
    resume.textContent = film.Plot;

    const lien = document.createElement("a");
    lien.href = "movie.html?id=" + film.imdbID;
    lien.textContent = "En savoir plus";

    carte.appendChild(image);
    carte.appendChild(titre);
    carte.appendChild(resume);
    carte.appendChild(lien);

    zoneFilms.appendChild(carte);
}

bouton.addEventListener("click", chargerFilms2024);

