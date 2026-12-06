import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { usePlayer } from "../context/PlayerContext";
import { colors, fonts, sizes, spacing } from "../theme/theme";

export default function MiniPlayer() {
  const { song, playing, position, duration, togglePlay, next } = usePlayer();

  if (!song) return null;

  const progress = duration > 0 ? Math.min(position / duration, 1) : 0;

  return (
    <Pressable
      style={styles.mini}
      onPress={() => router.push("../now-playing")}
    >
      <Image source={{ uri: song.image }} style={styles.miniCover} />

      <View style={styles.miniText}>
        <Text style={styles.miniTitle} numberOfLines={1}>
          {song.name}
        </Text>
        <Text style={styles.miniArtist} numberOfLines={1}>
          {song.artist_name}
        </Text>
      </View>

      <Pressable onPress={togglePlay}>
        <Ionicons
          name={playing ? "pause" : "play"}
          size={sizes.tabIcon}
          color={colors.textPrimary}
        />
      </Pressable>

      <Pressable onPress={next}>
        <Ionicons
          name="play-skip-forward"
          size={sizes.tabIcon}
          color={colors.textPrimary}
        />
      </Pressable>

      <View style={styles.miniTrack}>
        <View style={[styles.miniFill, { width: `${progress * 100}%` }]} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  mini: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    marginHorizontal: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 8,
    backgroundColor: "#2A1A12",
    overflow: "hidden",
  },
  miniCover: {
    width: 40,
    height: 40,
    borderRadius: 4,
    backgroundColor: "#8A4B2A",
  },
  miniText: {
    flex: 1,
  },
  miniTitle: {
    color: colors.textPrimary,
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.bold,
  },
  miniArtist: {
    color: colors.textSecondary,
    fontSize: fonts.size.xs,
  },
  miniTrack: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 2,
    backgroundColor: colors.background,
  },
  miniFill: {
    height: 2,
    backgroundColor: colors.primary,
  },
});
