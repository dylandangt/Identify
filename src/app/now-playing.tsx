import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useMusic } from "../context/MusicContext";
import { usePlayer } from "../context/PlayerContext";
import { colors, fonts, spacing } from "../theme/theme";

const THUMB = 14;

const formatTime = (seconds: number) => {
  const total = Math.floor(seconds);
  const minutes = Math.floor(total / 60);
  const rest = total % 60;

  return minutes + ":" + String(rest).padStart(2, "0");
};

function VolumeBar({
  value,
  onPreview,
  onCommit,
}: {
  value: number;
  onPreview: (value: number) => void;
  onCommit: (value: number) => void;
}) {
  const [width, setWidth] = useState(0);
  const [drag, setDrag] = useState<number | null>(null);

  const ratioAt = (x: number) => {
    if (width <= 0) return 0;
    return Math.min(Math.max(x / width, 0), 1);
  };

  const shown = drag ?? value;

  return (
    <View style={styles.volumeRow}>
      <Ionicons name="volume-low" size={20} color={colors.textSecondary} />

      <View
        style={styles.volumeBar}
        onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
        onStartShouldSetResponder={() => true}
        onResponderGrant={(event) => {
          const ratio = ratioAt(event.nativeEvent.locationX);
          setDrag(ratio);
          onPreview(ratio);
        }}
        onResponderMove={(event) => {
          const ratio = ratioAt(event.nativeEvent.locationX);
          setDrag(ratio);
          onPreview(ratio);
        }}
        onResponderRelease={(event) => {
          onCommit(ratioAt(event.nativeEvent.locationX));
          setDrag(null);
        }}
        onResponderTerminate={() => setDrag(null)}
      >
        <View style={styles.track}>
          <View style={[styles.fill, { width: `${shown * 100}%` }]} />
        </View>
        <View style={[styles.thumb, { left: shown * width - THUMB / 2 }]} />
      </View>

      <Ionicons name="volume-high" size={20} color={colors.textSecondary} />
    </View>
  );
}

