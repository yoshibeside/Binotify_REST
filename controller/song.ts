import Zod from "../lib/zod";
import { Request, Response } from "express";
import Err from "../types/errorMessage";
import prisma from "../service/prisma";
import { User } from "@prisma/client";

async function createSong(
  req: Request<{}, {}, any>,
  res: Response
): Promise<void> {
  // check body
  const { judul } = Zod.createSongSchema.parse(req.body);

  const user: User = res.locals.user;

  const audioPath = "stub"; //TODO: upload ke tempat lain gtw

  const song = await prisma.song.create({
    data: {
      judul,
      penyanyiId: user.userId,
      audioPath,
    },
  });

  res.json({
    isError: false,
    message: "Song Created",
    data: song,
  });
}

async function readMany(_: Request<{}, {}, any>, res: Response): Promise<void> {
  const user = res.locals.user;

  const result = await prisma.song.findMany({
    where: {
      penyanyiId: user.userId,
    },
  });

  res.json({
    isError: false,
    message: "Songs Returned",
    data: { songs: result },
  });
}

async function updateSong(req: Request<{}, {}, any>, res: Response) {
  const { songId } = req.params as { songId: string };
  const song = await prisma.song.findUnique({
    where: {
      songId: parseInt(songId),
    },
  });
  if (!song) {
    throw new Err.BadRequestError(`Song id with id ${songId} is not found`);
  }

  const { judul } = Zod.updateSongSchema.parse(req.body);
  const audioPath = "stub"; // TODO: implement stub

  const newSong = await prisma.song.update({
    where: {
      songId: parseInt(songId),
    },
    data: {
      judul,
      audioPath,
    },
  });

  res.json({
    isError: false,
    message: "Songs updated",
    data: newSong,
  });
}

async function deleteSong(req: Request<{}, {}, any>, res: Response) {
  const { songId } = req.params as { songId: string };
  const song = await prisma.song.findUnique({
    where: {
      songId: parseInt(songId),
    },
  });
  if (!song) {
    throw new Err.BadRequestError(`Song with id ${songId} not found`);
  }

  const deletedSong = await prisma.song.delete({
    where: {
      songId: parseInt(songId),
    },
  });

  res.json({
    isError: false,
    message: "Songs deleted",
    data: deletedSong,
  });
}

export default {
  createSong,
  updateSong,
  readMany,
  deleteSong,
};
