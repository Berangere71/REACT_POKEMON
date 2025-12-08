import React, { useState } from 'react';
import { Pokemon } from './Pokemon';

export default function SearchBar ({OnSearchPokemon}){
 
    function onSubmit(event) {

    event.preventDefault ();

    const formData = new FormData(event.target);
    const searchPokemon = formData.get ("name");
    console.log(searchPokemon)

    fetch ("https://pokebuildapi.fr/api/v1/pokemon/"+searchPokemon)
    .then (res => {
        if (res.ok){

            return res.json()
        } 
        else {throw new console.Error("Pokemon not found")
        }
    })
    .then (pokemon => {
        OnSearchPokemon([pokemon]);
    })
   
    .catch(error => {
        console.error("Erreur dans le chargement du Pokemon",error)
    })

}

    return (
        <div className="SearchBar">
            <form
                onSubmit= {onSubmit}>
           
            <input type="text" name="name"
            />
             </form>
        </div>
    )

}