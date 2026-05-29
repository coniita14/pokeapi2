import { useState } from "react";
import { getPokemonByName } from "../services/pokemonService";

export default function usePokemon(initial = null) {
  const [pokemon, setPokemon] = useState(initial);
  const [loading, setLoading] = useState(false);

  const fetchPokemon = async (name) => {
    setLoading(true);
    try {
      const data = await getPokemonByName(name);
      setPokemon(data);
      return data;
    } catch (error) {
      console.error("usePokemon.fetchPokemon", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return { pokemon, setPokemon, fetchPokemon, loading };
}
