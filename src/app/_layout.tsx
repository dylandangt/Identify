import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { MusicProvider } from "../context/MusicContext";

export default function RootLayout() {
  return (
    <MusicProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="playlist/[id]" />
      </Stack>
    </MusicProvider>
  );
}
