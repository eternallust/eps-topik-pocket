import { useRouter } from 'expo-router';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text } from '../src/components/atoms';

export default function DetailScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text variant="headline-medium" style={styles.title}>
        Detail Screen
      </Text>
      <Text variant="body-medium" style={styles.content}>
        Ini adalah halaman detail. Di sini Anda bisa menampilkan informasi lebih lengkap tentang konten yang dipilih.
      </Text>
      
      <TouchableOpacity 
        style={styles.button}
        onPress={() => router.back()}
      >
        <Text variant="label-medium" style={styles.buttonText}>
          Kembali ke Home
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
    backgroundColor: '#fff',
  },
  title: {
    marginBottom: 20,
    color: '#000',
  },
  content: {
    color: '#666',
    marginBottom: 40,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 10,
  },
  buttonText: {
    color: '#fff',
  },
});

