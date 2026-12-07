import { useState } from 'react';
import { useRouter } from 'expo-router';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CategoryCard } from '@/components/CategoryCard';
import { CATEGORIES, type Category } from '@/data/categories';

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const trimmedQuery = searchQuery.trim();

  function handleCategoryPress(category: Category) {
    router.push({
      pathname: '/category/[id]',
      params: { id: category.id },
    });
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.headerTopRow}>
            <View style={styles.brandBlock}>
              <Text style={styles.appName}>CampusStore</Text>
              <Text style={styles.tagline}>Ready for your next class</Text>
            </View>
            <View style={styles.locationBadge}>
              <Text style={styles.locationLabel}>CAMPUS</Text>
              <Text style={styles.locationText}>North Quad</Text>
            </View>
          </View>
        </View>

        <View style={styles.searchSection}>
          <Text style={styles.searchLabel}>Find campus essentials</Text>
          <View style={styles.searchRow}>
            <TextInput
              style={styles.searchInput}
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search notebooks, snacks, study gear, bottles..."
              placeholderTextColor="#64748B"
              returnKeyType="search"
              accessibilityLabel="Search campus essentials"
            />
            {searchQuery.length > 0 && (
              <Pressable
                style={({ pressed }) => [styles.clearButton, pressed && styles.clearButtonPressed]}
                onPress={() => setSearchQuery('')}
                accessibilityRole="button"
                accessibilityLabel="Clear search input"
              >
                <Text style={styles.clearButtonText}>Clear</Text>
              </Pressable>
            )}
          </View>
          {trimmedQuery.length > 0 && (
            <Text style={styles.searchPreview}>Searching for: {trimmedQuery}</Text>
          )}
        </View>

        <View style={styles.bannerCard}>
          <Text style={styles.bannerEyebrow}>SEMESTER ESSENTIALS</Text>
          <Text style={styles.bannerTitle}>Everything you need between lectures</Text>
          <Text style={styles.bannerDescription}>
            Explore stationery, quick study snacks, hydration bottles, and dorm room gear curated
            for students on campus.
          </Text>
        </View>

        <View style={styles.categorySection}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.sectionIntro}>
            Tap any campus aisle below to browse items stocked for this semester.
          </Text>
          <View style={styles.categoryGrid}>
            {CATEGORIES.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                onPress={handleCategoryPress}
              />
            ))}
          </View>
        </View>
      </ScrollView>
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
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 100,
  },
  header: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 16,
  },
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  brandBlock: {
    flex: 1,
  },
  appName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1E3A8A',
    letterSpacing: -0.3,
  },
  tagline: {
    fontSize: 14,
    color: '#475569',
    marginTop: 2,
  },
  locationBadge: {
    backgroundColor: '#FEF3C7',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignItems: 'flex-end',
    borderWidth: 1,
    borderColor: '#FDE68A',
  },
  locationLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#92400E',
    letterSpacing: 0.6,
  },
  locationText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#78350F',
    marginTop: 1,
  },
  searchSection: {
    marginBottom: 16,
  },
  searchLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 8,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#0F172A',
  },
  clearButton: {
    backgroundColor: '#E2E8F0',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  clearButtonPressed: {
    opacity: 0.75,
  },
  clearButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
  },
  searchPreview: {
    marginTop: 8,
    fontSize: 13,
    fontWeight: '500',
    color: '#1E3A8A',
  },
  bannerCard: {
    backgroundColor: '#1E3A8A',
    borderRadius: 16,
    padding: 18,
    marginBottom: 20,
  },
  bannerEyebrow: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FDE68A',
    letterSpacing: 0.8,
    marginBottom: 6,
  },
  bannerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 6,
  },
  bannerDescription: {
    fontSize: 14,
    lineHeight: 20,
    color: '#DBEAFE',
  },
  categorySection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 6,
  },
  sectionIntro: {
    fontSize: 14,
    lineHeight: 20,
    color: '#475569',
    marginBottom: 14,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});
