import Zod from "../lib/zod";
import { Request, Response } from "express";
import Err from "../types/errorMessage";
import prisma from "../service/prisma";
import { User } from "@prisma/client";
import soap from "../service/binotify-soap";
import { SongsSubscribedRes, Subscription } from "../types/request";
import fs from "fs";

async function createSong(
  req: Request<{}, {}, any>,
  res: Response
): Promise<void> {
  // check body
  const { judul } = Zod.createSongSchema.parse(req.body);

  const user: User = res.locals.user;

  const audioFile: Express.Multer.File | undefined = req.file;

  if (!audioFile) {
    throw new Err.BadRequestError("File is required");
  }

  // upload file
  let audioPath = "";

  const song = await prisma.song.create({
    data: {
      judul,
      penyanyiId: user.userId,
      audioPath,
    },
  });

  audioPath = `public/songs/${song.songId}.mp3`;

  fs.writeFileSync(audioPath, audioFile.buffer);

  const updatedSong = await prisma.song.update({
    where: {
      songId: song.songId,
    },
    data: {
      audioPath: "/songs/" + song.songId + ".mp3",
    },
  });

  res.json({
    isError: false,
    message: "Song Created",
    data: updatedSong,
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

  const audioFile: Express.Multer.File | undefined = req.file;

  const song = await prisma.song.findUnique({
    where: {
      songId: parseInt(songId),
    },
  });
  if (!song) {
    throw new Err.BadRequestError(`Song id with id ${songId} is not found`);
  }

  const { judul } = Zod.updateSongSchema.parse(req.body);

  const diff: any = {
    judul,
  };
  if (audioFile) {
    // updating audio
    const audioPath = `public/songs/${song.songId}.mp3`;
    if (fs.existsSync(audioPath)) {
      fs.unlinkSync(audioPath);
    }
    fs.writeFileSync(audioPath, audioFile.buffer);
    diff["audioPath"] = "/songs/" + song.songId + ".mp3";
  }

  const updatedSong = await prisma.song.update({
    where: {
      songId: parseInt(songId),
    },
    data: diff,
  });

  res.json({
    isError: false,
    message: "Songs updated",
    data: updatedSong,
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

  const audioPath = `public/songs/${song.songId}.mp3`;

  if (fs.existsSync(audioPath)) {
    fs.unlink(audioPath, (err) => {
      if (err) {
        throw new Err.BadRequestError("Unable to delete your song");
      }
    });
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

async function getSubscribedSong(
  req: Request<{}, {}, any, { subscriber_id: number }>,
  res: Response
) {
  const { subscriber_id } = req.query;
  const validation: SongsSubscribedRes =
    await soap.getSubscriptionBySubscriberId(subscriber_id);

  // only filter accepted status
  const accepted: SongsSubscribedRes = {
    subscription: validation.subscription.filter((sub: Subscription) => {
      return sub.status == "ACCEPTED";
    }),
  };

  const result = await prisma.song
    .findMany({
      where: {
        penyanyiId: {
          in: accepted.subscription.map((sub: Subscription) => sub.creator_id),
        },
      },
      include: {
        penyanyi: {
          select: {
            name: true,
          },
        },
      },
    })
    .then((songs) => {
      return songs.map((song) => {
        return {
          ...song,
          penyanyi: song.penyanyi.name,
        };
      });
    });
  res.json({
    isError: false,
    message: "Get Songs List Success",
    data: {
      songs: result,
    },
  });
}

export default {
  createSong,
  updateSong,
  readMany,
  deleteSong,
  getSubscribedSong,
};
