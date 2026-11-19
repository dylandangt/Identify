import { StyleSheet, Text, View } from "react-native";
import { colors, fonts, radius, sizes, spacing } from "../theme/theme";

type Props = {
  title: string;
  eyebrow?: string;
  showAvatar?: boolean;
};

export default function SectionTitle({
  title,
  eyebrow,
  showAvatar = false,
}: Props) {
  return (
    <View style={styles.row}>
      {showAvatar && <View style={styles.avatar} />}
      <View>
        {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
        <Text style={styles.title}>{title}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  avatar: {
    width: sizes.avatar,
    height: sizes.avatar,
    borderRadius: radius.circle,
    backgroundColor: "#5E3A24",
  },
  eyebrow: {
    color: colors.textSecondary,
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.regular,
  },
  title: {
    color: colors.textPrimary,
    fontSize: fonts.size.xl,
    fontWeight: fonts.weight.bold,
    letterSpacing: -0.5,
  },
});
