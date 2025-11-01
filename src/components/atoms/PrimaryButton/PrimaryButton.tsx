import React from "react";
import {
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
  ViewStyle,
} from "react-native";
import { styles } from "./styles";

export interface PrimaryButtonProps extends TouchableOpacityProps {
  title: string;
  disabled?: boolean;
  colorScheme?: "light" | "dark";
  style?: ViewStyle;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  title,
  disabled = false,
  colorScheme = "light",
  style,
  leftIcon,
  rightIcon,
  ...props
}) => {
  const getButtonStyle = () => {
    if (disabled) {
      return colorScheme === "light"
        ? styles.buttonDisabledLight
        : styles.buttonDisabledDark;
    }
    return styles.buttonEnabled;
  };

  const getTextStyle = () => {
    if (disabled) {
      return colorScheme === "light"
        ? styles.textDisabledLight
        : styles.textDisabledDark;
    }
    return styles.textEnabled;
  };

  return (
    <TouchableOpacity
      style={[styles.button, getButtonStyle(), style]}
      disabled={disabled}
      activeOpacity={disabled ? 1 : 0.7}
      {...props}
    >
      <View style={styles.content}>
        {leftIcon && <View style={styles.leftIcon}>{leftIcon}</View>}
        <Text style={[styles.text, getTextStyle()]}>{title}</Text>
        {rightIcon && <View style={styles.rightIcon}>{rightIcon}</View>}
      </View>
    </TouchableOpacity>
  );
};

