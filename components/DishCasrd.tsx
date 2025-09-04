import React from 'react';
import { View, Text, Image, Button, StyleSheet } from 'react-native';
import { Dish } from '../../types';

interface Props {
  dish: Dish;
  isSelected: boolean;
  onToggleSelect: () => void;
  onViewIngredient: () => void;
}

export default function DishCard({ dish, isSelected, onToggleSelect, onViewIngredient }: Props) {
  return (
    <View style={[styles.card, isSelected && styles.selectedCard]}>
      {dish.image && <Image source={{ uri: dish.image }} style={styles.image} />}
      <View style={styles.info}>
        <Text style={styles.name}>{dish.name}</Text>
        <Text style={styles.desc}>{dish.description}</Text>
        <Button title={isSelected ? 'Remove' : 'Add'} onPress={onToggleSelect} />
        <Button title="Ingredient" onPress={onViewIngredient} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', borderWidth: 1, borderColor: 'gray', borderRadius: 8, padding: 10, margin: 5 },
  selectedCard: { borderColor: 'green', backgroundColor: '#e0ffe0' },
  image: { width: 80, height: 80, borderRadius: 8, marginRight: 10 },
  info: { flex: 1 },
  name: { fontWeight: 'bold', fontSize: 16 },
  desc: { fontSize: 14, color: 'gray', marginVertical: 5 },
});
