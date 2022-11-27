import Zod from "../lib/zod";
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import Err from "../types/errorMessage";
import Prisma from "../service/prisma";
import { SongBodyRequest } from "../types/request";
import t from "../lib/changeToken";

class Song {
  // Data type definition
  _req: Request<{}, {}, any>;
  _res: Response;
  prisma: PrismaClient;

  constructor(req: Request<{}, {}, any>, res: Response) {
    this._req = req;
    this._res = res;
    this.prisma = Prisma.client;
  }

  async create(): Promise<void> {
    const body: SongBodyRequest = this._req.body;
    // check body
    const resultValid = Zod.songScheme.safeParse(body);
    if (!resultValid.success) {
      const errMessage = JSON.parse(resultValid.error.message);
      throw new Err.BadRequestError(
        errMessage[0].path + " " + errMessage[0].message
      );
    }
    // get token information
    const token = t.translatedToken(this._req);
    if (!token) {
      throw new Err.UnauthenticatedError();
    }

    const { judul, audiopath } = body;
    // handle if
    const songExist = await this.prisma.song.findMany({
      where: {
        judul,
      },
    });
    if (songExist[0]) {
      throw new Err.BadRequestError("Song with that title already exist");
    }

    await this.prisma.song.create({
      data: {
        judul,
        penyanyiId: token.userid,
        audioPath: audiopath,
      },
    });

    this._res.json({
      isError: false,
      message: "Song Created",
      data: { judul, audiopath },
    });
  }

  async readMany(): Promise<void> {
    const token = t.translatedToken(this._req);
    if (!token) {
      throw new Err.UnauthenticatedError();
    }

    const result = await this.prisma.song.findMany({
      where: {
        penyanyiId: token.userid,
      },
    });

    this._res.json({
      isError: false,
      message: "Songs Returned",
      data: { songs: result },
    });
  }

  async update(songId: number): Promise<void> {
    const body: SongBodyRequest = this._req.body;

    if (!body.audiopath && !body.judul) {
      throw new Err.BadRequestError("No value to update");
    }
    if (body.audiopath) {
      await this.prisma.song.update({
        where: {
          songId: songId,
        },
        data: {
          judul: body.judul,
        },
      });
    }
    if (body.judul) {
      await this.prisma.song.update({
        where: {
          songId: songId,
        },
        data: {
          audioPath: body.audiopath,
        },
      });
    }

    const check = await this.prisma.song.findUnique({
      where: {
        songId,
      },
    });

    this._res.json({
      isError: false,
      message: "Songs Updated",
      data: { song: check },
    });
  }

  async delete(songId: number): Promise<void> {
    const deleting = await this.prisma.song.delete({
      where: {
        songId,
      },
    });
    if (!deleting) {
      throw new Err.BadRequestError("Song not found");
    }

    this._res.json({
      isError: false,
      message: "Song " + deleting.judul + " Deleted",
      data: { song: deleting },
    });
  }
}

export default Song;
