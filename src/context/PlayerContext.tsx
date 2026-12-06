import {
  setAudioModeAsync,
  useAudioPlayer,
  useAudioPlayerStatus,
} from "expo-audio";
import React, { createContext, useContext, useEffect, useState } from "react";
import useStoredState from "../hooks/useStoredState";
import { Song } from "../lib/jamendo";

type PlayerContextType = {
  song: Song | null;
  playing: boolean;
  position: number;
  duration: number;
  lastSongId: string | null;
  playSong: (song: Song, queue?: Song[]) => void;
  togglePlay: () => void;
  next: () => void;
  previous: () => void;
  seekTo: (seconds: number) => void;
};

const PlayerContext = createContext<PlayerContextType | undefined>(undefined);

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const player = useAudioPlayer(null);
  const status = useAudioPlayerStatus(player);

  const [queue, setQueue] = useState<Song[]>([]);
  const [index, setIndex] = useState(0);

  const { value: lastSongId, save: saveLastSongId } = useStoredState<
    string | null
  >("lastSongId", null);

  const song = queue[index] ?? null;
  const duration =
    status.duration > 0 ? status.duration : (song?.duration ?? 0);

  useEffect(() => {
    setAudioModeAsync({ playsInSilentMode: true });
  }, []);

  const startSong = (target: Song) => {
    player.replace(target.audio);
    player.play();
    saveLastSongId(target.id);
  };

  const playSong = (target: Song, list: Song[] = [target]) => {
    const position = list.findIndex((item) => item.id === target.id);

    if (position === -1) {
      setQueue([target]);
      setIndex(0);
    } else {
      setQueue(list);
      setIndex(position);
    }

    startSong(target);
  };

  const togglePlay = () => {
    if (!song) return;

    if (status.playing) {
      player.pause();
      return;
    }

    if (duration > 0 && status.currentTime >= duration - 0.5) {
      player.seekTo(0);
    }

    player.play();
  };

  const next = () => {
    if (index + 1 >= queue.length) return;

    setIndex(index + 1);
    startSong(queue[index + 1]);
  };

  const previous = () => {
    if (!song) return;

    if (index === 0 || status.currentTime > 3) {
      player.seekTo(0);
      return;
    }

    setIndex(index - 1);
    startSong(queue[index - 1]);
  };

  const seekTo = (seconds: number) => {
    player.seekTo(seconds);
  };

  useEffect(() => {
    if (status.didJustFinish) {
      next();
    }
  }, [status.didJustFinish]);

  return (
    <PlayerContext.Provider
      value={{
        song,
        playing: status.playing,
        position: status.currentTime,
        duration,
        lastSongId,
        playSong,
        togglePlay,
        next,
        previous,
        seekTo,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const context = useContext(PlayerContext);

  if (!context) {
    throw new Error("usePlayer must be used inside PlayerProvider");
  }

  return context;
}
