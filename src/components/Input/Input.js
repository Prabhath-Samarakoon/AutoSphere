import React, { forwardRef } from 'react';
import { TextInput, View } from 'react-native';

import { styles } from './Input.styles';

const Input = forwardRef(({
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  keyboardType = 'default',
  style,
  containerStyle,
  ...rest
}, ref) => {
  return (
    <View style={[styles.container, containerStyle]}>
      <TextInput
        ref={ref}
        style={[styles.input, style]}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        placeholderTextColor="rgba(107,114,128,0.8)"
        cursorColor="#F97316"
        {...rest}
      />
    </View>
  );
});

Input.displayName = 'Input';

export default Input;
