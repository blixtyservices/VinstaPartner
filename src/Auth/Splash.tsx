// src/Auth/Splash.tsx
import React, { useEffect } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { getLogin } from '../utils/storage';

const splashImage = require('../assets/Splash.png');

export default function Splash({ navigation }) {
  useEffect(() => {
    const checkLogin = async () => {
      const isLoggedIn = await getLogin();

      const timer = setTimeout(() => {
        if (isLoggedIn) {
          navigation.replace('Home');
        } else {
          navigation.replace('Onboarding', { screenNumber: 1 });
        }
      }, 2000);

      return () => clearTimeout(timer);
    };

    checkLogin();
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Image source={splashImage} style={styles.logo} resizeMode="contain" />
      <Text style={styles.title}>Vinsta Partner App</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  logo: {
    width: '60%',
    height: '30%',
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    fontStyle: 'italic',
    color: '#000',
    textAlign: 'center',
  },
});