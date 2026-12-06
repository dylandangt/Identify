import { Ionicons } from "@expo/vector-icons";
import { router, Tabs } from "expo-router";
import { BottomTabBar } from "expo-router/tabs";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { usePlayer } from "../../context/PlayerContext";
import { colors, fonts, sizes, spacing } from "../../theme/theme";

export default function TabsLayout() {
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      tabBar={(props) => (
        <View style={styles.tabBarWrap}>
          <MiniPlayer />
          <BottomTabBar {...props} />
        </View>
      )}
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.textPrimary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarLabelStyle: {
          fontSize: fonts.size.xs,
          fontWeight: fonts.weight.medium,
        },
        tabBarStyle: {
          backgroundColor: colors.background,
          borderTopWidth: 0,
          paddingTop: spacing.sm,
          height: 49 + spacing.sm + insets.bottom,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <Ionicons
              name="home"
              size={sizes.tabIcon}
              color={color as string}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: "Search",
          tabBarIcon: ({ color }) => (
            <Ionicons
              name="search"
              size={sizes.tabIcon}
              color={color as string}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="library"
        options={{
          title: "Your Library",
          tabBarIcon: ({ color }) => (
            <Ionicons
              name="library-outline"
              size={sizes.tabIcon}
              color={color as string}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="liked"
        options={{
          title: "Liked",
          tabBarIcon: ({ color }) => (
            <Ionicons
              name="heart-outline"
              size={sizes.tabIcon}
              color={color as string}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="create"
        options={{
          title: "Create",
          tabBarIcon: ({ color }) => (
            <Ionicons
              name="add"
              size={sizes.tabIcon + 6}
              color={color as string}
            />
          ),
        }}
      />
    </Tabs>
  );
}

function MiniPlayer() {
  const { song, playing, position, duration, togglePlay, next } = usePlayer();

  if (!song) return null;

  const progress = duration > 0 ? Math.min(position / duration, 1) : 0;

  return (
    <Pressable
      style={styles.mini}
      onPress={() => router.push("../now-playing")}
    >
      <Image source={{ uri: song.image }} style={styles.miniCover} />

      <View style={styles.miniText}>
        <Text style={styles.miniTitle} numberOfLines={1}>
          {song.name}
        </Text>
        <Text style={styles.miniArtist} numberOfLines={1}>
          {song.artist_name}
        </Text>
      </View>

      <Pressable onPress={togglePlay}>
        <Ionicons
          name={playing ? "pause" : "play"}
          size={sizes.tabIcon}
          color={colors.textPrimary}
        />
      </Pressable>

      <Pressable onPress={next}>
        <Ionicons
          name="play-skip-forward"
          size={sizes.tabIcon}
          color={colors.textPrimary}
        />
      </Pressable>

      <View style={styles.miniTrack}>
        <View style={[styles.miniFill, { width: `${progress * 100}%` }]} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tabBarWrap: {
    backgroundColor: colors.background,
  },
  mini: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    marginHorizontal: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 8,
    backgroundColor: "#2A1A12",
    overflow: "hidden",
  },
  miniCover: {
    width: 40,
    height: 40,
    borderRadius: 4,
    backgroundColor: "#8A4B2A",
  },
  miniText: {
    flex: 1,
  },
  miniTitle: {
    color: colors.textPrimary,
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.bold,
  },
  miniArtist: {
    color: colors.textSecondary,
    fontSize: fonts.size.xs,
  },
  miniTrack: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 2,
    backgroundColor: colors.background,
  },
  miniFill: {
    height: 2,
    backgroundColor: colors.primary,
  },
});
