export const getPokemons = async () => {
  try {
    const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");

    const data = await res.json();

    return data.results;
  } catch (error) {
    console.error(error);
    return [];
  }
};

export const getPokemon = async (nombre) => {
  try {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`);

    return await res.json();
  } catch (error) {
    console.error(error);
    return null;
  }
};
