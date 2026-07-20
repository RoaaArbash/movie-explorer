import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieDetails } from "../services/api";

function MovieDetails() {

    const {id}=useParams();

    const [movie,setMovie]=useState(null);

    useEffect(()=>{

        async function loadMovie(){

            const data=await getMovieDetails(id);

            setMovie(data);

        }

        loadMovie();

    },[id]);

    if(!movie){

        return <h2>Loading...</h2>

    }

    return(

<div className="details">

<img src={movie.Poster} alt={movie.Title}/>

<h1>{movie.Title}</h1>

<p>{movie.Year}</p>

<p>{movie.Genre}</p>

<p>{movie.Plot}</p>

<p>⭐ {movie.imdbRating}</p>

</div>

    )

}

export default MovieDetails;