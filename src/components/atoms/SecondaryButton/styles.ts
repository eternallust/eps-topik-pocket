import { colors } from "@themes";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  button: {
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
  },
  buttonEnabledLight: {
    backgroundColor: colors.light.background,
    borderColor: colors.light.primary,
  },
  buttonEnabledDark: {
    backgroundColor: colors.dark.background,
    borderColor: colors.dark.primary,
  },
  buttonDisabledLight: {
    backgroundColor: colors.light.background,
    borderColor: colors.light.body.secondary,
  },
  buttonDisabledDark: {
    backgroundColor: colors.dark.background,
    borderColor: colors.dark.body.secondary,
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
  textEnabledLight: {
    color: colors.light.primary,
  },
  textEnabledDark: {
    color: colors.dark.primary,
  },
  textDisabledLight: {
    color: colors.light.body.secondary,
  },
  textDisabledDark: {
    color: colors.dark.body.secondary,
  },
});

