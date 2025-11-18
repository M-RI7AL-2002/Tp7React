import React, { useState } from 'react'

export default function Compteur() {
    const [compteur,setCompteur]=useState(0);
  return (
    <div>
        <h2>Compteur : {compteur} </h2>
        <button onClick={()=>setCompteur(compteur+1)}>Incrementer</button></div>
  )
}
