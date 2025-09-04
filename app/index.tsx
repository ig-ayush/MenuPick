import React, { useState } from 'react';
import { View, FlatList, Text, Button, StyleSheet } from 'react-native';
import { dishes as dishData } from '../data/dishes';
import { MealType } from '../types';
import CategoryTabs from '../components/CategoryTabs';
import DishCard from '../components/DishCasrd';
import SearchBar from '../components/SearchBar';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<MealType>('STARTER');
  const [selectedDishes, setSelectedDishes] = useState<number[]>([]);
  const [searchText, setSearchText] = useState('');
  const [vegFilter, setVegFilter] = useState(true);
  const [nonVegFilter, setNonVegFilter] = useState(true);

  const filteredDishes = dishData.filter(d =>
    d.mealType === selectedCategory &&
    d.name.toLowerCase().includes(searchText.toLowerCase()) &&
    ((vegFilter && d.type === 'VEG') || (nonVegFilter && d.type === 'NON-VEG'))
  );

  const toggleSelectDish = (id: number) => {
    setSelectedDishes(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
    <View style={{ flex: 1 }}>
      <SearchBar value={searchText} onChangeText={setSearchText} />
      <View style={styles.filterContainer}>
        <Button title="Veg" onPress={() => setVegFilter(!vegFilter)} color={vegFilter ? 'green' : 'gray'} />
        <Button title="Non-Veg" onPress={() => setNonVegFilter(!nonVegFilter)} color={nonVegFilter ? 'red' : 'gray'} />
      </View>
      <CategoryTabs selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} selectedDishes={selectedDishes} />
      <FlatList
        data={filteredDishes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <DishCard
            dish={item}
            isSelected={selectedDishes.includes(item.id)}
            onToggleSelect={() => toggleSelectDish(item.id)}
            onViewIngredient={() => router.push(`/ingredient/${item.id}`)}
          />
        )}
      />
      <View style={styles.summary}>
        <Text>Total Selected: {selectedDishes.length}</Text>
        <Button title="Continue" onPress={() => {}} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  filterContainer: { flexDirection: 'row', justifyContent: 'space-around', marginVertical: 5 },
  summary: { padding: 10, borderTopWidth: 1, borderColor: 'gray', alignItems: 'center' },
});
