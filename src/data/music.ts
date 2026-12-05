//all of the music goes here, the database never stores songs only their id in liked_songs.song_id and playlist_songs.song_id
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
  cover: number;
};

export const ALBUMS: Album[] = [
  {
    id: "a01",
    type: "Single",
    title: "hotel room",
    artist: "trndytrndy",
    cover: require("../../assets/covers/a01.jpg"),
  },
  {
    id: "a02",
    type: "Single",
    title: "Regardless",
    artist: "Portraits Of Tracy",
    cover: require("../../assets/covers/a02.jpg"),
  },
  {
    id: "a03",
    type: "Single",
    title: "Caught In A Jam",
    artist: "Portraits Of Tracy",
    cover: require("../../assets/covers/a03.jpg"),
  },
  {
    id: "a04",
    type: "Album",
    title: "Imaginal Disk",
    artist: "Magdalena Bay",
    cover: require("../../assets/covers/a04.png"),
  },
  {
    id: "a05",
    type: "Single",
    title: "take a trip",
    artist: "Henrik",
    cover: require("../../assets/covers/a05.jpg"),
  },
  {
    id: "a06",
    type: "Album",
    title: "Hozier",
    artist: "Hozier",
    cover: require("../../assets/covers/a06.png"),
  },
  {
    id: "a07",
    type: "Single",
    title: "Lady Lie",
    artist: "Rainbow Kitten Surprise",
    cover: require("../../assets/covers/a07.jpg"),
  },
  {
    id: "a08",
    type: "Single",
    title: "Don't Let Me",
    artist: "Morningsiders",
    cover: require("../../assets/covers/a08.jpg"),
  },
  {
    id: "a09",
    type: "Album",
    title: "Mt. Joy",
    artist: "Mt. Joy",
    cover: require("../../assets/covers/a09.jpg"),
  },
  {
    id: "a10",
    type: "Single",
    title: "I'll Believe In Anything",
    artist: "Wolf Parade",
    cover: require("../../assets/covers/a10.jpg"),
  },
  {
    id: "a11",
    type: "Single",
    title: "Too Sweet",
    artist: "Hozier",
    cover: require("../../assets/covers/a11.jpg"),
  },
  {
    id: "a12",
    type: "Single",
    title: "Strangers",
    artist: "Mt. Joy",
    cover: require("../../assets/covers/a12.jpg"),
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

  // Hozier album (a06)
  {
    id: "s11",
    title: "Work Song",
    artist: "Hozier",
    albumId: "a06",
    file: require("../../assets/music/s11.mp3"),
  },
  // Hozier single
  {
    id: "s12",
    title: "Too Sweet",
    artist: "Hozier",
    albumId: "a11",
    file: require("../../assets/music/s12.mp3"),
  },

  // Mt. Joy album (a09)
  {
    id: "s13",
    title: "Astrovan",
    artist: "Mt. Joy",
    albumId: "a09",
    file: require("../../assets/music/s13.mp3"),
  },
  {
    id: "s14",
    title: "Jenny Jenkins",
    artist: "Mt. Joy",
    albumId: "a09",
    file: require("../../assets/music/s14.mp3"),
  },
  // Mt. Joy single
  {
    id: "s15",
    title: "Strangers",
    artist: "Mt. Joy",
    albumId: "a12",
    file: require("../../assets/music/s15.mp3"),
  },

  // Magdalena Bay, Imaginal Disk (a04)
  {
    id: "s16",
    title: "Image",
    artist: "Magdalena Bay",
    albumId: "a04",
    file: require("../../assets/music/s16.mp3"),
  },
  {
    id: "s17",
    title: "Death & Romance",
    artist: "Magdalena Bay",
    albumId: "a04",
    file: require("../../assets/music/s17.mp3"),
  },
  {
    id: "s18",
    title: "Killing Time",
    artist: "Magdalena Bay",
    albumId: "a04",
    file: require("../../assets/music/s18.mp3"),
  },
];
