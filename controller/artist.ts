import prisma from "../service/prisma";
import { Request, Response } from "express";
import redisService from "../service/redis";
// import Err from "../types/errorMessage";

async function getArtists(_: Request<{}, {}, any>, res: Response) {
  const result = await redisService.get("getArtists");
  if (result) {
    console.log("sudah masuk cache");
    res.json({
      isError: false,
      message: "Get Artists Success",
      data: { artists: JSON.parse(result) },
    });
    return;
  }
  console.log("belum masuk cache");
  const getArtists = await prisma.user
    .findMany({
      where: { isAdmin: false },
      include: {
        _count: {
          select: { songs: true },
        },
      },
    })
    .then((data) => {
      return data.map((item) => {
        return {
          userId: item.userId,
          name: item.name,
          countSongs: item._count.songs,
        };
      });
    });
  await redisService.set("getArtists", JSON.stringify(getArtists));

  res.json({
    isError: false,
    message: "Get Artists Success",
    data: { artists: getArtists },
  });
}

const getAdminEmail = async (_: Request, res: Response) => {
  const admin = await prisma.user.findFirst({
    where: { isAdmin: true },
  });
  if (!admin) {
    res.send("binotify@binotify.com");
    return;
  }
  res.send(admin.email);
};

export default {
  getArtists,
  getAdminEmail,
};
