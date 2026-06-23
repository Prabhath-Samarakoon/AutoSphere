import { Pressable, Text, View } from 'react-native';

import { styles, variantStyles } from './Button.styles';

export default function Button({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  rightIcon,
  style,
  ...rest
}) {
  const isDisabled = disabled || variant === 'disabled';
  const activeVariant = isDisabled ? 'disabled' : variant;
  const { button, text } = variantStyles[activeVariant] || variantStyles.primary;

  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        button,
        style,
        pressed && !isDisabled && styles.pressed,
      ]}
      onPress={onPress}
      disabled={isDisabled}
      {...rest}
    >
      <View style={styles.contentRow}>
        <Text style={[styles.text, text]}>{title}</Text>
        {rightIcon && <View style={styles.iconContainer}>{rightIcon}</View>}
      </View>
    </Pressable>
  );
}
