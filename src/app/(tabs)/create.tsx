import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useMusic } from "../../context/MusicContext";
import { colors, spacing } from "../../theme/theme";

export default function CreateScreen() {
  const insets = useSafeAreaInsets();
  const { addPlaylist } = useMusic();

  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const savePlaylist = async () => {
    if (!name.trim()) {
      setError("Enter a name for your playlist.");
      return;
    }

    try {
      await addPlaylist(name.trim());
      setName("");
      router.replace("/(tabs)/library");
    } catch (problem) {
      setError(
        "Your playlist couldn't be saved. Check your connection and tap Save again.",
      );
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.content}>
        <Text style={styles.heading}>New Playlist</Text>

        <View style={styles.coverContainer}>
          <View style={styles.cover}>
            <Ionicons name="musical-note" size={52} color="#170E09" />
          </View>
        </View>

        <Text style={styles.label}>Playlist name</Text>

        <TextInput
          style={[styles.input, error ? styles.inputError : null]}
          placeholder="Give it a name"
          placeholderTextColor={colors.textSecondary}
          value={name}
          onChangeText={(text) => {
            setName(text);
            if (error) setError("");
          }}
          maxLength={40}
        />

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <Pressable style={styles.saveButton} onPress={savePlaylist}>
          <Text style={styles.saveButtonText}>Save</Text>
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
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  heading: {
    color: colors.textPrimary,
    fontSize: 23,
    fontWeight: "700",
    marginBottom: 18,
  },
  coverContainer: {
    alignItems: "center",
    marginBottom: 28,
  },
  cover: {
    width: 112,
    height: 118,
    backgroundColor: colors.primary,
    borderRadius: 3,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    color: colors.textSecondary,
    fontSize: 12,
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#2A1A12",
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 13,
    color: colors.textPrimary,
    fontSize: 14,
    marginBottom: 15,
  },
  inputError: {
    borderWidth: 1,
    borderColor: "#E65C52",
  },
  errorText: {
    color: "#E65C52",
    fontSize: 12,
    marginTop: -8,
    marginBottom: 15,
  },
  saveButton: {
    backgroundColor: colors.primary,
    borderRadius: 28,
    paddingVertical: 14,
    alignItems: "center",
  },
  saveButtonText: {
    color: "#170E09",
    fontSize: 14,
    fontWeight: "700",
  },
});
