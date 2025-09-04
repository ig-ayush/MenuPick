import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router'; // <- correct hook
import { dishes } from '../../data/dishes';

export default function IngredientScreen() {
  const params = useLocalSearchParams() as { dishId: string }; // cast for TypeScript
  const dishId = params.dishId;

  const dish = dishes.find(d => d.id === Number(dishId));

  if (!dish) return <Text style={styles.notFound}>Dish not found</Text>;

  const ingredients = [
    { name: 'Paneer', quantity: '200g' },
    { name: 'Onion', quantity: '1 medium' },
    { name: 'Capsicum', quantity: '1 medium' },
    { name: 'Spices', quantity: 'as needed' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{dish.name}</Text>
      <Text style={styles.desc}>{dish.description}</Text>
      <Text style={styles.subtitle}>Ingredients:</Text>
      <FlatList
        data={ingredients}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => (
          <Text style={styles.item}>{item.name} - {item.quantity}</Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 5 },
  desc: { fontSize: 16, marginBottom: 10 },
  subtitle: { fontSize: 18, fontWeight: '600', marginVertical: 10 },
  item: { fontSize: 16, marginVertical: 2 },
  notFound: { fontSize: 18, textAlign: 'center', marginTop: 50 },
});
