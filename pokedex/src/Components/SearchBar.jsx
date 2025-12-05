import React, { useState } from 'react';
import { Pokemon } from './Pokemon';

export default function SearchBar ({Pokemon}){
 

    return (
        <div className="SearchBar">
            <input type="text" placeholder="chercher un pokemon..." 
            />
            
        </div>
    )

}