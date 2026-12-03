//all of the music goes here, the database never stores songs only their id in liked_songs.song_id and playlists.song_id
//the app uses that id to look up the song

export type Song = {
  id: string;
  title: string;
  artist: string;
  albumId: string;
  file: number;
};

export type Album = {
  id: string;
  type: "Album" | "Single";
  title: string;
  artist: string;
};

export const ALBUMS: Album[] = [
  { id: "a01", type: "Single", title: "hotel room", artist: "trndytrndy" },
  {
    id: "a02",
    type: "Single",
    title: "Regardless",
    artist: "Portraits Of Tracy",
  },
  {
    id: "a03",
    type: "Single",
    title: "Caught In A Jam",
    artist: "Portraits Of Tracy",
  },
  {
    id: "a04",
    type: "Single",
    title: "The Ballad of Matt & Mica",
    artist: "Magdalena Bay",
  },
  { id: "a05", type: "Single", title: "take a trip", artist: "Henrik" },
  { id: "a06", type: "Single", title: "Someone New", artist: "Hozier" },
  {
    id: "a06",
    type: "Single",
    title: "Lady Lie",
    artist: "Rainbow Kitten Surprise",
  },
  { id: "a06", type: "Single", title: "Don't Let Me", artist: "Morningsiders" },
  { id: "a06", type: "Single", title: "Silver Lining", artist: "Mt. Joy" },
  {
    id: "a06",
    type: "Single",
    title: "I'll Believe In Anything",
    artist: "I'll Believe In Anything",
  },
];

export const SONGS: Song[] = [
  {
    id: "s01",
    title: "hotel room",
    artist: "trndytrndy",
    albumId: "a01",
    file: require("../../assets/music/s01.mp3"),
  },
  {
    id: "s02",
    title: "Regardless",
    artist: "Portraits Of Tracy",
    albumId: "a02",
    file: require("../../assets/music/s02.mp3"),
  },
  {
    id: "s03",
    title: "Caught In A Jam",
    artist: "Portraits Of Tracy",
    albumId: "a03",
    file: require("../../assets/music/s03.mp3"),
  },
  {
    id: "s04",
    title: "The Ballad of Matt & Mica",
    artist: "Magdalena Bay",
    albumId: "a04",
    file: require("../../assets/music/s04.mp3"),
  },
  {
    id: "s05",
    title: "take a trip",
    artist: "Henrik",
    albumId: "a05",
    file: require("../../assets/music/s05.mp3"),
  },
  {
    id: "s06",
    title: "Someone New",
    artist: "Hozier",
    albumId: "a06",
    file: require("../../assets/music/s06.mp3"),
  },
  {
    id: "s07",
    title: "Lady Lie",
    artist: "Rainbow Kitten Surprise",
    albumId: "a07",
    file: require("../../assets/music/s07.mp3"),
  },
  {
    id: "s08",
    title: "Don't Let Me",
    artist: "Morningsiders",
    albumId: "a08",
    file: require("../../assets/music/s08.mp3"),
  },
  {
    id: "s09",
    title: "Silver Lining",
    artist: "Mt. Joy",
    albumId: "a09",
    file: require("../../assets/music/s09.mp3"),
  },
  {
    id: "s10",
    title: "I'll Believe In Anything",
    artist: "Wolf Parade",
    albumId: "a10",
    file: require("../../assets/music/s10.mp3"),
  },
];
