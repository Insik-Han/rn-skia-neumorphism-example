import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Neumorphism } from '@/modules/Neumorphism/Neumorphism';

export default function BasicScreen() {
  return (
    <View style={styles.container}>
      <Neumorphism />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
