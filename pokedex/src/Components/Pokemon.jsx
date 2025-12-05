
import React from 'react';


export function Pokemon({ id, name, sprite }) {



    return (
        <div className="Pokemon">
            <h1>{id} - {name}</h1><img src={sprite}  />
        </div>
    );
}