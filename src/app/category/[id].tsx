import { useState } from 'react';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ProductCard } from '@/components/ProductCard';
import { CATEGORIES } from '@/data/categories';
import { PRODUCTS, type Product } from '@/data/products';

export default function CategoryDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const [imageFailed, setImageFailed] = useState(false);

  const category = CATEGORIES.find((item) => item.id === id);
  const categoryProducts = PRODUCTS.filter((product) => product.categoryId === id);

  function handleAddProduct(product: Product) {
    Alert.alert(
      'Cart Coming Soon',
      `${product.name} (₹${product.price}) — cart functionality is coming soon.`
    );
  }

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
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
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
              <Text style={styles.productCount}>
                {categoryProducts.length}{' '}
                {categoryProducts.length === 1 ? 'item available' : 'items available'}
              </Text>
            </View>
          </View>

          <View style={styles.productsSection}>
            {categoryProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAdd={handleAddProduct}
              />
            ))}
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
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
    height: 160,
    backgroundColor: '#E2E8F0',
  },
  imageFallback: {
    width: '100%',
    height: 160,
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
  productCount: {
    fontSize: 13,
    color: '#475569',
    marginTop: 4,
  },
  productsSection: {
    gap: 2,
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
