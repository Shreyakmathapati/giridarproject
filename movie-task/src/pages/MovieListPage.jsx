import React, { useEffect, useState } from 'react'
import FilterBar from '../components/FilterBar';
import MovieTable from '../components/MovieTable';
import Addmovie from '../components/Addmovie';
import "../App.css";

const MovieListPage = () => {

    const [movies,setMovies]=useState([])
    const [searchText,setSearchtext]=useState("");
    const [SelectedGener,setSelectedGener]=useState("");
     const allGenres = Array.from(
    new Set(movies.flatMap((m) => m.genres))
  ).sort();

    useEffect(()=>{

        const savedMovies=localStorage.getItem("movies");
        if(savedMovies){
            setMovies(JSON.parse(savedMovies))
            console.log("loaded from local storage");
              }else{
                fetchMovies();
              }

    },[])

    const fetchMovies=async()=>{
        const response=await fetch( "https://raw.githubusercontent.com/prust/wikipedia-movie-data/master/movies.json");
        const data=await response.json();
        const subset = data.slice(0, 200); 
        localStorage.setItem("movies",JSON.stringify(subset));
        setMovies(subset);
        console.log("Fetched from API & Saved into LocalStorage");
    }

    const filteredMovies=movies.filter((movie)=>{
      const matchestitle=movie.title
      .toLowerCase()
      .includes(searchText.toLowerCase());

      const matchesgener=SelectedGener === ""  || movie.genres.includes(SelectedGener)
        return matchestitle && matchesgener;
    })
      
  return (
    <div>
      <FilterBar 
      movies={movies} 
      searchText={searchText}
      setSearchText={setSearchtext}
      SelectedGener={SelectedGener}
      setSelectedGener={setSelectedGener}
      genres={allGenres}

      ></FilterBar>
      <MovieTable  movies={filteredMovies} setMovies={setMovies} ></MovieTable>
      <Addmovie   movies={movies}  setMovies={setMovies}></Addmovie>
    </div>
  )
}

export default MovieListPage