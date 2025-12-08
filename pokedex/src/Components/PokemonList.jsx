import React, {useState} from 'react';
import {Pokemon} from './Pokemon';

export function PokemonList ({pokemons}) {




    return (
        <div className='PokemonList'>
        {pokemons.map(pokemon=>(
            <Pokemon
            key={pokemon.id}
          
            id={pokemon.id}
            name={pokemon.name}
            sprite={pokemon.sprite}

            />
        ))}

        </div>
    );
}