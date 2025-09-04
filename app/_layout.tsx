import { Stack } from 'expo-router';
import React from 'react';

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Menu' }} />
      <Stack.Screen name="ingredient/[dishId]" options={{ title: 'Ingredients' }} />
    </Stack>
  );
}
