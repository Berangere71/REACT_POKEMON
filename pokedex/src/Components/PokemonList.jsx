import React, {useState} from 'react';
import {Pokemon} from './Pokemon';

export function PokemonList ({pokemons}) {




    return (
        <div className='PokemonList'>
        {pokemons.map(pokemon=>(
            <Pokemon
          
            id={pokemon.id}
            name={pokemon.name}
            sprite={pokemon.sprite}

            />
        ))}

        </div>
    );
}