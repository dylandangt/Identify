import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { usePlayer } from "../context/PlayerContext";
import { colors, fonts, spacing } from "../theme/theme";

const THUMB = 14;

const formatTime = (seconds: number) => {
  const total = Math.floor(seconds);
  const minutes = Math.floor(total / 60);
  const rest = total % 60;

  return minutes + ":" + String(rest).padStart(2, "0");
};

export default function NowPlayingScreen() {
  const insets = useSafeAreaInsets();
  const { song, playing, position, duration, togglePlay, next, previous, seekTo } =
    usePlayer();

  const [barWidth, setBarWidth] = useState(0);
  const [dragRatio, setDragRatio] = useState<number | null>(null);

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

        <View style={styles.details}>
          <Text style={styles.title} numberOfLines={2}>
            {song.name}
          </Text>
          <Text style={styles.artist} numberOfLines={1}>
            {song.artist_name}
          </Text>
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
        </View>
      </View>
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
    width: "100%",
    aspectRatio: 1,
    borderRadius: 6,
    backgroundColor: "#8A4B2A",
  },
  details: {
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
    gap: spacing.xl,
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
});
