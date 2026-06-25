import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Card from '../Card/Card';
import { styles } from './FleetStatCard.styles';
import { Colors } from '../../theme';

export default function FleetStatCard({
  label,
  value,
  iconName,
  trend,
  trendType = 'up', // 'up' | 'down' | 'neutral'
  trendLabel,
  style,
  dark = false,
  onPress,
}) {
  const getTrendColor = () => {
    if (trendType === 'up') return Colors.success;
    if (trendType === 'down') return Colors.danger;
    return Colors.gray;
  };

  const getTrendIcon = () => {
    if (trendType === 'up') return 'trending-up';
    if (trendType === 'down') return 'trending-down';
    return 'arrow-forward-outline';
  };

  const cardContent = (
    <Card style={[styles.container, dark ? styles.containerDark : null, onPress ? { flex: 1 } : style]}>
      <View style={styles.headerRow}>
        <Text style={[styles.label, dark ? styles.labelDark : null]}>{label}</Text>
        <View style={[styles.iconContainer, dark ? styles.iconContainerDark : null]}>
          <Ionicons
            name={iconName}
            size={20}
            color={dark ? Colors.primary : Colors.gray}
          />
        </View>
      </View>

      <Text style={[styles.value, dark ? styles.valueDark : null]}>{value}</Text>

      {trend && (
        <View style={styles.trendRow}>
          <Ionicons
            name={getTrendIcon()}
            size={16}
            color={getTrendColor()}
            style={styles.trendIcon}
          />
          <Text style={[styles.trendText, { color: getTrendColor() }]}>
            {trend}
          </Text>
          {trendLabel && (
            <Text style={[styles.trendLabel, dark ? styles.trendLabelDark : null]}>
              {' '}{trendLabel}
            </Text>
          )}
        </View>
      )}
    </Card>
  );

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          style,
          {
            transform: [
              { translateY: pressed ? -2 : 0 },
              { scale: pressed ? 0.98 : 1 }
            ],
            opacity: pressed ? 0.95 : 1
          }
        ]}
        android_ripple={{ color: 'rgba(0, 0, 0, 0.05)', borderless: false }}
      >
        {cardContent}
      </Pressable>
    );
  }

  return cardContent;
}

