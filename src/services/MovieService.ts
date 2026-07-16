import { MovieRepository } from "../repositories/MovieRepository";

export class MovieService {

  private repository = new MovieRepository();

  async getAllMovies() {
    return this.repository.findAll();
  }

}