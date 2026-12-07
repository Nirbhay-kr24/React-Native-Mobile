import { useState } from 'react';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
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

  if (!category) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
        <Stack.Screen options={{ title: 'Category' }} />
        <View style={styles.invalidState}>
          <Text style={styles.invalidBadge}>INVALID ROUTE</Text>
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={styles.notFoundMessage}>
            We could not find a campus category for ID: {id ?? 'unknown'}.
          </Text>
          <Pressable
            style={({ pressed }) => [styles.actionButton, pressed && styles.actionButtonPressed]}
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Go back to Home"
          >
            <Text style={styles.actionButtonText}>Back to Home</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: category.name }} />

      <FlatList
        data={categoryProducts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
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
        }
        ListEmptyComponent={
          <View style={styles.emptyCatalogCard}>
            <Text style={styles.emptyCatalogTitle}>No products in {category.name} yet</Text>
            <Text style={styles.emptyCatalogMessage}>
              This campus aisle is valid, but zero products are currently stocked here. Check back
              soon or explore another category.
            </Text>
            <Pressable
              style={({ pressed }) => [styles.actionButton, pressed && styles.actionButtonPressed]}
              onPress={() => router.back()}
              accessibilityRole="button"
              accessibilityLabel="Browse other categories"
            >
              <Text style={styles.actionButtonText}>Browse Other Categories</Text>
            </Pressable>
          </View>
        }
        renderItem={({ item }) => <ProductCard product={item} onAdd={handleAddProduct} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  listContent: {
    padding: 16,
    paddingBottom: 32,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  heroCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
    marginBottom: 16,
  },
  heroImage: {
    width: '100%',
    height: 150,
    backgroundColor: '#E2E8F0',
  },
  imageFallback: {
    width: '100%',
    height: 150,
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
  emptyCatalogCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 20,
    alignItems: 'center',
  },
  emptyCatalogTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyCatalogMessage: {
    fontSize: 14,
    lineHeight: 20,
    color: '#475569',
    textAlign: 'center',
    marginBottom: 16,
  },
  invalidState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  invalidBadge: {
    fontSize: 11,
    fontWeight: '700',
    color: '#991B1B',
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 10,
    overflow: 'hidden',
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
  actionButton: {
    backgroundColor: '#1E3A8A',
    borderRadius: 12,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  actionButtonPressed: {
    opacity: 0.85,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
