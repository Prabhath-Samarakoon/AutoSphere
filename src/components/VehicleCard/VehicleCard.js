import { Text, View, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './VehicleCard.styles';
import { Colors } from '../../theme';

const getIconTheme = (iconName) => {
  switch (iconName) {
    case 'bicycle': return { bg: '#E0F2FE', fg: '#0284C7' };
    case 'car-sport': return { bg: '#FEF3C7', fg: '#D97706' };
    case 'car': return { bg: '#F3E8FF', fg: '#9333EA' };
    case 'bus': return { bg: '#DCFCE7', fg: '#16A34A' };
    case 'cube': return { bg: '#F3F4F6', fg: '#4B5563' };
    default: return { bg: Colors.grayLight, fg: Colors.black };
  }
};

export default function VehicleCard({
  name,
  price,
  eta,
  rating,
  capacity,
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
        pressed && styles.cardPressed
      ]}
    >
      <View style={[styles.iconContainer, { backgroundColor: theme.bg }]}>
        <Ionicons name={icon} size={32} color={theme.fg} />
      </View>
      
      <View style={styles.detailsContainer}>
        <View style={styles.titleRow}>
          <Text style={styles.name}>{name}</Text>
          <View style={styles.ratingBadge}>
            <Ionicons name="star" size={10} color={Colors.warning} />
            <Text style={styles.ratingText}>{rating}</Text>
          </View>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoText}>{eta}</Text>
          <View style={styles.dot} />
          <Ionicons name="person" size={12} color={Colors.gray} />
          <Text style={[styles.infoText, { marginLeft: 2 }]}>{capacity}</Text>
        </View>
      </View>
      
      <View style={styles.priceContainer}>
        <Text style={styles.priceLabel}>Est. Total</Text>
        <Text style={styles.price}>{price}</Text>
      </View>
    </Pressable>
  );
}
