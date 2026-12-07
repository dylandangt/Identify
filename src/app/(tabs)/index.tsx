import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import SectionTitle from "../../components/SectionTitle";
import SongCover from "../../components/SongCover";
import { usePlayer } from "../../context/PlayerContext";
import {
  getRecommendedSongs,
  getSongsByArtist,
  getSongsByIds,
  Song,
} from "../../lib/jamendo";
import { colors, spacing } from "../../theme/theme";

export default function HomeScreen() {
  const [recommended, setRecommended] = useState<Song[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [moreLikeArtist, setMoreLikeArtist] = useState("");
  const [moreLike, setMoreLike] = useState<Song[]>([]);

  // The last song played saved on the phone
  const { lastSongId, playSong } = usePlayer();

  // "recco for today
  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError("");
      try {
        setRecommended(await getRecommendedSongs());
      } catch (problem) {
        setError("Could not load songs. Check your connection.");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  // "more like artist" load again whenever the last song played changes
  useEffect(() => {
    if (lastSongId === null) {
      setMoreLikeArtist("");
      setMoreLike([]);
      return;
    }

    const load = async () => {
      try {
        const found = await getSongsByIds([lastSongId]);
        if (found.length === 0) return;

        const artist = found[0].artist_name;
        setMoreLikeArtist(artist);
        setMoreLike(await getSongsByArtist(artist));
      } catch (problem) {
        // If this row fails, Home still shows "Recommended for today"
        setMoreLike([]);
      }
    };

    load();
  }, [lastSongId]);

  if (loading) {
    return (
      <View style={styles.centre}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (error.length > 0) {
    return (
      <View style={styles.centre}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }

  return (
    <SafeAreaView edges={["top"]} style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <SectionTitle title="Recommended for today" />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.row}
        >
          {recommended.map((song) => (
            <SongCover
              key={song.id}
              type="Song"
              title={song.name}
              artist={song.artist_name}
              cover={{ uri: song.image }}
              onPress={() => playSong(song, recommended)}
            />
          ))}
        </ScrollView>

        {/* Hidden until a song has been played */}
        {moreLike.length > 0 ? (
          <>
            <SectionTitle
              eyebrow="More like"
              title={moreLikeArtist}
              showAvatar
            />
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.row}
            >
              {moreLike.map((song) => (
                <SongCover
                  key={song.id}
                  type="Song"
                  title={song.name}
                  artist={song.artist_name}
                  cover={{ uri: song.image }}
                  onPress={() => playSong(song, moreLike)}
                />
              ))}
            </ScrollView>
          </>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingTop: spacing.xl,
    paddingBottom: spacing.xl,
    gap: spacing.xl,
  },
  row: {
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  centre: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.background,
  },
  error: {
    color: colors.textPrimary,
    fontSize: 16,
  },
});
