const mesFilms = ["reze", "Interstellar", "Gladiator", "Titanic", "Avatar"];
const zoneTendances = document.getElementById("FilmsTendances");

async function afficherTendances() {
    for (const titre of mesFilms) {
        const reponse = await fetch("https://www.omdbapi.com/?apikey=871b6f74&t=" + encodeURIComponent(titre));
        const film = await reponse.json();

        if (film.Response === "True") {
            const carte = document.createElement("div");

            const image = document.createElement("img");
            image.src = film.Poster;
            image.alt = film.Title;
            image.width = 200;

            const nom = document.createElement("h3");
            nom.textContent = film.Title;

            const resume = document.createElement("p");
            resume.textContent = film.Plot;

            const lien = document.createElement("a");
            lien.href = "movie.html?id=" + film.imdbID;
            lien.textContent = "En savoir plus";

            carte.appendChild(image);
            carte.appendChild(nom);
            carte.appendChild(resume);
            carte.appendChild(lien);

            zoneTendances.appendChild(carte);
        }
    }
}

afficherTendances();