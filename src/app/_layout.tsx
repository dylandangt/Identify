import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { MusicProvider } from "../context/MusicContext";
import { PlayerProvider } from "../context/PlayerContext";

export default function RootLayout() {
  /* TESTING PURPOSES 
  useEffect(() => {
    const signInForTesting = async () => {
      const { data } = await supabase.auth.getSession();
      if (data.session) return;

      const { error } = await supabase.auth.signInWithPassword({
        email: process.env.EXPO_PUBLIC_TEST_EMAIL ?? "",
        password: process.env.EXPO_PUBLIC_TEST_PASSWORD ?? "",
      });

      if (error) console.log("Test sign-in failed:", error.message);
    };

    signInForTesting();
  }, []);
   TESTING PURPOSES - REMOVE ON GITHUB
  */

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
