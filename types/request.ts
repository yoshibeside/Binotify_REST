export type Session = {
  userid: number;
  username: string;
};

export type SongsSubscribedRes = {
  subscription: SongSubscribed[];
};
export type SongSubscribed = {
  creator_id: number;
  subscriber_id: number;
  status: string;
};

export type Penyanyi = {
  penyanyiId: number;
};
