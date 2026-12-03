
import React, { createContext, useContext, useState } from "react";

export type Playlist = {
  id: string;
  name: string;
  songIds: string[];
};

type MusicContextType = {
  playlists: Playlist[];
  addPlaylist: (name: string) => void;
};

const MusicContext = createContext<MusicContextType | undefined>(undefined);

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const [playlists, setPlaylists] = useState<Playlist[]>([]);

  const addPlaylist = (name: string) => {
    const newPlaylist: Playlist = {
      id: Date.now().toString(),
      name: name,
      songIds: [],
    };

    setPlaylists((currentPlaylists) => [...currentPlaylists, newPlaylist]);
  };

  return (
    <MusicContext.Provider value={{ playlists, addPlaylist }}>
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
