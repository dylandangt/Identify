import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import FormField from "../components/FormField";
import { supabase } from "../lib/supabase";
import { colors, spacing } from "../theme/theme";

export default function SignInScreen() {
  const insets = useSafeAreaInsets();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const signIn = async () => {
    if (!email.trim() || !password) {
      setError("Enter your email and password.");
      return;
    }

    setBusy(true);
    setError("");

    const { error: problem } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (problem) {
      console.log("Sign in failed:", problem.message);
      setError("That email or password isn't right. Please try again.");
    }

    setBusy(false);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 50 }]}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.brand}>
        <View style={styles.logo}>
          <Ionicons name="musical-note" size={32} color="#170E09" />
        </View>
        <Text style={styles.title}>Identify</Text>
        <Text style={styles.tagline}>Your music, one tap away.</Text>
      </View>

      <FormField
        label="Email"
        kind="email"
        value={email}
        onChangeText={(text) => {
          setEmail(text);
          if (error) setError("");
        }}
        placeholder="name@example.com"
      />

      <FormField
        label="Password"
        kind="password"
        value={password}
        onChangeText={(text) => {
          setPassword(text);
          if (error) setError("");
        }}
        placeholder="Your password"
      />

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      <Pressable
        style={[styles.button, busy && styles.buttonOff]}
        disabled={busy}
        onPress={signIn}
      >
        <Text style={styles.buttonText}>
          {busy ? "Signing in…" : "Sign In"}
        </Text>
      </Pressable>

      <Text style={styles.bottomText}>
        No account?{" "}
        <Text style={styles.bottomLink} onPress={() => router.push("/sign-up")}>
          Sign up
        </Text>
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: 40,
  },
  brand: {
    alignItems: "center",
    marginBottom: 56,
  },
  logo: {
    width: 64,
    height: 64,
    borderRadius: 3,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  title: {
    color: colors.textPrimary,
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 4,
  },
  tagline: {
    color: colors.textSecondary,
    fontSize: 12,
  },
  errorText: {
    color: "#E65C52",
    fontSize: 12,
    marginTop: 6,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 28,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 16,
  },
  buttonOff: {
    opacity: 0.5,
  },
  buttonText: {
    color: "#170E09",
    fontSize: 14,
    fontWeight: "700",
  },
  bottomText: {
    color: colors.textSecondary,
    fontSize: 12,
    textAlign: "center",
    marginTop: 22,
  },
  bottomLink: {
    color: colors.primary,
    fontWeight: "700",
  },
});
