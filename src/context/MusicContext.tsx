import useStoredState from "@/hooks/useStoredState";
import React, { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

//rewriting it to save the playlist and likes to supabase, checks the signed-in user and only show their music

export type Playlist = {
  id: string;
  name: string;
  songIds: string[];
};

type MusicContextType = {
  playlists: Playlist[];
  likedIds: string[];
  loading: boolean;
  message: string;
  addPlaylist: (name: string) => Promise<string>; //now returns the new playlists id
  addSongToPlaylist: (playlistId: string, songId: string) => Promise<void>;
  renamePlaylist: (playlistId: string, name: string) => Promise<void>;
  deletePlaylist: (playlistId: string) => Promise<void>;
  removeSongFromPlaylist: (playlistId: string, songId: string) => Promise<void>;
  isLiked: (songId: string) => boolean;
  toggleLike: (songId: string) => Promise<void>;
  covers: Record<string, string>;
  setCover: (playlistId: string, uri: string) => Promise<void>;
};

const MusicContext = createContext<MusicContextType | undefined>(undefined);

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const [userId, setUserId] = useState<string | null>(null);
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const { value: covers, save: saveCovers } = useStoredState<
    Record<string, string>
  >("covers", {});
  //logs error messages
  useEffect(() => {
    if (message) console.log("Supabase message:", message);
  }, [message]);

  //knows who signed in
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserId(session?.user.id ?? null);
    });

    return () => {
      data.subscription.unsubscribe();
    };
  }, []);

  //load the users playlist and likes whenever the signed in changes
  useEffect(() => {
    if (userId === null) {
      setPlaylists([]);
      setLikedIds([]);
      setLoading(false);
      return;
    }

    const load = async () => {
      setLoading(true);
      setMessage("");

      const playListResult = await supabase
        .from("playlists")
        .select("id, name, playlist_songs(song_id)")
        .order("created_at", { ascending: false });

      if (playListResult.error) {
        setMessage(playListResult.error.message);
      } else {
        setPlaylists(
          playListResult.data.map((row) => ({
            id: row.id,
            name: row.name,
            songIds: row.playlist_songs.map(
              (song: { song_id: string }) => song.song_id,
            ),
          })),
        );
      }

      const likedResult = await supabase
        .from("liked_songs")
        .select("song_id")
        .order("liked_at", { ascending: false });

      if (likedResult.error) {
        setMessage(likedResult.error.message);
      } else {
        setLikedIds(likedResult.data.map((row) => row.song_id));
      }

      setLoading(false);
    };

    load();
  }, [userId]);

  const addPlaylist = async (name: string) => {
    const { data, error } = await supabase
      .from("playlists")
      .insert({ name })
      .select("id , name")
      .single();

    if (error) {
      throw new Error(error.message);
    }

    setPlaylists([{ id: data.id, name: data.name, songIds: [] }, ...playlists]);
    return data.id;
  };

  //add to playlist
  const addSongToPlaylist = async (playlistId: string, songId: string) => {
    const playlist = playlists.find((p) => p.id === playlistId);
    if (!playlist || playlist.songIds.includes(songId)) return;

    const { error } = await supabase
      .from("playlist_songs")
      .insert({ playlist_id: playlistId, song_id: songId });

    if (error) {
      setMessage(error.message);
      return;
    }
    const updated = playlists.map((p) => {
      if (p.id === playlistId) {
        return { ...p, songIds: [...p.songIds, songId] };
      }
      return p;
    });

    setPlaylists(updated);
  };

  const renamePlaylist = async (playlistId: string, name: string) => {
    const trimmed = name.trim();
    if (!trimmed) {
      throw new Error("Playlist name can't be empty");
    }

    const { error } = await supabase
      .from("playlists")
      .update({ name: trimmed })
      .eq("id", playlistId);

    if (error) {
      throw new Error(error.message);
    }

    const updated = playlists.map((p) => {
      if (p.id === playlistId) {
        return { ...p, name: trimmed };
      }
      return p;
    });

    setPlaylists(updated);
  };

  const deletePlaylist = async (playlistId: string) => {
    const { error } = await supabase
      .from("playlists")
      .delete()
      .eq("id", playlistId);

    if (error) {
      throw new Error(error.message);
    }

    setPlaylists(playlists.filter((p) => p.id !== playlistId));
  };

  const removeSongFromPlaylist = async (playlistId: string, songId: string) => {
    const { error } = await supabase
      .from("playlist_songs")
      .delete()
      .eq("playlist_id", playlistId)
      .eq("song_id", songId);

    if (error) {
      throw new Error(error.message);
    }

    const updated = playlists.map((p) => {
      if (p.id === playlistId) {
        return { ...p, songIds: p.songIds.filter((id) => id !== songId) };
      }
      return p;
    });

    setPlaylists(updated);
  };
  const isLiked = (songId: string) => likedIds.includes(songId);

  //liked button
  const toggleLike = async (songId: string) => {
    if (isLiked(songId)) {
      const { error } = await supabase
        .from("liked_songs")
        .delete()
        .eq("song_id", songId);

      if (error) {
        setMessage(error.message);
        return;
      }

      setLikedIds(likedIds.filter((id) => id !== songId));
    } else {
      const { error } = await supabase
        .from("liked_songs")
        .insert({ song_id: songId });

      if (error) {
        setMessage(error.message);
        return;
      }

      setLikedIds([songId, ...likedIds]);
    }
  };

  const setCover = async (playlistId: string, uri: string) => {
    await saveCovers({ ...covers, [playlistId]: uri });
  };

  return (
    <MusicContext.Provider
      value={{
        playlists,
        likedIds,
        loading,
        message,
        addPlaylist,
        addSongToPlaylist,
        renamePlaylist,
        deletePlaylist,
        removeSongFromPlaylist,
        isLiked,
        toggleLike,
        covers,
        setCover,
      }}
    >
      {children}
    </MusicContext.Provider>
  );
}

export function useMusic() {
  const context = useContext(MusicContext);

  if (!context) {
    throw new Error("useMusic must be used inside MusicProvider");
  }

  return context;
}
