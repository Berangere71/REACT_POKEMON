import React, { useEffect, useState } from 'react';
//import { Pokemon } from './Pokemon';


export default function PokemonDetail({ pokemon }) {
    console.log(pokemon);
    const [currentPokemon, setCurrentPokemon] = useState(pokemon);

    useEffect(() => {
        setCurrentPokemon(pokemon);
    }, [pokemon]);

    // Vérification si currentPokemon existe avant de mapper
    if (!currentPokemon || !currentPokemon.apiTypes) {
        return <div>Sélectionnez un Pokémon</div>;
    }

    const types = currentPokemon.apiTypes.map((type) => (
        <img src={type.image} key={type.name} alt={type.name} />
    ));

    return (
        <div>
            <div className="PokemonDetail">
                <p>id: {currentPokemon.id}</p>
                <img src={currentPokemon.image} alt={currentPokemon.name} />
                <h1>{currentPokemon.name}</h1>
                <p>Types</p>
                <div className="Types">
                    {types}
                </div>
            </div>
            <div className='Evolution'>
               
                {currentPokemon.apiEvolutions && currentPokemon.apiEvolutions.map((evo) => (
                    <div key={evo.pokedexId}>
                        <p>{evo.pokedexId}</p>
                        <p>{evo.name}</p>
                        <img src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${evo.pokedexId}.png`} alt={evo.name} />
                    </div>
                ))}
            </div>
        </div>
    );
}





