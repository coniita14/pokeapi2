export const getPokemons = async (limit = 20) => {
  try {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}`);
    return await res.json();
  } catch (error) {
    console.error("pokemonService.getPokemons", error);
    throw error;
  }
};

export const getPokemonByName = async (name) => {
  try {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
    return await res.json();
  } catch (error) {
    console.error("pokemonService.getPokemonByName", error);
    throw error;
  }
};
