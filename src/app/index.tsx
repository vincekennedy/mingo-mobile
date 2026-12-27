import { StyleSheet, View } from 'react-native';

import { WelcomeCard } from '@/components/welcome-card';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <WelcomeCard />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
});
