import { useEffect, useState } from 'react';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ProductCard } from '@/components/ProductCard';
import type { Category } from '@/types/category';
import type { Product } from '@/types/product';
import { supabase, supabaseConfigError } from '../../../utils/supabase';

type GridItem =
  | { kind: 'product'; product: Product }
  | { kind: 'spacer'; id: string };

export default function CategoryDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const categoryIdParam = Array.isArray(id) ? id[0] : id;

  const [category, setCategory] = useState<Category | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadCategoryAndProducts() {
      setLoading(true);
      setError(null);
      setCategory(null);
      setProducts([]);
      setImageFailed(false);

      if (!categoryIdParam || !/^\d+$/.test(categoryIdParam)) {
        if (isMounted) {
          setLoading(false);
        }
        return;
      }

      if (!supabase) {
        if (isMounted) {
          setError(supabaseConfigError ?? 'Supabase client is not configured.');
          setLoading(false);
        }
        return;
      }

      const numericCategoryId = Number(categoryIdParam);

      const [categoryResult, productsResult] = await Promise.all([
        supabase
          .from('category')
          .select('id, name, image')
          .eq('id', numericCategoryId)
          .maybeSingle(),
        supabase
          .from('products')
          .select('id, name, image, category_id, quantity, price')
          .eq('category_id', numericCategoryId)
          .order('id', { ascending: true }),
      ]);

      if (!isMounted) {
        return;
      }

      if (categoryResult.error || productsResult.error) {
        setError(
          categoryResult.error?.message ??
            productsResult.error?.message ??
            'Unable to load category data.'
        );
        setLoading(false);
        return;
      }

      if (!categoryResult.data) {
        setCategory(null);
        setProducts([]);
        setLoading(false);
        return;
      }

      const normalizedCategory: Category = {
        id: String(categoryResult.data.id),
        name: String(categoryResult.data.name),
        image: String(categoryResult.data.image),
      };

      const normalizedProducts: Product[] = (productsResult.data ?? []).map((row) => ({
        id: String(row.id),
        category_id: String(row.category_id),
        name: String(row.name),
        price: Number(row.price),
        quantity: String(row.quantity),
        image: String(row.image),
      }));

      setCategory(normalizedCategory);
      setProducts(normalizedProducts);
      setLoading(false);
    }

    loadCategoryAndProducts();

    return () => {
      isMounted = false;
    };
  }, [categoryIdParam]);

  function handleAddProduct(product: Product) {
    Alert.alert(
      'Cart Coming Soon',
      `${product.name} (₹${product.price}) — cart functionality is coming soon.`
    );
  }

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
        <Stack.Screen options={{ title: 'Category' }} />
        <View style={styles.centerState}>
          <ActivityIndicator size="small" color="#1E3A8A" />
          <Text style={styles.loadingText}>Loading category and products...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
        <Stack.Screen options={{ title: 'Category' }} />
        <View style={styles.centerState}>
          <Text style={styles.errorBadge}>REQUEST ERROR</Text>
          <Text style={styles.stateTitle}>Unable to load category</Text>
          <Text style={styles.stateMessage}>{error}</Text>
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

  if (!category) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
        <Stack.Screen options={{ title: 'Category' }} />
        <View style={styles.centerState}>
          <Text style={styles.invalidBadge}>INVALID ROUTE</Text>
          <Text style={styles.stateTitle}>Category not found</Text>
          <Text style={styles.stateMessage}>
            We could not find a campus category for ID: {categoryIdParam ?? 'unknown'}.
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

  const gridData: GridItem[] =
    products.length % 2 === 1
      ? [
          ...products.map((product) => ({ kind: 'product' as const, product })),
          { kind: 'spacer' as const, id: 'layout-spacer' },
        ]
      : products.map((product) => ({ kind: 'product' as const, product }));

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: category.name }} />

      <FlatList
        data={gridData}
        keyExtractor={(item) => (item.kind === 'spacer' ? item.id : item.product.id)}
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
                {products.length} {products.length === 1 ? 'item available' : 'items available'}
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
        renderItem={({ item }) =>
          item.kind === 'spacer' ? (
            <View style={styles.spacerCard} />
          ) : (
            <ProductCard product={item.product} onAdd={handleAddProduct} />
          )
        }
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
  spacerCard: {
    flex: 1,
    maxWidth: '48.5%',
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
  centerState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    gap: 8,
  },
  loadingText: {
    fontSize: 14,
    color: '#475569',
  },
  errorBadge: {
    fontSize: 11,
    fontWeight: '700',
    color: '#9A3412',
    backgroundColor: '#FFEDD5',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 4,
    overflow: 'hidden',
  },
  invalidBadge: {
    fontSize: 11,
    fontWeight: '700',
    color: '#991B1B',
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 4,
    overflow: 'hidden',
  },
  stateTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
  },
  stateMessage: {
    fontSize: 14,
    lineHeight: 20,
    color: '#475569',
    textAlign: 'center',
    marginBottom: 10,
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
