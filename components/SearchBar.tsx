import React from 'react';
import { TextInput, StyleSheet, View } from 'react-native';

interface Props {
  value: string;
  onChangeText: (text: string) => void;
}

export default function SearchBar({ value, onChangeText }: Props) {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Search..."
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginHorizontal: 10, marginVertical: 5 },
  input: { borderWidth: 1, borderColor: 'gray', borderRadius: 5, padding: 8 },
});
