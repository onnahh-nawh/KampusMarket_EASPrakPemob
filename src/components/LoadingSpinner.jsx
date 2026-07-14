import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';

const LoadingSpinner = ({ text }) => {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#B86CFF" />
      {text ? <Text style={styles.text}>{text}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FAFAFC',
  },
  text: {
    marginTop: 12,
    fontSize: 13,
    color: '#7C7C7C',
  },
});

export default LoadingSpinner;
