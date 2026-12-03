import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, spacing } from "../../theme/theme";

export default function LikedScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.heading}>Liked Songs</Text>
        <Text style={styles.songCount}>0 songs</Text>
      </View>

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
});
