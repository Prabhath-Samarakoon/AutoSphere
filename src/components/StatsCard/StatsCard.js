import { Text } from 'react-native';
import Card from '../Card/Card';
import { styles } from './StatsCard.styles';

export default function StatsCard({ label, value, style }) {
  return (
    <Card style={[styles.container, style]}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </Card>
  );
}
