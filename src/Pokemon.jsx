import { useEffect, useState } from "react";
import "./index.css";
import PokemonCards from "./PokemonCards";



const Pokemon = () => {
    const [pokemon,setPokemon]=useState([]);
    const [loading, setLoading]= useState(true);
    const [error, setError]= useState(null);
    const [search, setSearch]= useState("");

    const API ="https://pokeapi.co/api/v2/pokemon?limit=150";
    const fetchPokemon = async()=>{
        try {
            const response = await fetch(API);
            const data =await response.json();
            // console.log(data);

            const detailedPokemonData= data.results.map(async(curPokemon)=>{
                const res = await fetch(curPokemon.url);
                const pokemonData = await res.json();
                console.log(data);
                return pokemonData; 
            });
            const detailedPokemonRes= await Promise.all(detailedPokemonData);
            console.log(detailedPokemonRes);
            setPokemon(detailedPokemonRes);
            setLoading(false);
        }catch (error) {
            console.error(error);
            setLoading(false);
        setError(error);
        }   
    }

    useEffect(()=>{
        fetchPokemon();
    },[]);

    if(loading){
        return(
            <div>
            <h1>Loading...</h1>
        </div>
    ) 
    }
if(error){
        return(
            <div>
            <h1>Error:-{error.message}</h1>
        </div>
    ) 
}

const searchData= pokemon.filter((curPokemon)=>
curPokemon.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <>
        <section className="container">
            
            <header>
               <div className="neon-container"> 
                 <h1 className="neon-text">Lets Capture Pokemon</h1>
                </div>
                <div className="pokemon-search">
                    <input type="text" placeholder="search pokemon" value={search} onChange={(e)=>setSearch(e.target.value)} />
                </div>
            </header>
            <div>
                <ul className="cards">
                {/* {pokemon.map((curPokemon)=>{ */}
                {searchData.map((curPokemon)=>{
                    return <PokemonCards key={curPokemon.id} pokemonData={curPokemon} />;
                    
                })};
                </ul>
            </div>
        </section>
      
    </>
  )
}

export default Pokemon
