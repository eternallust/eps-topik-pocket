import { colors } from "@themes";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  button: {
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonEnabled: {
    backgroundColor: colors.light.primary,
  },
  buttonDisabledLight: {
    backgroundColor: colors.light.body.secondary,
  },
  buttonDisabledDark: {
    backgroundColor: colors.dark.body.secondary,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  leftIcon: {
    marginRight: 8,
  },
  rightIcon: {
    marginLeft: 8,
  },
  text: {
    fontSize: 16,
    fontWeight: "600",
  },
  textEnabled: {
    color: colors.light.body.onPrimary,
  },
  textDisabledLight: {
    color: colors.light.body.onPrimary,
  },
  textDisabledDark: {
    color: colors.dark.body.secondary,
  },
});

