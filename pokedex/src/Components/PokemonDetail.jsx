import React from 'react';
import { Pokemon } from './Pokemon';




export default function PokemonDetail({ currentPokemon, onClickEvolution }) {
    return (
        <div className="PokemonDetail">
            {currentPokemon ? (
                <div className='Card'>
                    <h1>{currentPokemon.name}</h1>
                    <img src={currentPokemon.sprites.front_default} alt={currentPokemon.name} />
                    <p>ID: {currentPokemon.id}</p>
                    <p>Types: {currentPokemon.types.map(type => type.type.name).join(', ')}</p>
                    <button onClick={onClickEvolution}>Voir les évolutions</button>
                </div>
            ) : (
                <p>Aucun Pokémon sélectionné.</p>
            )}
        </div>
    );
}