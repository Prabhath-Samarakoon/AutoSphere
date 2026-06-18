import { TextInput, View } from 'react-native';

import { Colors } from '../../theme';
import { styles } from './Input.styles';

export default function Input({
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  keyboardType = 'default',
  ...rest
}) {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        placeholderTextColor={Colors.gray}
        {...rest}
      />
    </View>
  );
}
