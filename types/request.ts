export type Session = {
  userid: number;
  username: string;
};

export type SongsSubscribedRes = {
  subscription: Subscription[];
};
export type Subscription = {
  creator_id: number;
  subscriber_id: number;
  status: string;
};

export type ArtistByID = {
  userId: number;
};
