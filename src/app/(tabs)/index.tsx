import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import SectionTitle from "../../components/SectionTitle";
import SongCover from "../../components/SongCover";
import { ALBUMS, SONGS } from "../../data/music";
import useStoredState from "../../hooks/useStoredState";
import { colors, spacing } from "../../theme/theme";

export default function HomeScreen() {
  // last song played on phone
  const { value: lastSongId } = useStoredState<string | null>(
    "lastSongId",
    null,
  );

  const lastSong = SONGS.find((song) => song.id === lastSongId);

  // albums  and singles by the same artist as the last song played
  const moreLike = ALBUMS.filter((album) => album.artist === lastSong?.artist);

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
          {ALBUMS.map((album) => (
            <SongCover
              key={album.id}
              type={album.type}
              title={album.title}
              artist={album.artist}
              cover={album.cover}
            />
          ))}
        </ScrollView>

        {lastSong ? (
          <>
            <SectionTitle
              eyebrow="More like"
              title={lastSong.artist}
              showAvatar
            />
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.row}
            >
              {moreLike.map((album) => (
                <SongCover
                  key={album.id}
                  type={album.type}
                  title={album.title}
                  artist={album.artist}
                  cover={album.cover}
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
});
