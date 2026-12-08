const apiKey = "http://www.omdbapi.com/?i=tt3896198&apikey=871b6f74";

async function rechercherFilms(titre) {
    const reponse = await fetch(
        `http://www.omdbapi.com/?i=tt3896198&apikey=871b6f74&s=$Transformers&type=movie`
    );

    const donnees = await reponse.json();

    console.log(donnees);
}

rechercherFilms("Transformers");