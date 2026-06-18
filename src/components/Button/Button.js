import { Pressable, Text } from 'react-native';

import { styles, variantStyles } from './Button.styles';

export default function Button({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
}) {
  const isDisabled = disabled || variant === 'disabled';
  const activeVariant = isDisabled ? 'disabled' : variant;
  const { button, text } = variantStyles[activeVariant] || variantStyles.primary;

  return (
    <Pressable
      style={[styles.button, button]}
      onPress={onPress}
      disabled={isDisabled}
    >
      <Text style={[styles.text, text]}>{title}</Text>
    </Pressable>
  );
}
