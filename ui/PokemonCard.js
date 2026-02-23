export function PokemonCard(pokemon) {
  const card = document.createElement('div');
  card.classList.add('pokemon-card');

  const image = document.createElement('img');
  image.classList.add('pokemon-card__image');
  image.src = pokemon.sprites.front_default;
  image.alt = pokemon.name;

  const name = document.createElement('h2');
  name.classList.add('pokemon-card__name');
  name.textContent = pokemon.name;

  const description = document.createElement('p');
  description.classList.add('pokemon-card__description');
  description.textContent = `Height: ${pokemon.height} | Weight: ${pokemon.weight}`;

  card.appendChild(image);
  card.appendChild(name);
  card.appendChild(description);

  return card;
}
