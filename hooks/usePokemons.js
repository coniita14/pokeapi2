import { useEffect, useState } from "react";
import { getPokemons } from "../services/pokemonService";

export default function usePokemons(limit = 20) {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      setLoading(true);
      try {
        const data = await getPokemons(limit);
        if (mounted) setPokemons(data.results || []);
      } catch (error) {
        console.error("usePokemons.load", error);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    load();

    return () => {
      mounted = false;
    };
  }, [limit]);

  return { pokemons, loading };
}
