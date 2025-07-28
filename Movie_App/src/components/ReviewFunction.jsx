// src/components/ReviewFunction.jsx
import React, { useState, useEffect } from 'react';

const ReviewFunction = ({ movieId, onRatingChange, initialRating }) => {
    const [rating, setRating] = useState(initialRating || '');

    useEffect(() => {
        setRating(initialRating || '');
    }, [initialRating]);

    const handleRatingChange = (e) => {
        let value = e.target.value;

        // No need for e.stopPropagation() here as MovieCard's onClick is undefined when active
        // e.stopPropagation();

        // Remove any non-digit or non-period characters
        value = value.replace(/[^0-9.]/g, '');

        // Allow only one period
        const parts = value.split('.');
        if (parts.length > 2) {
            value = parts[0] + '.' + parts.slice(1).join('');
        }

        setRating(value);

        // Convert and pass the formatted rating up
        let formattedRating = parseFloat(value);

        if (isNaN(formattedRating)) {
            formattedRating = ''; // If not a valid number, keep it empty or handle as needed
        } else {
            // Convert "74" to "7.4", "1" to "1.0", ".5" to "0.5"
            if (value.includes('.')) {
                // If it already has a decimal, ensure it's a valid number
                formattedRating = parseFloat(value);
            } else if (value.length === 2 && formattedRating >= 0 && formattedRating <= 100) {
                // If two digits and no decimal, assume it's like "74" -> "7.4"
                formattedRating = formattedRating / 10;
            } else if (value.length === 1 && formattedRating >= 0 && formattedRating <= 10) {
                // If one digit, assume it's like "7" -> "7.0"
                formattedRating = formattedRating; // Keep as is, or explicitly add .0 if desired
            } else if (value.startsWith('.')) {
                // If it starts with '.', prepend '0'
                formattedRating = parseFloat('0' + value);
            }

            // Clamp the rating between 0 and 10
            formattedRating = Math.max(0, Math.min(10, formattedRating));

            // Format to one decimal place if it's a number
            if (!isNaN(formattedRating)) {
                formattedRating = formattedRating.toFixed(1);
            }
        }

        if (onRatingChange) {
            onRatingChange(movieId, formattedRating);
        }
    };

    return (
        // No need for onClick={e => e.stopPropagation()} here if MovieCard handles it
        <div className="review-section">
            <h4>Your Review for Movie ID: {movieId}</h4>
            <div className="rating-input-container">
                <input
                    type="text" // Use text to prevent default number input arrows
                    className="rating-input"
                    value={rating}
                    onChange={handleRatingChange}
                    placeholder="0.0 - 10.0"
                    maxLength={4} // Max length for "10.0" or "0.5"
                />
            </div>
        </div>
    );
};

export default ReviewFunction;