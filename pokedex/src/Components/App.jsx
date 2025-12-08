import React, { useEffect, useState } from 'react';
import "./App.css";
import { PokemonList } from './PokemonList';
import SearchBar from './SearchBar';
import PokemonDetail from './PokemonDetail';

export default function App() {
    const [pokemons, setPokemons] = useState([]);
    const [pokemonDetail, setPokemonDetail] = useState([]);
   
     useEffect(() => {
        fetch("https://pokebuildapi.fr/api/v1/pokemon/limit/100")
            .then(res => res.json())
            .then(fetched => {
                setPokemons(fetched);
                setPokemonDetail(fetched[0])//
            });
            console.log(pokemons)

    }, []);

    function handleSearch ([pokemon]){
        setPokemonDetail (pokemon);
    }

    return (
        <div>
            <SearchBar
                OnSearchPokemon={handleSearch} />
            <PokemonDetail 
                pokemon={pokemonDetail}
                
            />
            <PokemonList
                pokemons={pokemons}
            />
        </div>
        
    );
}