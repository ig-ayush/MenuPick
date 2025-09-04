import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import React from 'react';
import { StyleSheet } from 'react-native';

export default function Layout() {
  return (
    <SafeAreaProvider style={styles.container}>
      <Stack screenOptions={{ headerShown: true }} />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});