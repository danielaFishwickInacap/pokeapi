import { PokemonClient } from './services/pokemonClient.js';
import { PokemonCard } from './ui/PokemonCard.js';

const client = new PokemonClient();
const searchInput = document.getElementById('pokemon-search-input');
const searchButton = document.getElementById('pokemon-search-button');
const cardContainer = document.getElementById('pokemon-card-container');

async function searchPokemon() {
  const pokemonName = searchInput.value.toLowerCase();
  if (!pokemonName) return;

  try {
    const pokemon = await client.getPokemonByName(pokemonName);
    cardContainer.innerHTML = ''; // Clear previous card
    const pokemonCard = PokemonCard(pokemon);
    cardContainer.appendChild(pokemonCard);
  } catch (error) {
    console.error("Error:", error);
    cardContainer.innerHTML = `<p class="error-message">Pokemon not found!</p>`;
  }
}

searchButton.addEventListener('click', searchPokemon);

searchInput.addEventListener('keypress', (event) => {
  if (event.key === 'Enter') {
    searchPokemon();
  }
});
