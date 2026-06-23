import React from 'react';
import { Text, View, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../theme';
import { styles } from './LocationCard.styles';

const getIconTheme = (iconName) => {
  switch (iconName) {
    case 'home':
      return { bg: 'rgba(239, 68, 68, 0.1)', fg: '#EF4444' };
    case 'business':
      return { bg: 'rgba(59, 130, 246, 0.1)', fg: '#3B82F6' };
    case 'school':
      return { bg: 'rgba(34, 197, 94, 0.1)', fg: '#22C55E' };
    default:
      return { bg: 'rgba(249, 115, 22, 0.1)', fg: Colors.primary };
  }
};

export default function LocationCard({
  title,
  address,
  icon,
  selected,
  onPress,
}) {
  const theme = getIconTheme(icon);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        selected && styles.cardSelected,
        pressed && styles.cardPressed,
      ]}
    >
      <View style={[styles.iconContainer, { backgroundColor: theme.bg }]}>
        <Ionicons name={icon} size={22} color={theme.fg} />
      </View>
      
      <View style={styles.detailsContainer}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.address}>{address}</Text>
      </View>

      <View style={styles.chevronContainer}>
        <Ionicons name="chevron-forward" size={16} color={Colors.gray} />
      </View>
    </Pressable>
  );
}
