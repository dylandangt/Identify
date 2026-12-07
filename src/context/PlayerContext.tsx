import {
  setAudioModeAsync,
  useAudioPlayer,
  useAudioPlayerStatus,
} from "expo-audio";
import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import useStoredState from "../hooks/useStoredState";
import { Song } from "../lib/jamendo";
import { supabase } from "../lib/supabase";

export type RepeatMode = "off" | "all" | "one";

type PlayerContextType = {
  song: Song | null;
  playing: boolean;
  position: number;
  duration: number;
  lastSongId: string | null;
  volume: number;
  shuffle: boolean;
  repeat: RepeatMode;
  playSong: (song: Song, queue?: Song[]) => void;
  togglePlay: () => void;
  next: () => void;
  previous: () => void;
  seekTo: (seconds: number) => void;
  previewVolume: (value: number) => void;
  setVolume: (value: number) => void;
  toggleShuffle: () => void;
  cycleRepeat: () => void;
};

const PlayerContext = createContext<PlayerContextType | undefined>(undefined);

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const player = useAudioPlayer(null);
  const status = useAudioPlayerStatus(player);

  const [queue, setQueue] = useState<Song[]>([]);
  const [index, setIndex] = useState(0);
  const history = useRef<number[]>([]);

  const { value: lastSongId, save: saveLastSongId } = useStoredState<
    string | null
  >("lastSongId", null);
  const { value: volume, save: saveVolume } = useStoredState<number>(
    "volume",
    1,
  );
  const { value: shuffle, save: saveShuffle } = useStoredState<boolean>(
    "shuffle",
    false,
  );
  const { value: repeat, save: saveRepeat } = useStoredState<RepeatMode>(
    "repeat",
    "off",
  );

  const song = queue[index] ?? null;
  const duration =
    status.duration > 0 ? status.duration : (song?.duration ?? 0);

  useEffect(() => {
    setAudioModeAsync({ playsInSilentMode: true });
  }, []);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") {
        player.pause();
        player.replace(null);
        setQueue([]);
        setIndex(0);
      }
    });

    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    player.volume = volume;
  }, [volume]);

  const startSong = (target: Song) => {
    player.replace(target.audio);
    player.volume = volume;
    player.play();
    saveLastSongId(target.id);
  };

  const goTo = (nextIndex: number) => {
    setIndex(nextIndex);
    startSong(queue[nextIndex]);
  };

  const playSong = (target: Song, list: Song[] = [target]) => {
    const position = list.findIndex((item) => item.id === target.id);

    history.current = [];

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
    if (queue.length === 0) return;

    if (shuffle && queue.length > 1) {
      let pick = index;

      while (pick === index) {
        pick = Math.floor(Math.random() * queue.length);
      }

      history.current.push(index);
      goTo(pick);
      return;
    }

    if (index + 1 < queue.length) {
      goTo(index + 1);
    } else if (repeat === "all") {
      goTo(0);
    }
  };

  const previous = () => {
    if (!song) return;

    if (status.currentTime > 3) {
      player.seekTo(0);
      return;
    }

    if (shuffle) {
      const last = history.current.pop();

      if (last !== undefined) {
        goTo(last);
        return;
      }
    }

    if (index > 0) {
      goTo(index - 1);
    } else if (repeat === "all" && queue.length > 1) {
      goTo(queue.length - 1);
    } else {
      player.seekTo(0);
    }
  };

  const seekTo = (seconds: number) => {
    player.seekTo(seconds);
  };

  const previewVolume = (value: number) => {
    player.volume = value;
  };

  const setVolume = (value: number) => {
    player.volume = value;
    saveVolume(value);
  };

  const toggleShuffle = () => {
    history.current = [];
    saveShuffle(!shuffle);
  };

  const cycleRepeat = () => {
    if (repeat === "off") {
      saveRepeat("all");
    } else if (repeat === "all") {
      saveRepeat("one");
    } else {
      saveRepeat("off");
    }
  };

  useEffect(() => {
    if (!status.didJustFinish) return;

    if (repeat === "one") {
      player.seekTo(0);
      player.play();
      return;
    }

    next();
  }, [status.didJustFinish]);

  return (
    <PlayerContext.Provider
      value={{
        song,
        playing: status.playing,
        position: status.currentTime,
        duration,
        lastSongId,
        volume,
        shuffle,
        repeat,
        playSong,
        togglePlay,
        next,
        previous,
        seekTo,
        previewVolume,
        setVolume,
        toggleShuffle,
        cycleRepeat,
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
