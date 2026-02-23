export class PokemonClient {
    constructor(baseUrl = "https://pokeapi.co/api/v2/") {
        this.baseUrl = baseUrl;
    }

    async getHttp(path) {
        const url = `${this.baseUrl}${path}`;
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Error fetching data from ${url}: ${response.statusText}`);
        }
        return response.json();
    }

    getPokemonByName(name) {
        const pokemonPath = `pokemon/${name}`;
        return this.getHttp(pokemonPath);
    }
}
