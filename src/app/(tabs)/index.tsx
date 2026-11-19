import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import SectionTitle from "../../components/SectionTitle";
import SongCover from "../../components/SongCover";
import { colors, spacing } from "../../theme/theme";

export default function HomeScreen() {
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
          <SongCover type="Single" title="hotel room" artist="trndytrndy" />
          <SongCover
            type="Album"
            title="Regardless"
            artist="Portraits Of Tracy"
          />
          <SongCover
            type="Album"
            title="mini mix vol. 3"
            artist="Magdalena Bay"
          />
        </ScrollView>

        <SectionTitle
          eyebrow="More like"
          title="Portraits Of Tracy"
          showAvatar
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.row}
        >
          <SongCover
            type="Playlist"
            title="Portraits Of Tracy"
            artist="Placeholder Text"
          />
          <SongCover
            type="Single"
            title="eat the pavement"
            artist="Placeholder Text"
          />
          <SongCover
            type="Album"
            title="Placeholder Text"
            artist="Placeholder Text"
          />
        </ScrollView>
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
