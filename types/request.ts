export type RegisBodyRequest = {
  username: string;
  name: string;
  email: string;
  password: string;
};

export type LoginBodyRequest = {
  username: string;
  password: string;
};

export type Session = {
  userid: number;
  username: string;
};

export type SongBodyRequest = {
  judul: string;
  audiopath: string;
};
