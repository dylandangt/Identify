import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useMusic } from "../../context/MusicContext";
import { usePlayer } from "../../context/PlayerContext";
import { getSongsByIds, Song } from "../../lib/jamendo";
import { colors, spacing } from "../../theme/theme";

export default function LikedScreen() {
  const insets = useSafeAreaInsets();
  const { likedIds, loading, toggleLike } = useMusic();
  const { song: current, playSong } = usePlayer();

  const [songs, setSongs] = useState<Song[]>([]);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (loading) return;

    let cancelled = false;

    const load = async () => {
      try {
        const result = await getSongsByIds(likedIds);

        if (!cancelled) {
          setSongs(result);
          setError("");
        }
      } catch {
        if (!cancelled) {
          setError("Could not load your liked songs. Check your connection.");
        }
      } finally {
        if (!cancelled) {
          setFetching(false);
        }
      }
    };

    load();

    return () => {
      cancelled = true;
    };
  }, [likedIds, loading]);

  const visible = songs.filter((song) => likedIds.includes(song.id));
  const waiting = loading || fetching;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.heading}>Liked Songs</Text>
        <Text style={styles.songCount}>
          {visible.length} {visible.length === 1 ? "song" : "songs"}
        </Text>
      </View>

      {waiting ? (
        <View style={styles.empty}>
          <ActivityIndicator color={colors.primary} />
        </View>
      ) : error !== "" ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>{error}</Text>
        </View>
      ) : visible.length === 0 ? (
        <View style={styles.empty}>
          <View style={styles.emptyIcon}>
            <Ionicons
              name="heart-outline"
              size={28}
              color={colors.textSecondary}
            />
          </View>

          <Text style={styles.emptyTitle}>No liked songs yet</Text>

          <Text style={styles.emptyText}>
            Tap the heart on any song to save it here.
          </Text>

          <Pressable
            style={styles.button}
            onPress={() => router.push("/(tabs)/search")}
          >
            <Text style={styles.buttonText}>Find Songs</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={visible}
          keyExtractor={(song) => song.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <Pressable
              style={styles.row}
              onPress={() => playSong(item, visible)}
            >
              <Image source={{ uri: item.image }} style={styles.cover} />

              <View style={styles.rowText}>
                <Text
                  style={[
                    styles.rowTitle,
                    current?.id === item.id && { color: colors.primary },
                  ]}
                  numberOfLines={1}
                >
                  {item.name}
                </Text>
                <Text style={styles.rowArtist} numberOfLines={1}>
                  {item.artist_name}
                </Text>
              </View>

              <Pressable
                onPress={() => toggleLike(item.id)}
                hitSlop={spacing.md}
              >
                <Ionicons name="heart" size={24} color={colors.primary} />
              </Pressable>
            </Pressable>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  heading: {
    color: colors.textPrimary,
    fontSize: 23,
    fontWeight: "700",
  },
  songCount: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 5,
  },
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 38,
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
  list: {
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  cover: {
    width: 52,
    height: 52,
    borderRadius: 4,
    backgroundColor: "#8A4B2A",
  },
  rowText: {
    flex: 1,
  },
  rowTitle: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: "700",
  },
  rowArtist: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
});
