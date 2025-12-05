import React, { useEffect, useState } from 'react';
import "./App.css";
import { PokemonList } from './PokemonList';
import SearchBar from './SearchBar';
import PokemonDetail from './PokemonDetail';

export default function App() {
    const [pokemons, setPokemons] = useState([]);
    const [currentPokemon, setCurrentPokemon] = useState(null);
    const [pokemonEvolution, setPokemonEvolution] = useState([]);
    const [search, setSearch] = useState('');
    const [pokemonsDetail, setPokemonsDetail] = useState([]);

    useEffect(() => {
        fetch("https://pokebuildapi.fr/api/v1/pokemon/limit/100")
            .then(res => res.json())
            .then(fetched => {
                setPokemons(fetched);
                setPokemonEvolution(fetched);
                setCurrentPokemon(fetched[0] || null);
            });

    }, []);

    return (
        <div>
            <SearchBar
                search={search} />
            <PokemonDetail
                pokemon={currentPokemon} evolution={pokemonEvolution} />
            <PokemonList
                pokemons={pokemons}
            />
        </div>
    );
}