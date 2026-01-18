import React from 'react'

const FilterBar = ({ searchText, setSearchText, SelectedGener, setSelectedGener, movies }) => {
    return (
        <div style={{ padding: "20px" }}>
            <h2>🎬 Movies List Page</h2>
            <p>Total Movies Loaded: {movies.length}</p>
            <h2>🔎Search movie</h2>
            <input type="text" placeholder='search for the movie' value={searchText} onChange={(e) => {
                setSearchText(e.target.value)
            }} />



            <h2>🎭Gener</h2>
            <select style={{ padding: "10px 20px" }} value={SelectedGener} onChange={(e) => {
               setSelectedGener(e.target.value)
            }}>
                <option value="">All Genres</option>
                <option value="Action">Action</option>
                <option value="Comedy">Comedy</option>
                <option value="Drama">Drama</option>
                <option value="Horror">Horror</option>
                <option value="Sci-Fi">Sci-Fi</option>
            </select>


        </div>
    )
}

export default FilterBar