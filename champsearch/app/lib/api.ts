

export async function Champs() {

    const resposta = await fetch("https://api.tvmaze.com/shows");
    const dados = await resposta.json()

    return dados
}