export default function NowPlayingScreen() {
  const insets = useSafeAreaInsets();
  const {
    song,
    playing,
    position,
    duration,
    volume,
    shuffle,
    repeat,
    togglePlay,
    next,
    previous,
    seekTo,
    previewVolume,
    setVolume,
    toggleShuffle,
    cycleRepeat,
  } = usePlayer();

  const [barWidth, setBarWidth] = useState(0);
  const [dragRatio, setDragRatio] = useState<number | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const { playlists, isLiked, toggleLike, addSongToPlaylist } = useMusic();

  if (!song) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <Pressable style={styles.closeButton} onPress={() => router.back()}>
          <Ionicons name="chevron-down" size={26} color={colors.textPrimary} />
        </Pressable>
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>Nothing is playing</Text>
          <Text style={styles.emptyText}>
            Tap a song on Home to start listening.
          </Text>
        </View>
      </View>
    );
  }

  const ratioAt = (x: number) => {
    if (barWidth <= 0) return 0;
    return Math.min(Math.max(x / barWidth, 0), 1);
  };

  const playedRatio = duration > 0 ? Math.min(position / duration, 1) : 0;
  const ratio = dragRatio ?? playedRatio;
  const shownTime = dragRatio === null ? position : dragRatio * duration;

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top, paddingBottom: insets.bottom + spacing.lg },
      ]}
    >
      <Pressable style={styles.closeButton} onPress={() => router.back()}>
        <Ionicons name="chevron-down" size={26} color={colors.textPrimary} />
      </Pressable>

      <View style={styles.body}>
        <Image source={{ uri: song.image }} style={styles.cover} />

        <View style={styles.detailsRow}>
          <View style={styles.details}>
            <Text style={styles.title} numberOfLines={2}>
              {song.name}
            </Text>
            <Text style={styles.artist} numberOfLines={1}>
              {song.artist_name}
            </Text>
          </View>

          <Pressable onPress={() => toggleLike(song.id)} hitSlop={spacing.md}>
            <Ionicons
              name={isLiked(song.id) ? "heart" : "heart-outline"}
              size={28}
              color={isLiked(song.id) ? colors.primary : colors.textPrimary}
            />
          </Pressable>

          <Pressable onPress={() => setPickerOpen(true)} hitSlop={spacing.md}>
            <Ionicons
              name="add-circle-outline"
              size={28}
              color={colors.textPrimary}
            />
          </Pressable>
        </View>

        <View>
          <View
            style={styles.bar}
            onLayout={(event) => setBarWidth(event.nativeEvent.layout.width)}
            onStartShouldSetResponder={() => true}
            onResponderGrant={(event) =>
              setDragRatio(ratioAt(event.nativeEvent.locationX))
            }
            onResponderMove={(event) =>
              setDragRatio(ratioAt(event.nativeEvent.locationX))
            }
            onResponderRelease={(event) => {
              seekTo(ratioAt(event.nativeEvent.locationX) * duration);
              setDragRatio(null);
            }}
            onResponderTerminate={() => setDragRatio(null)}
          >
            <View style={styles.track}>
              <View style={[styles.fill, { width: `${ratio * 100}%` }]} />
            </View>
            <View
              style={[styles.thumb, { left: ratio * barWidth - THUMB / 2 }]}
            />
          </View>

          <View style={styles.times}>
            <Text style={styles.time}>{formatTime(shownTime)}</Text>
            <Text style={styles.time}>{formatTime(duration)}</Text>
          </View>
        </View>

        <View style={styles.controls}>
          <Pressable onPress={toggleShuffle} hitSlop={spacing.md}>
            <Ionicons
              name="shuffle"
              size={24}
              color={shuffle ? colors.primary : colors.textSecondary}
            />
          </Pressable>
          <Pressable onPress={previous} hitSlop={spacing.md}>
            <Ionicons
              name="play-skip-back"
              size={32}
              color={colors.textPrimary}
            />
          </Pressable>

          <Pressable style={styles.playButton} onPress={togglePlay}>
            <Ionicons
              name={playing ? "pause" : "play"}
              size={34}
              color={colors.background}
            />
          </Pressable>

          <Pressable onPress={next} hitSlop={spacing.md}>
            <Ionicons
              name="play-skip-forward"
              size={32}
              color={colors.textPrimary}
            />
          </Pressable>

          <Pressable onPress={cycleRepeat} hitSlop={spacing.md}>
            <Ionicons
              name="repeat"
              size={24}
              color={repeat === "off" ? colors.textSecondary : colors.primary}
            />
            {repeat === "one" && <Text style={styles.repeatBadge}>1</Text>}
          </Pressable>
        </View>

        <VolumeBar
          value={volume}
          onPreview={previewVolume}
          onCommit={setVolume}
        />
      </View>
      {pickerOpen && (
        <View style={styles.overlay}>
          <Pressable
            style={styles.backdrop}
            onPress={() => setPickerOpen(false)}
          />

          <View
            style={[
              styles.sheet,
              { paddingBottom: insets.bottom + spacing.lg },
            ]}
          >
            <Text style={styles.sheetTitle}>Add to playlist</Text>

            {playlists.length === 0 ? (
              <Text style={styles.sheetEmpty}>
                You have no playlists yet. Create one in the Create tab.
              </Text>
            ) : (
              <ScrollView style={styles.sheetList}>
                {playlists.map((playlist) => {
                  const added = playlist.songIds.includes(song.id);

                  return (
                    <Pressable
                      key={playlist.id}
                      style={styles.sheetRow}
                      disabled={added}
                      onPress={() => addSongToPlaylist(playlist.id, song.id)}
                    >
                      <Text style={styles.sheetName}>{playlist.name}</Text>
                      <Ionicons
                        name={added ? "checkmark" : "add"}
                        size={22}
                        color={added ? colors.primary : colors.textPrimary}
                      />
                    </Pressable>
                  );
                })}
              </ScrollView>
            )}
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  closeButton: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    alignSelf: "flex-start",
  },
  body: {
    flex: 1,
    justifyContent: "space-evenly",
    paddingHorizontal: spacing.xl,
  },
  cover: {
    width: "85%",
    alignSelf: "center",
    aspectRatio: 1,
    borderRadius: 6,
    backgroundColor: "#8A4B2A",
  },
  detailsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  details: {
    flex: 1,
    gap: spacing.xs,
  },
  title: {
    color: colors.textPrimary,
    fontSize: fonts.size.xl,
    fontWeight: fonts.weight.bold,
  },
  artist: {
    color: colors.textSecondary,
    fontSize: fonts.size.md,
  },
  bar: {
    height: 28,
    justifyContent: "center",
  },
  track: {
    height: 4,
    borderRadius: 2,
    backgroundColor: "#2A1A12",
    overflow: "hidden",
    pointerEvents: "none",
  },
  fill: {
    height: 4,
    backgroundColor: colors.primary,
  },
  thumb: {
    position: "absolute",
    width: THUMB,
    height: THUMB,
    borderRadius: THUMB / 2,
    backgroundColor: colors.textPrimary,
    pointerEvents: "none",
  },
  times: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  time: {
    color: colors.textSecondary,
    fontSize: fonts.size.xs,
  },
  controls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.lg,
  },
  repeatBadge: {
    position: "absolute",
    top: 7,
    left: 0,
    right: 0,
    textAlign: "center",
    color: colors.primary,
    fontSize: 9,
    fontWeight: "700",
  },
  volumeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  volumeBar: {
    flex: 1,
    height: 28,
    justifyContent: "center",
  },
  playButton: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 38,
    paddingBottom: 65,
  },
  emptyTitle: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 7,
  },
  emptyText: {
    color: colors.textSecondary,
    fontSize: 13,
    textAlign: "center",
    lineHeight: 19,
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "flex-end",
  },
  backdrop: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.6)",
  },
  sheet: {
    backgroundColor: "#2A1A12",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingTop: spacing.lg,
    paddingHorizontal: spacing.xl,
  },
  sheetTitle: {
    color: colors.textPrimary,
    fontSize: fonts.size.md,
    fontWeight: fonts.weight.bold,
    marginBottom: spacing.md,
  },
  sheetList: {
    maxHeight: 280,
  },
  sheetRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: spacing.md,
  },
  sheetName: {
    color: colors.textPrimary,
    fontSize: fonts.size.md,
  },
  sheetEmpty: {
    color: colors.textSecondary,
    fontSize: fonts.size.sm,
    lineHeight: 19,
  },
});
