import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useMusic } from "../../context/MusicContext";
import { photoExists } from "../../photos";
import { colors, spacing } from "../../theme/theme";

export default function PlaylistScreen() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { playlists, covers } = useMusic();

  const playlist = playlists.find((p) => p.id === id);

  if (!playlist) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={20} color={colors.textPrimary} />
          <Text style={styles.backText}>Your Library</Text>
        </Pressable>

        <Text style={styles.emptyTitle}>Playlist not found</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={20} color={colors.textPrimary} />
        <Text style={styles.backText}>Your Library</Text>
      </Pressable>

      <View style={styles.playlistInfo}>
        {covers[playlist.id] && photoExists(covers[playlist.id]) ? (
          <Image source={{ uri: covers[playlist.id] }} style={styles.cover} />
        ) : (
          <View style={styles.cover}>
            <Ionicons name="musical-note" size={42} color="#170E09" />
          </View>
        )}

        <View style={styles.details}>
          <Text style={styles.type}>Playlist</Text>
          <Text style={styles.playlistName}>{playlist.name}</Text>
          <Text style={styles.songCount}>{playlist.songIds.length} songs</Text>
        </View>
      </View>

      <View style={styles.empty}>
        <View style={styles.emptyIcon}>
          <Ionicons
            name="musical-note"
            size={28}
            color={colors.textSecondary}
          />
        </View>

        <Text style={styles.emptyTitle}>No songs in this playlist</Text>

        <Text style={styles.emptyText}>
          While a song is playing, tap Add to Playlist to put it here.
        </Text>

        <Pressable
          style={styles.button}
          onPress={() => router.push("/(tabs)/search")}
        >
          <Text style={styles.buttonText}>Find Songs</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
    gap: 8,
  },
  backText: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  playlistInfo: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
    marginTop: spacing.sm,
    gap: spacing.md,
  },
  cover: {
    width: 84,
    height: 84,
    backgroundColor: colors.primary,
    borderRadius: 3,
    alignItems: "center",
    justifyContent: "center",
  },
  details: {
    flex: 1,
    gap: 3,
  },
  type: {
    color: colors.textSecondary,
    fontSize: 12,
  },
  playlistName: {
    color: colors.textPrimary,
    fontSize: 19,
    fontWeight: "700",
  },
  songCount: {
    color: colors.textSecondary,
    fontSize: 12,
  },
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 35,
    paddingBottom: 65,
  },
  emptyIcon: {
    width: 58,
    height: 58,
    borderRadius: 30,
    backgroundColor: "#2A1A12",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  emptyTitle: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 7,
    textAlign: "center",
  },
  emptyText: {
    color: colors.textSecondary,
    fontSize: 13,
    textAlign: "center",
    lineHeight: 19,
    marginBottom: 22,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 28,
    paddingHorizontal: 25,
    paddingVertical: 13,
  },
  buttonText: {
    color: "#170E09",
    fontWeight: "700",
    fontSize: 14,
  },
});
