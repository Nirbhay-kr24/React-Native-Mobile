import { useState } from 'react';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CATEGORIES } from '@/data/categories';

export default function CategoryDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const [imageFailed, setImageFailed] = useState(false);

  const category = CATEGORIES.find((item) => item.id === id);

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {!category ? (
        <View style={styles.emptyState}>
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={styles.notFoundMessage}>
            We could not find a campus category for ID: {id ?? 'unknown'}.
          </Text>
          <Pressable
            style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Go back to Home"
          >
            <Text style={styles.backButtonText}>Back to Home</Text>
          </Pressable>
        </View>
      ) : (
        <View style={styles.content}>
          <View style={styles.heroCard}>
            {imageFailed ? (
              <View style={styles.imageFallback}>
                <Text style={styles.fallbackInitial}>{category.name.charAt(0)}</Text>
              </View>
            ) : (
              <Image
                source={{ uri: category.image }}
                style={styles.heroImage}
                resizeMode="cover"
                accessibilityLabel={category.name}
                onError={() => setImageFailed(true)}
              />
            )}
            <View style={styles.heroBody}>
              <Text style={styles.eyebrow}>CAMPUS AISLE</Text>
              <Text style={styles.categoryTitle}>{category.name}</Text>
            </View>
          </View>

          <View style={styles.placeholderCard}>
            <Text style={styles.placeholderTitle}>Products coming next</Text>
            <Text style={styles.placeholderDescription}>
              Campus inventory for {category.name} will be listed here in Assignment 4.
            </Text>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    flex: 1,
    padding: 16,
    gap: 16,
  },
  heroCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
  },
  heroImage: {
    width: '100%',
    height: 180,
    backgroundColor: '#E2E8F0',
  },
  imageFallback: {
    width: '100%',
    height: 180,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fallbackInitial: {
    fontSize: 48,
    fontWeight: '700',
    color: '#1E3A8A',
  },
  heroBody: {
    padding: 16,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1E3A8A',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  categoryTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0F172A',
  },
  placeholderCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  placeholderTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 6,
  },
  placeholderDescription: {
    fontSize: 14,
    lineHeight: 20,
    color: '#475569',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  notFoundTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 8,
  },
  notFoundMessage: {
    fontSize: 14,
    lineHeight: 20,
    color: '#475569',
    textAlign: 'center',
    marginBottom: 18,
  },
  backButton: {
    backgroundColor: '#1E3A8A',
    borderRadius: 12,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  backButtonPressed: {
    opacity: 0.85,
  },
  backButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
