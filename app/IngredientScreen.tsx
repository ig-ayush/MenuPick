import React from 'react';
import { View, Text, Image, FlatList, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router'; // Correct import from expo-router
import dishes, { ingredients } from './mockData';

export default function IngredientScreen() {
  const { dishId } = useLocalSearchParams<{ dishId: string }>();
  const dish = dishes.find((d) => d.id === Number(dishId)) || dishes[0]; // Fallback to first dish if not found
  const dishIngredients = ingredients[dish.id] || [];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{dish.name}</Text>
      <Text style={styles.description}>{dish.description}</Text>
      {dish.category.image && <Image source={{ uri: dish.category.image }} style={styles.image} />}
      <Text style={styles.sectionTitle}>Ingredients For 2 people</Text>
      <FlatList
        data={dishIngredients}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.ingredientItem}>
            <Text>{item.name}</Text>
            <Text>{item.quantity}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#fff' },
  title: { fontSize: 20, fontWeight: 'bold' },
  description: { marginBottom: 10 },
  image: { width: 100, height: 100, borderRadius: 10, marginBottom: 10 },
  sectionTitle: { fontWeight: 'bold', marginTop: 10 },
  ingredientItem: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 5 },
});