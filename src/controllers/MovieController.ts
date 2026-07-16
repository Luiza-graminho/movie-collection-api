import { Request, Response } from "express";
import { MovieService } from "../services/MovieService";

export class MovieController {

    private service = new MovieService();

    getHome(request: Request, response: Response) {
        return response.status(200).json({
            success: true,
            message: "Movie Collection API is running"
        });
    }

    async getAllMovies(request: Request, response: Response) {

        const movies = await this.service.getAllMovies();

        return response.status(200).json(movies);

    }
}


