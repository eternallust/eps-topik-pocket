import { ScrollView, StyleSheet, View } from 'react-native';
import { Text } from '../src/components/atoms';

export default function TypographyShowcase() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text variant="title-large" style={styles.sectionTitle}>Headline</Text>
        <View style={styles.row}>
          <Text variant="headline-large" style={styles.label}>Large</Text>
          <Text variant="headline-large">The quick brown fox</Text>
        </View>
        <View style={styles.row}>
          <Text variant="headline-medium" style={styles.label}>Medium</Text>
          <Text variant="headline-medium">The quick brown fox</Text>
        </View>
        <View style={styles.row}>
          <Text variant="headline-small" style={styles.label}>Small</Text>
          <Text variant="headline-small">The quick brown fox</Text>
        </View>
        <View style={styles.row}>
          <Text variant="headline-extraSmall" style={styles.label}>Extra Small</Text>
          <Text variant="headline-extraSmall">The quick brown fox</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text variant="title-large" style={styles.sectionTitle}>Title</Text>
        <View style={styles.row}>
          <Text variant="title-large" style={styles.label}>Large</Text>
          <Text variant="title-large">The quick brown fox</Text>
        </View>
        <View style={styles.row}>
          <Text variant="title-medium" style={styles.label}>Medium</Text>
          <Text variant="title-medium">The quick brown fox</Text>
        </View>
        <View style={styles.row}>
          <Text variant="title-small" style={styles.label}>Small</Text>
          <Text variant="title-small">The quick brown fox</Text>
        </View>
        <View style={styles.row}>
          <Text variant="title-extraSmall" style={styles.label}>Extra Small</Text>
          <Text variant="title-extraSmall">The quick brown fox</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text variant="title-large" style={styles.sectionTitle}>Label</Text>
        <View style={styles.row}>
          <Text variant="label-large" style={styles.label}>Large</Text>
          <Text variant="label-large">The quick brown fox</Text>
        </View>
        <View style={styles.row}>
          <Text variant="label-medium" style={styles.label}>Medium</Text>
          <Text variant="label-medium">The quick brown fox</Text>
        </View>
        <View style={styles.row}>
          <Text variant="label-small" style={styles.label}>Small</Text>
          <Text variant="label-small">The quick brown fox</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text variant="title-large" style={styles.sectionTitle}>Body</Text>
        <View style={styles.row}>
          <Text variant="body-large" style={styles.label}>Large</Text>
          <Text variant="body-large">The quick brown fox jumps over the lazy dog</Text>
        </View>
        <View style={styles.row}>
          <Text variant="body-medium" style={styles.label}>Medium</Text>
          <Text variant="body-medium">The quick brown fox jumps over the lazy dog</Text>
        </View>
        <View style={styles.row}>
          <Text variant="body-small" style={styles.label}>Small</Text>
          <Text variant="body-small">The quick brown fox jumps over the lazy dog</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    marginBottom: 16,
    color: '#000',
  },
  row: {
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  label: {
    color: '#999',
    marginBottom: 4,
  },
});

