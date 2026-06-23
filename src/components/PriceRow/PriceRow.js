import React from 'react';
import { Text, View } from 'react-native';
import { styles } from './PriceRow.styles';

export default function PriceRow({ label, value, highlight = false }) {
  return (
    <View style={[styles.row, highlight && styles.highlightRow]}>
      <Text style={[styles.label, highlight && styles.highlightLabel]}>{label}</Text>
      <Text style={[styles.value, highlight && styles.highlightValue]}>{value}</Text>
    </View>
  );
}
