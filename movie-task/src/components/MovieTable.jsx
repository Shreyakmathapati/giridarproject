import React, { useState } from 'react'

const MovieTable = ({movies,setMovies}) => {
  const [editindex,seteditindex]=useState(null)
  const [editmovie,seteditmovie]=useState({title:"",year:"",cast:"",genres:""})

const handleEdit=(index,movie)=>{
  seteditindex(index)

  seteditmovie({
    title:movie.title,
    year:movie.year,
    cast:movie.cast.join(","),
    genres:movie.genres.join(",")

  })
}

const saveMovie =()=>{
  const updatedList=[...movies]

  updatedList[editindex]={
    ...editmovie,
    year: Number(editmovie.year),
      cast: editmovie.cast.split(",").map(c => c.trim()),
      genres: editmovie.genres.split(",").map(g => g.trim())
  }

  setMovies(updatedList)
  localStorage.setItem("movies",JSON.stringify(updatedList))
 seteditindex(null)
}

 const deleteMovie = (index) => {
  const updatedList = movies.filter((_, i) => i !== index)
  setMovies(updatedList);
  localStorage.setItem("movies", JSON.stringify(updatedList))

}




  return (
  <table   border="1"  cellPadding="8px">
    <thead>
        <tr>
            <th>TITLE</th>
            <th>YEAR</th>
            <th>CAST</th>
            <th>GENERS</th>
        </tr>
    </thead>
    <tbody>
       {movies.map((movie, index) =>
          editindex === index ? (
            <tr key={index}>
              <td><input value={editmovie.title} onChange={e => seteditmovie({...editmovie, title: e.target.value})}/></td>
              <td><input value={editmovie.year} onChange={e => seteditmovie({...editmovie, year: e.target.value})}/></td>
              <td><input value={editmovie.cast} onChange={e => seteditmovie({...editmovie, cast: e.target.value})}/></td>
              <td><input value={editmovie.genres} onChange={e => seteditmovie({...editmovie, genres: e.target.value})}/></td>
              <td>
                <button onClick={saveMovie}>Save</button>
                <button onClick={() => seteditindex(null)}>Cancel</button>
              </td>
            </tr>
          ) : (
            <tr key={index}>
              <td>{movie.title}</td>
              <td>{movie.year}</td>
              <td>{movie.cast.join(", ")}</td>
              <td>{movie.genres?.join(", ") || "No Genres"}</td>
              <td><button onClick={() => handleEdit(index, movie)}>✏ Edit</button></td>
                <td> <button onClick={() => deleteMovie(index)}> Delete</button></td>
            </tr>
      ))}
    </tbody>
  </table>
  )
}

export default MovieTable