import { StyleSheet, Text, View } from 'react-native';

/** Placeholder home content until milestone 2 adds join, board and host screens. */
export function WelcomeCard() {
  return (
    <View style={styles.card} testID="welcome-card">
      <Text style={styles.title}>Mingo</Text>
      <Text style={styles.subtitle}>Custom bingo for iOS and Android.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    gap: 8,
  },
  title: {
    fontSize: 40,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
  },
});
