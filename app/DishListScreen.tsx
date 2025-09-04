import { useRouter } from 'expo-router'; // Import useRouter from expo-router
import React, { useState } from 'react';
import { FlatList, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';
import DishCard from './DishCard';
import dishes from './mockData';

const categories: string[] = ['Starter', 'Main Course', 'Dessert', 'Sides'];

export default function DishListScreen() {
  const router = useRouter(); // Initialize router
  const [selectedCategory, setSelectedCategory] = useState('Main Course');
  const [searchQuery, setSearchQuery] = useState('');
  const [vegFilter, setVegFilter] = useState(true);
  const [nonVegFilter, setNonVegFilter] = useState(true);
  const [selectedDishes, setSelectedDishes] = useState<Record<string, boolean>>({});

  const toggleSelect = (dishId: number, category: string) => {
    setSelectedDishes((prev) => {
      const key = `${category}-${dishId}`;
      return { ...prev, [key]: !prev[key] };
    });
  };

  const getSelectedCount = (cat: string) =>
    Object.keys(selectedDishes).filter((key) => key.startsWith(`${cat}-`) && selectedDishes[key]).length;
  const totalSelected = categories.reduce((sum, cat) => sum + getSelectedCount(cat), 0);

  const filteredDishes = dishes
    .filter((dish) => dish.mealType === selectedCategory)
    .filter((dish) => (searchQuery ? dish.name.toLowerCase().includes(searchQuery.toLowerCase()) : true))
    .filter((dish) => (vegFilter && dish.type === 'VEG') || (nonVegFilter && dish.type === 'NON-VEG'));

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchInput}
        placeholder="Search dish for your party..."
        value={searchQuery}
        onChangeText={setSearchQuery}
      />
      <View style={styles.tabs}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[styles.tab, selectedCategory === cat ? styles.selectedTab : null]}
            onPress={() => setSelectedCategory(cat)}
          >
            <Text style={[styles.tabText, selectedCategory === cat ? styles.selectedTabText : null]}>
              {cat} {getSelectedCount(cat)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={styles.filters}>
        <View style={styles.filterItem}>
          <Switch value={vegFilter} onValueChange={setVegFilter} trackColor={{ true: '#4CAF50' }} thumbColor={vegFilter ? '#4CAF50' : '#f4f3f4'} />
          <Text>Veg</Text>
        </View>
        <View style={styles.filterItem}>
          <Switch value={nonVegFilter} onValueChange={setNonVegFilter} trackColor={{ true: '#F44336' }} thumbColor={nonVegFilter ? '#F44336' : '#f4f3f4'} />
          <Text>Non-Veg</Text>
        </View>
      </View>
      <Text style={styles.sectionTitle}>{selectedCategory}s Selected ({getSelectedCount(selectedCategory)})</Text>
      <FlatList
        data={filteredDishes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <DishCard
            dish={item}
            isSelected={selectedDishes[`${selectedCategory}-${item.id}`] || false}
            onToggleSelect={() => toggleSelect(item.id, selectedCategory)}
            onViewIngredients={() =>
              router.push({
            pathname: "/IngredientScreen",
            params: { dishId: item.id.toString() },
            })
          } 

          />
        )}
      />
      <View style={styles.bottomBar}>
        <Text>Total Dish Selected {totalSelected}</Text>
        <TouchableOpacity style={styles.continueButton} onPress={() => console.log('Continue pressed')}>
          <Text style={styles.continueText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#fff' },
  searchInput: { borderWidth: 1, borderColor: '#ddd', padding: 10, borderRadius: 5, marginBottom: 10 },
  tabs: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 10 },
  tab: { padding: 10, borderRadius: 20 },
  selectedTab: { backgroundColor: '#FF8C00' },
  tabText: { color: '#000' },
  selectedTabText: { color: '#fff' },
  filters: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 10 },
  filterItem: { flexDirection: 'row', alignItems: 'center' },
  sectionTitle: { fontWeight: 'bold', marginBottom: 10 },
  bottomBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 10, borderTopWidth: 1, borderColor: '#ddd' },
  continueButton: { backgroundColor: '#000', padding: 10, borderRadius: 5 },
  continueText: { color: '#fff' },
});