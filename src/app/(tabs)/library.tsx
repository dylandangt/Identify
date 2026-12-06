import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useMusic } from "../../context/MusicContext";
import { supabase } from "../../lib/supabase";
import { photoExists } from "../../photos";
import { colors, spacing } from "../../theme/theme";

export default function LibraryScreen() {
  const insets = useSafeAreaInsets();
  const { playlists, covers } = useMusic();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.heading}>Your Library</Text>

        <Pressable
          style={styles.signout}
          onPress={() => supabase.auth.signOut()}
        >
          <Ionicons
            name="log-out-outline"
            size={14}
            color={colors.textPrimary}
          />
          <Text style={styles.signoutText}>Sign Out</Text>
        </Pressable>
      </View>

      {playlists.length ? (
        <ScrollView
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        >
          {playlists.map((p) => (
            <Pressable
              key={p.id}
              style={styles.item}
              onPress={() =>
                router.push({
                  pathname: "/playlist/[id]",
                  params: { id: p.id },
                })
              }
            >
              {covers[p.id] && photoExists(covers[p.id]) ? (
                <Image source={{ uri: covers[p.id] }} style={styles.thumb} />
              ) : (
                <View style={[styles.thumb, styles.defaultThumb]}>
                  <Ionicons name="musical-note" size={24} color="#170E09" />
                </View>
              )}

              <View style={styles.copy}>
                <Text style={styles.name}>{p.name}</Text>
                <Text style={styles.meta}>
                  Playlist · {p.songIds.length} songs
                </Text>
              </View>
            </Pressable>
          ))}
        </ScrollView>
      ) : (
        <View style={styles.empty}>
          <View style={styles.emptyIcon}>
            <Ionicons
              name="library-outline"
              size={30}
              color={colors.textSecondary}
            />
          </View>

          <Text style={styles.emptyTitle}>No playlists yet</Text>

          <Text style={styles.emptyText}>
            Playlists you make on the Create tab will show up here.
          </Text>

          <Pressable
            style={styles.button}
            onPress={() => router.push("/(tabs)/create")}
          >
            <Text style={styles.buttonText}>Create a Playlist</Text>
          </Pressable>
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
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  heading: {
    color: colors.textPrimary,
    fontSize: 23,
    fontWeight: "700",
  },
  signout: {
    backgroundColor: "#2A1A12",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  signoutText: {
    color: colors.textPrimary,
    fontSize: 12,
  },
  list: {
    paddingTop: spacing.sm,
    paddingBottom: 30,
  },
  item: {
    paddingHorizontal: spacing.lg,
    paddingVertical: 6,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  copy: {
    gap: 4,
  },
  name: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: "600",
  },
  meta: {
    color: colors.textSecondary,
    fontSize: 12,
  },
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 38,
    paddingBottom: 70,
  },
  emptyIcon: {
    width: 56,
    height: 56,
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
    marginBottom: 6,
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
    paddingHorizontal: 23,
    paddingVertical: 13,
  },
  buttonText: {
    color: "#170E09",
    fontWeight: "700",
    fontSize: 14,
  },
  thumb: {
    width: 56,
    height: 56,
    borderRadius: 4,
  },
  defaultThumb: {
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
});
