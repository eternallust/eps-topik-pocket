import { Text } from '@atoms';
import { useRouter } from 'expo-router';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text variant="headline-medium" style={styles.title}>
        🔥 EPS-TOPIK Pocket 🔥
      </Text>
      <Text variant="body-medium" style={styles.subtitle}>
        Selamat datang di EPS-TOPIK Pocket
      </Text>
      
      <TouchableOpacity 
        style={styles.button}
        onPress={() => router.push('/detail')}
      >
        <Text variant="label-medium" style={styles.buttonText}>
          Lihat Detail Halaman
        </Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.button, styles.secondaryButton]}
        onPress={() => router.push('/button-showcase' as any)}
      >
        <Text variant="label-medium" style={styles.secondaryButtonText}>
          Lihat Button
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f0f9ff',
  },
  title: {
    marginBottom: 10,
    color: '#000',
  },
  subtitle: {
    color: '#666',
    marginBottom: 40,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 10,
    marginBottom: 12,
  },
  buttonText: {
    color: '#fff',
  },
  secondaryButton: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#007AFF',
  },
  secondaryButtonText: {
    color: '#007AFF',
  },
});

