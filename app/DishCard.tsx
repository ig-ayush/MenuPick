import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

interface Dish {
  id: number;
  name: string;
  description: string;
  type: 'VEG' | 'NON-VEG';
  mealType: string;
  category: { image?: string };
}

interface DishCardProps {
  dish: Dish;
  isSelected: boolean;
  onToggleSelect: () => void;
  onViewIngredients: () => void;
}

const DishCard: React.FC<DishCardProps> = ({ dish, isSelected, onToggleSelect, onViewIngredients }) => {
  return (
    <View style={styles.card}>
      <View style={styles.dotContainer}>
        <View style={[styles.dot, { backgroundColor: dish.type === 'VEG' ? '#4CAF50' : '#F44336' }]} />
      </View>
      <Image source={{ uri: dish.category.image || 'https://via.placeholder.com/100' }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>{dish.name}</Text>
        <Text style={styles.description}>{dish.description.slice(0, 50)}... Read more</Text>
        <TouchableOpacity onPress={onViewIngredients}>
          <Text style={styles.ingredientButton}>Ingredient</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={[styles.addButton, isSelected ? styles.removeButton : null]} onPress={onToggleSelect}>
        <Text style={styles.addText}>{isSelected ? 'Remove' : 'Add +'}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', padding: 10, borderBottomWidth: 1, borderColor: '#ddd' },
  dotContainer: { marginRight: 10 },
  dot: { width: 10, height: 10, borderRadius: 5 },
  image: { width: 80, height: 80, borderRadius: 10 },
  info: { flex: 1, marginLeft: 10 },
  name: { fontWeight: 'bold' },
  description: { color: '#666' },
  ingredientButton: { color: '#FF8C00' },
  addButton: { backgroundColor: '#4CAF50', padding: 10, borderRadius: 5 },
  removeButton: { backgroundColor: '#F44336' },
  addText: { color: '#fff' },
});

export default DishCard;