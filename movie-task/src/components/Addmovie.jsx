import React, { useState } from 'react'

const Addmovie = ({movies,setMovies}) => {
const [title,setTitle]=useState("");
const [year,setyear]=useState("");
const [cast,setcast]=useState("");
const [genres,setgenres]=useState("");

const handleSubmitt=(e)=>{
    e.preventDefault();


const newMovie={
    title,
    year:Number(year),
    cast:cast.split(",").map(c =>c.trim()),
    genres:genres.split(",").map(g=>g.trim())
}

const updateMovies=[...movies,newMovie]
setMovies(updateMovies)
localStorage.setItem("movies",JSON.stringify(updateMovies))

 setTitle("");
   setyear("");
   setcast("");
   setgenres("");
  };



  return (
    <div>
      <form action=""  onSubmit={handleSubmitt}>
        <input type="text"    placeholder='Movie title'  value={title}  onChange={(e)=>setTitle(e.target.value)}/>
        <input type="number"  placeholder='release year'  value={year} onChange={(e)=>setyear(e.target.value)}/>
        <input type="text"    placeholder='cast' value={cast} onChange={(e)=>setcast(e.target.value)}/>
        <input type="text"    placeholder='gener' value={genres} onChange={(e)=>setgenres(e.target.value)} />
        <br />
        <br />
        <button  type='submit'>Add movies</button>
      </form>
    </div>
  )
}

export default Addmovie