import { prisma } from "../database/prisma";

export class MovieRepository {

  async findAll() {
    return prisma.movie.findMany({
      orderBy: {
        createdAt: "desc"
      }
    });
  }

}