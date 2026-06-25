import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './DriverProfileCard.styles';
import { Colors } from '../../theme';

export default function DriverProfileCard({ name, rating, greeting = 'Good Evening' }) {
  return (
    <View style={styles.container}>
      <View style={styles.infoContainer}>
        <Text style={styles.greeting}>{greeting}</Text>
        <Text style={styles.name}>{name}</Text>
        <View style={styles.ratingContainer}>
          <Ionicons name="star" size={16} color={Colors.warning} />
          <Ionicons name="star" size={16} color={Colors.warning} />
          <Ionicons name="star" size={16} color={Colors.warning} />
          <Ionicons name="star" size={16} color={Colors.warning} />
          <Ionicons name="star-half" size={16} color={Colors.warning} />
          <Text style={styles.ratingText}>{rating}</Text>
        </View>
      </View>
    </View>
  );
}
