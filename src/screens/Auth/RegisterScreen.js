import { StyleSheet, Text, View } from 'react-native';

import Screen from '../../components/Screen/Screen';
import { Colors, Typography } from '../../theme';

export default function RegisterScreen() {
  return (
    <Screen>
      <View style={styles.container}>
        <Text style={styles.title}>Register Screen</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: Typography.fontSize.xxl,
    fontWeight: Typography.fontWeight.semiBold,
    color: Colors.secondary,
  },
});
