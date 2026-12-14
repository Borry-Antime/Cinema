const apiKey = "871b6f74";
const url = "https://www.omdbapi.com/?apikey=" + apiKey;

export async function recupererDonnees(parametres) {
    const reponse = await fetch(url + parametres);
    const donnees = await reponse.json();

    return donnees;
}