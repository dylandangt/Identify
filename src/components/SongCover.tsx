import { Image, StyleSheet, Text, View } from "react-native";
import { colors, fonts, radius, sizes, spacing } from "../theme/theme";

type Props = {
  type: string; // "Single", "Album", "Playlist"
  title: string;
  artist: string;
  cover?: number;
};

export default function SongCover({ type, title, artist, cover }: Props) {
  return (
    <View style={styles.container}>
      {cover ? (
        <Image source={cover} style={styles.art} />
      ) : (
        <View style={styles.art} />
      )}
      <Text style={styles.type} numberOfLines={1}>
        {type}
      </Text>
      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>
      <Text style={styles.artist} numberOfLines={1}>
        {artist}
      </Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    width: sizes.cover,
  },
  art: {
    width: sizes.cover,
    height: sizes.cover,
    borderRadius: radius.sm,
    marginBottom: spacing.md,
    backgroundColor: "#8A4B2A",
  },
  type: {
    color: colors.textSecondary,
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.regular,
    marginBottom: 2,
  },
  title: {
    color: colors.textPrimary,
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.bold,
    marginBottom: 2,
  },
  artist: {
    color: colors.textSecondary,
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.regular,
  },
});
