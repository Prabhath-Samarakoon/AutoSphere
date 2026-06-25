import { Text, View } from 'react-native';
import { styles } from './StatusBadge.styles';

export default function StatusBadge({ status, label }) {
  let badgeStyle = styles.defaultBadge;
  let textStyle = styles.defaultText;

  if (status === 'success' || status === 'completed') {
    badgeStyle = styles.successBadge;
    textStyle = styles.successText;
  } else if (status === 'warning' || status === 'pending') {
    badgeStyle = styles.warningBadge;
    textStyle = styles.warningText;
  } else if (status === 'danger' || status === 'cancelled') {
    badgeStyle = styles.dangerBadge;
    textStyle = styles.dangerText;
  }

  return (
    <View style={[styles.badge, badgeStyle]}>
      <Text style={[styles.text, textStyle]}>{label || status}</Text>
    </View>
  );
}
