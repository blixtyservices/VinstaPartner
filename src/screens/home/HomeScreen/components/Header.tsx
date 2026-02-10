import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Switch
} from 'react-native';
import { COLORS } from '../../../../theme/colors';
import { getFontFamily } from '../../../../utils/fontHelper';
import { Platform, StatusBar } from 'react-native';

export default function Header() {
  const [isOnline, setIsOnline] = useState(true);

  return (
    <View style={styles.header}>
      {/* Left Section: Restaurant Info */}
      <View style={styles.restaurantSection}>
        <View style={styles.restaurantImageContainer}>
          <Image
            source={require('../../../../assets/restro.png')}
            style={styles.restaurantImage}
          />
        </View>

        <View style={styles.restaurantInfo}>
          <Text style={styles.restaurantName}>Maa Annapurna res..</Text>
          <Text style={styles.restaurantAddress}>4102 Pretty View Lane</Text>
        </View>
      </View>

      {/* Right Section: Toggle + Icons */}
      <View style={styles.rightSection}>
        {/* Toggle Button with Text ON/OFF */}
        <View style={styles.toggleContainer}>
          <Text style={[
            styles.toggleText,
            isOnline ? styles.toggleTextOn : styles.toggleTextOff
          ]}>
            
          </Text>
          <Switch
            value={isOnline}
            onValueChange={setIsOnline}
            trackColor={{ false: '#5B5B5E', true: '#34C759' }}
            thumbColor="#FFFFFF"
            ios_backgroundColor="#3e3e3e"
          />
        </View>

        {/* Icons with less gap */}
        <View style={styles.iconsContainer}>
          <TouchableOpacity style={styles.iconButton}>
            <Image
              source={require('../../../../assets/search.png')}
              style={styles.iconImage}
            />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.iconButton, styles.menuButton]}>
            <Image
              source={require('../../../../assets/menu.png')}
              style={styles.iconImage}
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 10 : (StatusBar.currentHeight || 0) * 0.4,
    paddingBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.secondary || '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },

  // Restaurant Section
  restaurantSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  restaurantImageContainer: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#FFC529',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },

  restaurantImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  restaurantInfo: {
    flex: 1,
  },

  restaurantName: {
    fontSize: 16,
    fontFamily: getFontFamily('SemiBold'),
    color: COLORS.text || '#111827',
    marginBottom: 2,
  },

  restaurantAddress: {
    fontSize: 12,
    color: COLORS.muted || '#6B7280',
    fontFamily: getFontFamily('Regular'),
  },

  // Right Section
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  toggleContainer: {
    alignItems: 'center',
    marginRight: 16, // Increased gap between toggle and icons
  },

  toggleText: {
    fontSize: 10,
    fontFamily: getFontFamily('SemiBold'),
    marginBottom: 4,
    position: 'absolute',
    top: -15, // Position text above toggle
  },

  toggleTextOn: {
    color: '#34C759',
  },

  toggleTextOff: {
    color: '#FF3B30',
  },

  iconsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },

  menuButton: {
    marginLeft: 2, // Reduced gap between search and menu
  },

  iconImage: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
});