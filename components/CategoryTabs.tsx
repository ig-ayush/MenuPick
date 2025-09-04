import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MealType } from '../../types';

interface Props {
  selectedCategory: MealType;
  onSelectCategory: (category: MealType) => void;
  selectedDishes?: number[];
}

const categories: MealType[] = ['STARTER', 'MAIN COURSE', 'DESSERT', 'SIDES'];

export default function CategoryTabs({ selectedCategory, onSelectCategory, selectedDishes = [] }: Props) {
  return (
    <View style={styles.container}>
      {categories.map((cat) => {
        const count = selectedDishes.length; // optional: improve for per-category
        return (
          <TouchableOpacity key={cat} onPress={() => onSelectCategory(cat)} style={[styles.tab, selectedCategory === cat && styles.activeTab]}>
            <Text style={[styles.text, selectedCategory === cat && styles.activeText]}>
              {cat} {count > 0 && `(${count})`}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', justifyContent: 'space-around', marginVertical: 10 },
  tab: { padding: 10 },
  activeTab: { borderBottomWidth: 2, borderBottomColor: 'blue' },
  text: { fontSize: 16, color: 'gray' },
  activeText: { color: 'blue', fontWeight: 'bold' },
});
