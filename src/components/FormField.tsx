import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { colors } from "../theme/theme";

const ERROR = "#E65C52";

type Props = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  kind?: "email" | "password";
  invalid?: boolean;
};

export default function FormField({
  label,
  value,
  onChangeText,
  placeholder,
  kind,
  invalid,
}: Props) {
  const [hidden, setHidden] = useState(kind === "password");

  const renderIcon = () => {
    if (kind === "password") {
      return (
        <Pressable onPress={() => setHidden(!hidden)} hitSlop={10}>
          <Ionicons
            name={hidden ? "eye-off-outline" : "eye-outline"}
            size={18}
            color={colors.textSecondary}
          />
        </Pressable>
      );
    }

    if (invalid) {
      return <Ionicons name="alert-circle" size={18} color={ERROR} />;
    }

    if (kind === "email") {
      return <Ionicons name="at" size={18} color={colors.textSecondary} />;
    }

    return null;
  };

  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>

      <View style={[styles.field, invalid && styles.fieldInvalid]}>
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.textSecondary}
          secureTextEntry={hidden}
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType={kind === "email" ? "email-address" : "default"}
        />
        {renderIcon()}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginBottom: 6,
  },
  label: {
    color: colors.textSecondary,
    fontSize: 12,
    marginBottom: 8,
  },
  field: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2A1A12",
    borderRadius: 25,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "transparent",
  },
  fieldInvalid: {
    borderColor: ERROR,
  },
  input: {
    flex: 1,
    color: colors.textPrimary,
    fontSize: 14,
    paddingVertical: 14,
  },
});
