import MovieCard from "../components/MovieCard";
import { useState } from "react";

function Home(){
    const [searchQuery, setSearchQuery] = useState("");
    const movies = [
        {id: 1, title: "John wick", relese_date: "2020"},
        {id: 2, title: "Terminator", relese_date: "1999"},
        {id: 3, title: "Odessy", relese_date: "2026"}
    ];

    // js Arrow function
    const handleSearch = () =>  {
        e.preventDefault()
        alert(searchQuery)
        setSearchQuery("")
    }

    return(
        <div className="home">
            <form action="" onSubmit={handleSearch} className="search-form">
                <input type="text" placeholder="Search for movies..." className="search-input" 
                value={searchQuery} onChange={(e)=> setSearchQuery(e.target.value)} />
                <button type="submit" className="search-btn">Search</button>
            </form>
            <div className="movie-grid">
                {movies.map((movie)=> 
                    movie.title.toLowerCase().startsWith(searchQuery) && (<MovieCard movie={movie} key={movie.id}/>
                ))}
            </div>
        </div>
    )

}
export default Home;