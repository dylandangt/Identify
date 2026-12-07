import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import FormField from "../components/FormField";
import { supabase } from "../lib/supabase";
import { colors, spacing } from "../theme/theme";

const ERROR = "#E65C52";

export default function SignUpScreen() {
  const insets = useSafeAreaInsets();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const [emailError, setEmailError] = useState("");
  const [emailExists, setEmailExists] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [confirmError, setConfirmError] = useState("");
  const [formError, setFormError] = useState("");
  const [info, setInfo] = useState("");
  const [busy, setBusy] = useState(false);

  const clearMessages = () => {
    setEmailError("");
    setEmailExists(false);
    setPasswordError("");
    setConfirmError("");
    setFormError("");
    setInfo("");
  };

  const edit = (setter: (text: string) => void) => (text: string) => {
    setter(text);
    clearMessages();
  };

  const showEmailExists = () => {
    setEmailExists(true);
    setEmailError("An account with this email already exists.");
  };

  const signUp = async () => {
    clearMessages();

    let ok = true;
    if (!email.trim().includes("@")) {
      setEmailError("Enter a valid email.");
      ok = false;
    }
    if (password.length < 6) {
      setPasswordError("Your password needs at least 6 characters.");
      ok = false;
    }
    if (confirm !== password) {
      setConfirmError("The passwords don't match.");
      ok = false;
    }
    if (!ok) return;

    setBusy(true);

    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
    });

    if (error) {
      console.log("Sign up failed:", error.message);
      if (error.message.toLowerCase().includes("already")) {
        showEmailExists();
      } else {
        setFormError("We couldn't create your account. Please try again.");
      }
    } else if (data.user?.identities?.length === 0) {
      showEmailExists();
    } else if (!data.session) {
      setInfo("Check your email to confirm your account, then sign in.");
    }

    setBusy(false);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 12 }]}
      keyboardShouldPersistTaps="handled"
    >
      <Pressable style={styles.back} onPress={() => router.back()}>
        <Ionicons name="chevron-back" size={14} color={colors.textSecondary} />
        <Text style={styles.backText}>Sign In</Text>
      </Pressable>

      <Text style={styles.heading}>
        Create your account <Text style={styles.dot}>•</Text>
      </Text>
      <Text style={styles.subtitle}>
        Your playlists and likes are saved to it.
      </Text>

      <FormField
        label="Email"
        kind="email"
        value={email}
        onChangeText={edit(setEmail)}
        placeholder="name@example.com"
        invalid={!!emailError}
      />
      {emailError ? (
        <View style={styles.messageBlock}>
          <Text style={styles.errorText}>{emailError}</Text>
          {emailExists ? (
            <Text style={styles.errorLink} onPress={() => router.back()}>
              Try signing in instead.
            </Text>
          ) : null}
        </View>
      ) : null}

      <FormField
        label="Password"
        kind="password"
        value={password}
        onChangeText={edit(setPassword)}
        placeholder="Your password"
        invalid={!!passwordError}
      />
      {passwordError ? (
        <Text style={[styles.errorText, styles.messageBlock]}>
          {passwordError}
        </Text>
      ) : (
        <Text style={[styles.hint, styles.messageBlock]}>
          At least 6 characters.
        </Text>
      )}

      <FormField
        label="Confirm password"
        kind="password"
        value={confirm}
        onChangeText={edit(setConfirm)}
        placeholder="Type it again"
        invalid={!!confirmError}
      />
      {confirmError ? (
        <Text style={[styles.errorText, styles.messageBlock]}>
          {confirmError}
        </Text>
      ) : null}

      {formError ? (
        <Text style={[styles.errorText, styles.messageBlock]}>{formError}</Text>
      ) : null}
      {info ? (
        <Text style={[styles.infoText, styles.messageBlock]}>{info}</Text>
      ) : null}

      <Pressable
        style={[styles.button, busy && styles.buttonOff]}
        disabled={busy}
        onPress={signUp}
      >
        <Text style={styles.buttonText}>
          {busy ? "Creating…" : "Create Account"}
        </Text>
        {busy ? null : (
          <Ionicons name="arrow-forward" size={16} color="#170E09" />
        )}
      </Pressable>

      <Text style={styles.bottomText}>
        Already have an account?{" "}
        <Text style={styles.bottomLink} onPress={() => router.back()}>
          Sign in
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
  back: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginBottom: 28,
  },
  backText: {
    color: colors.textSecondary,
    fontSize: 12,
  },
  heading: {
    color: colors.textPrimary,
    fontSize: 23,
    fontWeight: "700",
    marginBottom: 6,
  },
  dot: {
    color: colors.primary,
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 12,
    marginBottom: 26,
  },
  messageBlock: {
    marginTop: 4,
    marginBottom: 10,
    marginLeft: 4,
  },
  hint: {
    color: colors.textSecondary,
    fontSize: 12,
  },
  errorText: {
    color: ERROR,
    fontSize: 12,
    lineHeight: 17,
  },
  errorLink: {
    color: ERROR,
    fontSize: 12,
    fontWeight: "700",
    textDecorationLine: "underline",
  },
  infoText: {
    color: colors.textPrimary,
    fontSize: 13,
    lineHeight: 19,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: colors.primary,
    borderRadius: 28,
    paddingVertical: 15,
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
