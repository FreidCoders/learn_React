import { StyleSheet, Text } from 'react-native';

export function Human() {
  return <Text style={styles.red}>Je suis un humain</Text>;
}

const styles = StyleSheet.create({
  red: {
    color: 'red',
  },
});
