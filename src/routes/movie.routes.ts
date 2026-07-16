import { Router } from "express";
import { MovieController } from "../controllers/MovieController";

const router = Router();

const movieController = new MovieController();

router.get("/", movieController.getHome);
router.get("/movies", movieController.getAllMovies);

export default router;