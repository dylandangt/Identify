const clientId = process.env.EXPO_PUBLIC_JAMENDO_CLIENT_ID;

if (!clientId) {
  throw new Error(
    "Missing EXPO_PUBLIC_JAMENDO_CLIENT_ID. Check .env, then restart.",
  );
}

const BASE_URL = `https://api.jamendo.com/v3.0/tracks/?client_id=${clientId}&format=json&audioformat=mp32`;

// fields
export type Song = {
  id: string;
  name: string;
  artist_name: string;
  album_name: string;
  image: string; // cover picture
  audio: string; // link the player streams
  duration: number; // seconds
};

const getTracks = async (query: string): Promise<Song[]> => {
  const response = await fetch(BASE_URL + query);

  if (!response.ok) {
    throw new Error("The server answered " + response.status);
  }

  const json = await response.json();

  // jamedo error
  if (json.headers.status !== "success") {
    throw new Error(json.headers.error_message);
  }

  return json.results;
};

// home, recco for today
export const getRecommendedSongs = () =>
  getTracks("&order=popularity_month&limit=20");

// home, "more like [artist]": songs by the same artist as the last song played
export const getSongsByArtist = (artist: string) =>
  getTracks("&artist_name=" + encodeURIComponent(artist) + "&limit=10");

// search and songs that matches
export const searchSongs = (text: string) =>
  getTracks(
    "&namesearch=" +
      encodeURIComponent(text) +
      "&order=popularity_total&limit=20",
  );

// Liked and Playlist Detail:
export const getSongsByIds = async (ids: string[]): Promise<Song[]> => {
  if (ids.length === 0) {
    return [];
  }

  const songs = await getTracks(
    "&id=" + ids.join("+") + "&limit=" + ids.length,
  );

  return ids
    .map((id) => songs.find((song) => song.id === id))
    .filter((song): song is Song => song !== undefined);
};
