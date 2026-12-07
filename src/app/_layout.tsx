import { Session } from "@supabase/supabase-js";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { MusicProvider } from "../context/MusicContext";
<<<<<<< Updated upstream

export default function RootLayout() {
  return (
    <MusicProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="playlist/[id]" />
      </Stack>
=======
import { PlayerProvider } from "../context/PlayerContext";
import { supabase } from "../lib/supabase";

export default function RootLayout() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   const signInForTesting = async () => {
  //     const { data } = await supabase.auth.getSession();
  //     if (data.session) return;

  //     const { error } = await supabase.auth.signInWithPassword({
  //       email: process.env.EXPO_PUBLIC_TEST_EMAIL ?? "",
  //       password: process.env.EXPO_PUBLIC_TEST_PASSWORD ?? "",
  //     });

  //     if (error) console.log("Test sign-in failed:", error.message);
  //   };

  //   signInForTesting();
  // }, []);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });

    const { data } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
    });

    return () => {
      data.subscription.unsubscribe();
    };
  }, []);

  if (loading) return null;

  return (
    <MusicProvider>
      <PlayerProvider>
        <StatusBar style="light" />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Protected guard={!!session}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="playlist/[id]" />
            <Stack.Screen
              name="now-playing"
              options={{ presentation: "modal" }}
            />
          </Stack.Protected>

          <Stack.Protected guard={!session}>
            <Stack.Screen name="sign-in" />
            <Stack.Screen name="sign-up" />
          </Stack.Protected>
        </Stack>
      </PlayerProvider>
>>>>>>> Stashed changes
    </MusicProvider>
  );
}
