import { Directory, File, Paths } from "expo-file-system";

const FOLDER = new Directory(Paths.document, "photos");

export const keepPhoto = async (temporaryUri: string): Promise<string> => {
  if (!FOLDER.exists) {
    FOLDER.create();
  }

  const source = new File(temporaryUri);
  const destination = new File(FOLDER, `${Date.now()}.jpg`);
  await source.copy(destination);

  return destination.uri;
};

export const photoExists = (uri: string) => new File(uri).exists;
