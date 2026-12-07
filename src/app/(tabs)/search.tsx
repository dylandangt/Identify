import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { usePlayer } from "../../context/PlayerContext";
import { searchSongs, Song } from "../../lib/jamendo";
import { colors, spacing } from "../../theme/theme";

export default function SearchScreen() {
  const insets = useSafeAreaInsets();
  const { playSong } = usePlayer();

  const [query, setQuery] = useState("");
  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");

  const search = async () => {
    const text = query.trim();

    if (!text) {
      setSongs([]);
      setSearched(false);
      setError("");
      return;
    }

    setLoading(true);
    setSearched(true);
    setError("");

    try {
      const results = await searchSongs(text);
      setSongs(results);
    } catch (problem) {
      setSongs([]);
      setError("Could not search for songs. Check your connection.");
    } finally {
      setLoading(false);
    }
  };

  const clearSearch = () => {
    setQuery("");
    setSongs([]);
    setSearched(false);
    setError("");
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Text style={styles.heading}>Search</Text>

      <View style={styles.searchBox}>
        <Ionicons name="search" size={20} color={colors.textSecondary} />

        <TextInput
          style={styles.input}
          placeholder="Search songs..."
          placeholderTextColor={colors.textSecondary}
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={search}
          returnKeyType="search"
          autoCapitalize="none"
        />

        {query.length > 0 && (
          <Pressable onPress={clearSearch}>
            <Ionicons name="close" size={21} color={colors.textSecondary} />
          </Pressable>
        )}
      </View>

      {loading ? (
        <View style={styles.empty}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : error ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>{error}</Text>
        </View>
      ) : searched && songs.length === 0 ? (
        <View style={styles.empty}>
          <View style={styles.emptyIcon}>
            <Ionicons name="search" size={27} color={colors.textSecondary} />
          </View>

          <Text style={styles.emptyTitle}>
            No songs called "{query.trim()}"
          </Text>

          <Text style={styles.emptyText}>
            Check the spelling or try a different song name.
          </Text>
        </View>
      ) : searched ? (
        <FlatList
          data={songs}
          keyExtractor={(item) => item.id}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <Pressable
              style={styles.song}
              onPress={() => playSong(item, songs)}
            >
              <Image source={{ uri: item.image }} style={styles.cover} />

              <View style={styles.songInfo}>
                <Text style={styles.songName} numberOfLines={1}>
                  {item.name}
                </Text>

                <Text style={styles.artist} numberOfLines={1}>
                  {item.artist_name}
                </Text>
              </View>

              <Ionicons name="play-circle" size={29} color={colors.primary} />
            </Pressable>
          )}
        />
      ) : null}

      {!searched && !loading && (
        <View style={styles.startMessage}>
          <Ionicons
            name="musical-notes-outline"
            size={30}
            color={colors.textSecondary}
          />
          <Text style={styles.emptyText}>Search for your favourite songs.</Text>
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
  heading: {
    color: colors.textPrimary,
    fontSize: 23,
    fontWeight: "700",
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    marginBottom: spacing.md,
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2A1A12",
    borderRadius: 25,
    paddingHorizontal: spacing.md,
    marginHorizontal: spacing.lg,
    height: 45,
    gap: spacing.sm,
  },
  input: {
    flex: 1,
    color: colors.textPrimary,
    fontSize: 14,
  },
  list: {
    paddingTop: spacing.lg,
    paddingBottom: 30,
  },
  song: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    gap: spacing.md,
  },
  cover: {
    width: 52,
    height: 52,
    borderRadius: 4,
    backgroundColor: "#8A4B2A",
  },
  songInfo: {
    flex: 1,
    gap: 4,
  },
  songName: {
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: "600",
  },
  artist: {
    color: colors.textSecondary,
    fontSize: 12,
  },
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 35,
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
    textAlign: "center",
    marginBottom: 7,
  },
  emptyText: {
    color: colors.textSecondary,
    fontSize: 13,
    textAlign: "center",
    lineHeight: 19,
    marginTop: 6,
  },
  startMessage: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.md,
    paddingBottom: 70,
  },
});
