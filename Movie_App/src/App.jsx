// src/App.jsx
import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import MovieCard from './components/MovieCard';
import ErrorBoundary from './components/ErrorBoundary';

const App = () => {
    const apiKey = import.meta.env.VITE_TMDB_API_KEY;

    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeMovieId, setActiveMovieId] = useState(null);
    const [genresMap, setGenresMap] = useState({});

    // Ref for the active movie card (still useful for potential future features, but not for click outside)
    const activeCardRef = useRef(null);

    useEffect(() => {
        const fetchInitialData = async () => {
            try {
                setLoading(true);
                setError(null);

                if (!apiKey) {
                    console.error("Error: TMDB API Key is missing. Please check your .env file.");
                    setError("TMDB API Key is missing. Please check your .env file.");
                    setLoading(false);
                    return;
                }

                // Fetch genres first
                const genresResponse = await fetch(`https://api.themoviedb.org/3/genre/movie/list?api_key=${apiKey}`);
                if (!genresResponse.ok) {
                    throw new Error(`HTTP error fetching genres! Status: ${genresResponse.status}`);
                }
                const genresData = await genresResponse.json();
                const newGenresMap = {};
                genresData.genres.forEach(genre => {
                    newGenresMap[genre.id] = genre.name;
                });
                setGenresMap(newGenresMap);
                console.log("Genres fetched successfully:", newGenresMap);

                // Fetch popular movies
                const moviesResponse = await fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}`);
                if (!moviesResponse.ok) {
                    throw new Error(`HTTP error fetching movies! Status: ${moviesResponse.status}`);
                }
                const moviesData = await moviesResponse.json();

                const fetchedMovies = moviesData.results.map((tmdbMovie) => ({
                    id: tmdbMovie.id,
                    title: tmdbMovie.title,
                    myRating: '',
                    releaseDate: tmdbMovie.release_date,
                    synopsis: tmdbMovie.overview,
                    posterUrl: tmdbMovie.poster_path,
                    genreIds: tmdbMovie.genre_ids,
                    voteAverage: tmdbMovie.vote_average,
                }));

                setMovies(fetchedMovies);
                console.log("Movies fetched successfully:", fetchedMovies);

            } catch (err) {
                console.error("Failed to fetch data:", err);
                setError("Failed to load data. Please try again later.");
            } finally {
                setLoading(false);
            }
        };

        fetchInitialData();
    }, [apiKey]);

    const handleCardClick = (movieId) => {
        setActiveMovieId(movieId);
        console.log("Card clicked/opened. Active Movie ID:", movieId);
    };

    const handleNextMovie = () => {
        if (!activeMovieId || movies.length === 0) return;

        const currentIndex = movies.findIndex(movie => movie.id === activeMovieId);
        if (currentIndex !== -1) {
            const nextIndex = (currentIndex + 1) % movies.length;
            setActiveMovieId(movies[nextIndex].id);
            console.log("Next movie clicked. New Active Movie ID:", movies[nextIndex].id);
        }
    };

    const handlePrevMovie = () => {
        if (!activeMovieId || movies.length === 0) return;

        const currentIndex = movies.findIndex(movie => movie.id === activeMovieId);
        if (currentIndex !== -1) {
            const prevIndex = (currentIndex - 1 + movies.length) % movies.length;
            setActiveMovieId(movies[prevIndex].id);
            console.log("Previous movie clicked. New Active Movie ID:", movies[prevIndex].id);
        }
    };

    // Effect for disabling scroll and handling escape key
    useEffect(() => {
        const handleEscapeKey = (event) => {
            if (event.key === 'Escape' && activeMovieId) {
                setActiveMovieId(null); // Close the card
                console.log("Escape key pressed. Card closed.");
            }
        };

        if (activeMovieId) {
            document.body.style.overflow = 'hidden'; // Disable scrolling
            document.addEventListener('keydown', handleEscapeKey);
            // Removed document.addEventListener('mousedown', handleClickOutside);
        } else {
            document.body.style.overflow = 'unset'; // Re-enable scrolling
            document.removeEventListener('keydown', handleEscapeKey);
            // Removed document.removeEventListener('mousedown', handleClickOutside);
        }

        // Cleanup function for event listeners
        return () => {
            document.body.style.overflow = 'unset';
            document.removeEventListener('keydown', handleEscapeKey);
            // Removed document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [activeMovieId, movies]);


    return (
        <>
            <div className={`app-container ${activeMovieId ? 'active-overlay' : ''}`}>
                <h1>Movie Reviews by Key'n</h1>
                {loading && <p>Loading movies...</p>}
                {error && <p className="error-message">{error}</p>}

                <div className="movie-list">
                    {movies.map((movie) => (
                        <MovieCard
                            key={movie.id}
                            movie={movie}
                            isActive={movie.id === activeMovieId}
                            onClick={handleCardClick}
                            genresMap={genresMap}
                            onNext={handleNextMovie}
                            onPrev={handlePrevMovie}
                            activeCardRef={activeMovieId === movie.id ? activeCardRef : null}
                        />
                    ))}
                </div>
            </div>
        </>
    );
};

export default App;