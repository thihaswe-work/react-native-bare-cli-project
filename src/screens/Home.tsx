import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

const Home = () => {
  console.log('home');
  return (
    <View style={{ backgroundColor: '#676767', flex: 1 }}>
      <Text style={{ color: '#000' }}>Home</Text>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({});
