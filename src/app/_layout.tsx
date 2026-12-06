import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { MusicProvider } from "../context/MusicContext";
import { PlayerProvider } from "../context/PlayerContext";

export default function RootLayout() {
  return (
    <MusicProvider>
      <PlayerProvider>
        <StatusBar style="dark" />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="playlist/[id]" />
          <Stack.Screen
            name="now-playing"
            options={{ presentation: "modal" }}
          />
        </Stack>
      </PlayerProvider>
    </MusicProvider>
  );
}
