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
      <View style={styles.info}>
        <Text style={styles.name}>{dish.name}</Text>
        <Text style={styles.description}>{dish.description.slice(0, 50)} <Text style={styles.readmore}>... Read more</Text></Text>
        <TouchableOpacity onPress={onViewIngredients}>
          <Text style={styles.ingredientButton}>Ingredient</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.buttonCon} >
        <Image source={{ uri: dish.category.image || 'https://via.placeholder.com/100' }} style={styles.image} />
        <TouchableOpacity style={[styles.addButton, isSelected ? styles.removeButton : null]} onPress={onToggleSelect}>
          <Text style={styles.addText}>{isSelected ? 'Remove' : 'Add +'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', padding: 10, borderBottomWidth: 1, borderColor: '#ddd' },
  dotContainer: { marginRight: 10 },
  dot: { width: 10, height: 10, borderRadius: 5 },
  image: { width: 150, height: 150, borderRadius: 10, },
  info: { flex: 1, marginLeft: 10 },
  name: { fontWeight: 'bold', fontSize: 23, paddingBottom: 10 },
  description: { color: '#716d6dff', fontSize: 15 },
  ingredientButton: { color: '#FF8C00' , fontSize: 20, fontWeight: "bold", paddingTop: 10},
  buttonCon: {flex: 1, flexDirection: "column", alignItems: "center"},
  addButton: { backgroundColor: '#4CAF50', padding: 10, borderRadius: 5, width: 100},
  removeButton: { backgroundColor: '#FF8C00' },
  addText: { color: '#fff', textAlign: "center" , fontSize: 18},
  readmore: {fontWeight: 800, fontSize: 18}
});

export default DishCard;