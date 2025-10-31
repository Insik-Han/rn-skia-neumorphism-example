import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Neumorphism } from '@/modules/Neumorphism/Elements';

export default function ElementsScreen() {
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
