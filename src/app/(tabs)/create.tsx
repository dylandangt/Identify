import { Ionicons } from "@expo/vector-icons";
import { CameraView, useCameraPermissions } from "expo-camera";
import { router } from "expo-router";
import { useRef, useState } from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useMusic } from "../../context/MusicContext";
import { keepPhoto } from "../../photos";
import { colors, spacing } from "../../theme/theme";

const CAMERA_OFF =
  "Identify can't use the camera. You can allow the camera for Identify in your phone's settings.";
const NO_CAMERA =
  "The camera isn't available on this device. You can still save without a photo.";

export default function CreateScreen() {
  const insets = useSafeAreaInsets();
  const { addPlaylist, setCover } = useMusic();

  const [, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);
  const [shooting, setShooting] = useState(false);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);

  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [cameraMessage, setCameraMessage] = useState("");

  const openCamera = async () => {
    setCameraMessage("");

    const answer = await requestPermission();
    if (!answer.granted) {
      setCameraMessage(CAMERA_OFF);
      return;
    }

    setShooting(true);
  };

  const take = async () => {
    if (!ready) return;

    setBusy(true);
    try {
      const photo = await cameraRef.current?.takePictureAsync({ quality: 0.7 });
      if (photo) {
        const uri = await keepPhoto(photo.uri);
        setPhotoUri(uri);
      }
    } finally {
      setBusy(false);
      setShooting(false);
      setReady(false);
    }
  };

  const closeCamera = () => {
    setShooting(false);
    setReady(false);
  };

  const savePlaylist = async () => {
    if (!name.trim()) {
      setError("Enter a name for your playlist.");
      return;
    }

    try {
      const id = await addPlaylist(name.trim());
      if (photoUri) {
        await setCover(id, photoUri);
      }
      setName("");
      setPhotoUri(null);
      setCameraMessage("");
      router.replace("/(tabs)/library");
    } catch (problem) {
      setError("Your playlist couldn't be saved. Please try again");
    }
  };

  if (shooting) {
    return (
      <View style={[styles.cameraScreen, { paddingTop: insets.top }]}>
        <CameraView
          ref={cameraRef}
          style={styles.camera}
          facing="back"
          onCameraReady={() => setReady(true)}
          onMountError={() => {
            closeCamera();
            setCameraMessage(NO_CAMERA);
          }}
        />

        <View style={styles.cameraRow}>
          <Pressable style={styles.ghostButton} onPress={closeCamera}>
            <Text style={styles.ghostText}>Cancel</Text>
          </Pressable>

          <Pressable
            style={[
              styles.saveButton,
              styles.grow,
              (!ready || busy) && styles.buttonOff,
            ]}
            disabled={!ready || busy}
            onPress={take}
          >
            <Text style={styles.saveButtonText}>
              {busy ? "Saving…" : "Take the photo"}
            </Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.content}>
        <Text style={styles.heading}>New Playlist</Text>

        <View style={styles.coverContainer}>
          {photoUri ? (
            <Image source={{ uri: photoUri }} style={styles.cover} />
          ) : (
            <View style={styles.cover}>
              <Ionicons name="musical-note" size={52} color="#170E09" />
            </View>
          )}
        </View>
        <Pressable style={styles.photoButton} onPress={openCamera}>
          <Ionicons
            name="camera-outline"
            size={18}
            color={colors.textPrimary}
          />
          <Text style={styles.photoButtonText}>
            {photoUri ? "Retake Photo" : "Take Cover Photo"}
          </Text>
        </Pressable>

        {cameraMessage ? (
          <View style={styles.note}>
            <Ionicons
              name="information-circle-outline"
              size={18}
              color={colors.textSecondary}
            />
            <Text style={styles.noteText}>{cameraMessage}</Text>
          </View>
        ) : null}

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
  cameraScreen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  camera: {
    flex: 1,
  },
  cameraRow: {
    flexDirection: "row",
    gap: spacing.md,
    padding: spacing.lg,
  },
  ghostButton: {
    borderWidth: 1.5,
    borderColor: "#6B4A38",
    borderRadius: 28,
    paddingHorizontal: 20,
    justifyContent: "center",
  },
  ghostText: {
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: "600",
  },
  grow: {
    flex: 1,
  },
  buttonOff: {
    opacity: 0.5,
  },
  photoButton: {
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    borderWidth: 1.5,
    borderColor: "#6B4A38",
    borderRadius: 28,
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginBottom: 18,
  },
  photoButtonText: {
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: "600",
  },
  note: {
    flexDirection: "row",
    gap: spacing.sm,
    backgroundColor: "#2A1A12",
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: 18,
  },
  noteText: {
    flex: 1,
    color: colors.textPrimary,
    fontSize: 13,
    lineHeight: 19,
  },
});
