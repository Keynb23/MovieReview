// src/components/MovieCard.jsx
import React from 'react';
import ReviewFunction from './ReviewFunction';

const MovieCard = ({ movie, isActive, onClick, genresMap, onNext, onPrev, activeCardRef }) => {
    const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/';
    const THUMBNAIL_SIZE = 'w200'; // For inactive cards
    const POSTER_SIZE = 'w500'; // For active cards

    const genreNames = movie.genreIds
        .map(id => genresMap[id])
        .filter(name => name)
        .join(', ');

    return (
        <div
            className={`movie-card ${isActive ? 'active' : ''}`}
            // IMPORTANT: Only attach onClick to expand if NOT active.
            // When active, clicks are handled by the stopPropagation on the div itself.
            onClick={!isActive ? () => onClick(movie.id) : undefined} // Changed to undefined when active
            ref={activeCardRef} // Attach the ref here for click outside detection
        >
            {/* Close button for active card */}
            {isActive && (
                <button className="close-button" onClick={(e) => {
                    e.stopPropagation(); // Prevent the card's onClick from firing and bubbling to document
                    onClick(null); // Set activeMovieId to null to close the card
                    console.log("Close button clicked. Card closed."); // Console log
                }}>
                    &times;
                </button>
            )}

            <div className="movie-content">
                {/* Text content always on the left for active card */}
                <div className="movie-info-text">
                    <h2 className="movie-title">{movie.title}</h2>
                    <p className="tmdb-rating-display">IMDb's Rating: {movie.voteAverage ? movie.voteAverage.toFixed(1) : 'N/A'}</p>
                    <p className="movie-genre">Genre: {genreNames || 'N/A'}</p>
                    <p className="movie-release-date">Release Date: {movie.releaseDate}</p>
                    <p className="movie-synopsis">{movie.synopsis}</p>
                    {/* My Review (h2 tag) */}
                    {movie.myRating !== undefined && movie.myRating !== null && movie.myRating !== '' && (
                        <h2 className="my-review-display">My Review: {movie.myRating}</h2>
                    )}
                    {/* Add ReviewFunction here for the active card */}
                    {isActive && (
                        <ReviewFunction
                            movieId={movie.id}
                            initialRating={movie.myRating}
                            onRatingChange={(id, newRating) => {
                                console.log(`Movie ID: ${id}, New Rating: ${newRating}`);
                                // To persist this, you'd need to lift state up to App.jsx
                                // and update the 'movies' array there.
                            }}
                        />
                    )}

                    {/* Next/Previous Buttons */}
                    {isActive && (
                        <div className="navigation-buttons">
                            <button className="nav-button prev-button" onClick={(e) => { e.stopPropagation(); onPrev(); console.log("Previous button clicked."); }}>
                                &larr; Previous
                            </button>
                            <button className="nav-button next-button" onClick={(e) => { e.stopPropagation(); onNext(); console.log("Next button clicked."); }}>
                                Next &rarr;
                            </button>
                        </div>
                    )}
                </div>

                {/* Poster image for active card - now a distinct <img> element */}
                {isActive && movie.posterUrl ? (
                    <div className="movie-poster-active-container">
                        <img src={`${IMAGE_BASE_URL}${POSTER_SIZE}${movie.posterUrl}`} alt={movie.title} className="movie-poster-active" />
                    </div>
                ) : null}
            </div>

            {/* Thumbnail image for non-active state */}
            {!isActive && movie.posterUrl ? (
                <img src={`${IMAGE_BASE_URL}${THUMBNAIL_SIZE}${movie.posterUrl}`} alt={movie.title} className="movie-poster-thumb" />
            ) : (
                // Only show "No Poster" if not active and no poster URL
                !isActive && <div className="no-poster">No Poster Available</div>
            )}
        </div>
    );
};

export default MovieCard;