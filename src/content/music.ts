export interface MusicConfig {

  playlists: string[];

  trackTitle: string;
  trackArtist: string;
  trackUrl: string;
}

export const music: MusicConfig = {
  playlists: [
    "4MeAT79uEltfgjgykyRHM5", // [1] Lo-fi 💜
    "4kdANopHQeVrtwUn4b9AD5", // [2]
    "0EqGzsH7DdFDZYDMuuaobj", // [3]
    "5mOKhJlKGqBlUVW3I9ci2m", // [4]
    "3iLw2iQsTRaeP6GvnmyQai", // [5]
    "73AsGHoK7RuirCu8et3SA2", // [6]
  ],
  trackTitle: "Pista de demostración",
  trackArtist: "chiptune de ejemplo",
  trackUrl: "/sounds/demo-track.wav",
};
