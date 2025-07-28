import { act } from "react";

export interface Movie {
    id: number; // Unique identifier for the movie
    title: string; // Title of the movie
    releaseDate: string; // Release date of the movie
    genreIds: string; // Genre of the movie
    synopsis: string; // Synopsis of the movie
    myRating: number; // Custom rating given by me
    posterUrl: string; // URL of the movie poster
}
