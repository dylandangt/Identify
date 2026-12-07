import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import MiniPlayer from "../../components/MiniPlayer";
import { useMusic } from "../../context/MusicContext";
import { usePlayer } from "../../context/PlayerContext";
import { getSongsByIds, Song } from "../../lib/jamendo";
import { photoExists } from "../../photos";
import { colors, spacing } from "../../theme/theme";

export default function PlaylistScreen() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const {
    playlists,
    renamePlaylist,
    deletePlaylist,
    removeSongFromPlaylist,
    covers,
  } = useMusic();

  const playlist = playlists.find((p) => p.id === id);
  const { song: current, playSong } = usePlayer();

  const [songs, setSongs] = useState<Song[]>([]);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");
  const [dialog, setDialog] = useState<"rename" | "delete" | null>(null);
  const [nameInput, setNameInput] = useState("");
  const [dialogError, setDialogError] = useState("");
  const [busy, setBusy] = useState(false);
  const [removeError, setRemoveError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const result = await getSongsByIds(playlist?.songIds ?? []);

        if (!cancelled) {
          setSongs(result);
          setError("");
        }
      } catch {
        if (!cancelled) {
          setError("Could not load this playlist. Check your connection.");
        }
      } finally {
        if (!cancelled) {
          setFetching(false);
        }
      }
    };

    load();

    return () => {
      cancelled = true;
    };
  }, [playlist?.songIds]);

  const openRename = () => {
    setNameInput(playlist?.name ?? "");
    setDialogError("");
    setDialog("rename");
  };

  const openDelete = () => {
    setDialogError("");
    setDialog("delete");
  };

  const closeDialog = () => {
    if (!busy) setDialog(null);
  };

  const confirmRename = async () => {
    if (!playlist) return;
    setBusy(true);
    try {
      await renamePlaylist(playlist.id, nameInput);
      setDialog(null);
    } catch (e) {
      setDialogError(e instanceof Error ? e.message : "Could not rename.");
    } finally {
      setBusy(false);
    }
  };

  const confirmDelete = async () => {
    if (!playlist) return;
    setBusy(true);
    try {
      await deletePlaylist(playlist.id);
      setDialog(null);
      router.back();
    } catch (e) {
      setDialogError(e instanceof Error ? e.message : "Could not delete.");
    } finally {
      setBusy(false);
    }
  };

  const removeSong = async (songId: string) => {
    if (!playlist) return;
    setRemoveError("");
    try {
      await removeSongFromPlaylist(playlist.id, songId);
    } catch {
      setRemoveError("Could not remove that song. Try again.");
    }
  };

  if (!playlist) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={20} color={colors.textPrimary} />
          <Text style={styles.backText}>Your Library</Text>
        </Pressable>

        <Text style={styles.emptyTitle}>Playlist not found</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={20} color={colors.textPrimary} />
        <Text style={styles.backText}>Your Library</Text>
      </Pressable>

      <View style={styles.playlistInfo}>
        {covers[playlist.id] && photoExists(covers[playlist.id]) ? (
          <Image source={{ uri: covers[playlist.id] }} style={styles.cover} />
        ) : (
          <View style={styles.cover}>
            <Ionicons name="musical-note" size={42} color="#170E09" />
          </View>
        )}

        <View style={styles.details}>
          <Text style={styles.type}>Playlist</Text>
          <Text style={styles.playlistName}>{playlist.name}</Text>
          <Text style={styles.songCount}>
            {playlist.songIds.length}{" "}
            {playlist.songIds.length === 1 ? "song" : "songs"}
          </Text>
        </View>
        <View style={styles.actions}>
          <Pressable
            style={styles.iconButton}
            onPress={openRename}
            accessibilityLabel="Rename playlist"
            hitSlop={8}
          >
            <Ionicons name="pencil" size={20} color={colors.textPrimary} />
          </Pressable>
          <Pressable
            style={styles.iconButton}
            onPress={openDelete}
            accessibilityLabel="Delete playlist"
            hitSlop={8}
          >
            <Ionicons name="trash-outline" size={20} color={colors.warning} />
          </Pressable>
        </View>
      </View>

      {fetching ? (
        <View style={styles.empty}>
          <ActivityIndicator color={colors.primary} />
        </View>
      ) : error !== "" ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>{error}</Text>
        </View>
      ) : songs.length === 0 ? (
        <View style={styles.empty}>
          <View style={styles.emptyIcon}>
            <Ionicons
              name="musical-note"
              size={28}
              color={colors.textSecondary}
            />
          </View>

          <Text style={styles.emptyTitle}>No songs in this playlist</Text>

          <Text style={styles.emptyText}>
            While a song is playing, tap Add to Playlist to put it here.
          </Text>

          <Pressable
            style={styles.button}
            onPress={() => router.push("/(tabs)/search")}
          >
            <Text style={styles.buttonText}>Find Songs</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={songs}
          keyExtractor={(song) => song.id}
          contentContainerStyle={[
            styles.list,
            { paddingBottom: insets.bottom + spacing.lg },
          ]}
          renderItem={({ item }) => (
            <Pressable style={styles.row} onPress={() => playSong(item, songs)}>
              <Image source={{ uri: item.image }} style={styles.songCover} />

              <View style={styles.rowText}>
                <Text
                  style={[
                    styles.rowTitle,
                    current?.id === item.id && { color: colors.primary },
                  ]}
                  numberOfLines={1}
                >
                  {item.name}
                </Text>
                <Text style={styles.rowArtist} numberOfLines={1}>
                  {item.artist_name}
                </Text>
              </View>
              <Pressable
                onPress={() => removeSong(item.id)}
                accessibilityLabel={`Remove ${item.name} from playlist`}
                hitSlop={10}
                style={styles.removeButton}
              >
                <Ionicons
                  name="remove-circle-outline"
                  size={22}
                  color={colors.textSecondary}
                />
              </Pressable>
            </Pressable>
          )}
        />
      )}
      <Modal
        visible={dialog !== null}
        transparent
        animationType="fade"
        onRequestClose={closeDialog}
      >
        <View style={styles.backdrop}>
          <View style={styles.dialog}>
            {dialog === "rename" ? (
              <>
                <Text style={styles.dialogTitle}>Rename playlist</Text>
                <TextInput
                  style={styles.input}
                  value={nameInput}
                  onChangeText={setNameInput}
                  placeholder="Playlist name"
                  placeholderTextColor={colors.textSecondary}
                  autoFocus
                  selectTextOnFocus
                  maxLength={60}
                  onSubmitEditing={confirmRename}
                />
              </>
            ) : (
              <>
                <Text style={styles.dialogTitle}>Delete playlist?</Text>
                <Text style={styles.dialogText}>
                  "{playlist.name}" will be permanently deleted. This can't be
                  undone.
                </Text>
              </>
            )}

            {dialogError !== "" && (
              <Text style={styles.dialogError}>{dialogError}</Text>
            )}

            <View style={styles.dialogButtons}>
              <Pressable
                style={styles.cancelButton}
                onPress={closeDialog}
                disabled={busy}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>

              <Pressable
                style={[
                  styles.confirmButton,
                  dialog === "delete" && { backgroundColor: colors.warning },
                  (busy ||
                    (dialog === "rename" && nameInput.trim() === "")) && {
                    opacity: 0.5,
                  },
                ]}
                onPress={dialog === "rename" ? confirmRename : confirmDelete}
                disabled={
                  busy || (dialog === "rename" && nameInput.trim() === "")
                }
              >
                <Text
                  style={[
                    styles.confirmText,
                    dialog === "delete" && { color: colors.textPrimary },
                  ]}
                >
                  {dialog === "rename" ? "Save" : "Delete"}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      {current && (
        <View style={{ paddingBottom: insets.bottom + spacing.sm }}>
          <MiniPlayer />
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
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
    gap: 8,
  },
  backText: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  playlistInfo: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
    marginTop: spacing.sm,
    gap: spacing.md,
  },
  cover: {
    width: 84,
    height: 84,
    backgroundColor: colors.primary,
    borderRadius: 3,
    alignItems: "center",
    justifyContent: "center",
  },
  details: {
    flex: 1,
    gap: 3,
  },
  type: {
    color: colors.textSecondary,
    fontSize: 12,
  },
  playlistName: {
    color: colors.textPrimary,
    fontSize: 19,
    fontWeight: "700",
  },
  songCount: {
    color: colors.textSecondary,
    fontSize: 12,
  },
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 35,
    paddingBottom: 65,
  },
  emptyIcon: {
    width: 58,
    height: 58,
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
    marginBottom: 7,
    textAlign: "center",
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
    paddingHorizontal: 25,
    paddingVertical: 13,
  },
  buttonText: {
    color: "#170E09",
    fontWeight: "700",
    fontSize: 14,
  },
  list: {
    paddingTop: spacing.lg,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  songCover: {
    width: 52,
    height: 52,
    borderRadius: 4,
    backgroundColor: "#8A4B2A",
  },
  rowText: {
    flex: 1,
  },
  rowTitle: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: "700",
  },
  rowArtist: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  iconButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#2A1A12",
    alignItems: "center",
    justifyContent: "center",
  },
  removeButton: {
    padding: 4,
  },
  removeError: {
    color: colors.warning,
    fontSize: 13,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
  },
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.65)",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.xl,
  },
  dialog: {
    width: "100%",
    maxWidth: 380,
    backgroundColor: "#2A1A12",
    borderRadius: 12,
    padding: spacing.lg,
    gap: spacing.md,
  },
  dialogTitle: {
    color: colors.textPrimary,
    fontSize: 17,
    fontWeight: "700",
  },
  dialogText: {
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 20,
  },
  dialogError: {
    color: colors.warning,
    fontSize: 13,
  },
  input: {
    backgroundColor: colors.background,
    color: colors.textPrimary,
    borderRadius: 8,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    fontSize: 15,
  },
  dialogButtons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  cancelButton: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 24,
  },
  cancelText: {
    color: colors.textSecondary,
    fontWeight: "700",
    fontSize: 14,
  },
  confirmButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 22,
    paddingVertical: 10,
    borderRadius: 24,
  },
  confirmText: {
    color: "#170E09",
    fontWeight: "700",
    fontSize: 14,
  },
});
