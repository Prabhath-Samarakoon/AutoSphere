import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './ActionButton.styles';

export default function ActionButton({ icon, label, color, onPress }) {
  const bgColor = `${color}1A`; // 10% opacity background

  return (
    <Pressable 
      onPress={onPress} 
      style={({ pressed }) => [
        styles.container,
        pressed && styles.pressed
      ]}
    >
      <View style={[styles.iconContainer, { backgroundColor: bgColor }]}>
        <Ionicons name={icon} size={26} color={color} />
      </View>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}
