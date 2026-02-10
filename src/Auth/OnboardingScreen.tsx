// src/Auth/OnboardingScreen.tsx - COMPLETE 3-PAGE ONBOARDING
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Dimensions,
  Image,
} from 'react-native';
import OnboadImg from "../assets/onBoading.png";

const { width, height } = Dimensions.get('window');

interface OnboardingScreenProps {
  navigation: any;
  route?: any;
}

const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ navigation, route }) => {
  const screenNumber = route?.params?.screenNumber || 1;

  const screensData = [
    {
      id: 1,
      title: 'Welcome to Vinsta',
      subtitle: 'Your kitchen. Our tech. Bigger business.',
      description: "Let's team up to serve faster, smarter, and to more hungry customers every day.",
    },
    {
      id: 2,
      title: 'Manage Orders Like a Pro',
      subtitle: 'Orders in. Orders out. Zero chaos.',
      description: 'Real-time order alerts, smooth updates, and a workflow your staff will actually enjoy.',
    },
    {
      id: 3,
      title: 'Track What Matters',
      subtitle: 'Numbers that help you grow.',
      description: 'Daily earnings, ratings, top dishes, peak hours — everything you need to make smarter decisions.',
    },
  ];

  const currentScreen = screensData.find(screen => screen.id === screenNumber) || screensData[0];

  const handleNext = () => {
    if (screenNumber < 3) {
      navigation.navigate('Onboarding', { screenNumber: screenNumber + 1 });
    } else {
      navigation.navigate('Login');
    }
  };

  const handleSkip = () => {
    navigation.navigate('Login');
  };

  // Function to render title with colored words for each screen
  const renderTitle = () => {
    switch (screenNumber) {
      case 1:
        return (
          <Text style={styles.title}>
            Welcome to <Text style={styles.highlightText}>Vinsta</Text>
          </Text>
        );
      case 2:
        return (
          <Text style={styles.title}>
            Manage Orders Like a <Text style={styles.highlightText}>Pro</Text>
          </Text>
        );
      case 3:
        return <Text style={styles.title}>{currentScreen.title}</Text>;
      default:
        return <Text style={styles.title}>{currentScreen.title}</Text>;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* PERFECTLY FIXED IMAGE - NO CUT OFF */}
        <View style={styles.imageContainer}>
          <Image
            source={OnboadImg}
            style={styles.centralImage}
            resizeMode="contain"
          />
        </View>

        {/* DYNAMIC TITLE & SUBTITLE */}
        <View style={styles.textContainer}>
          {renderTitle()}
          <Text style={styles.subtitle}>
            {currentScreen.subtitle}
          </Text>
        </View>

        {/* DYNAMIC DESCRIPTION */}
        <Text style={styles.description}>
          {currentScreen.description}
        </Text>

        {/* Next Button */}
        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextButtonText}>
            {screenNumber === 3 ? 'Next' : 'Next'}
          </Text>
        </TouchableOpacity>

        {/* Skip Button */}
        <TouchableOpacity style={styles.skipButtonBelow} onPress={handleSkip}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingTop: height * 0.18,
  },
  // IMAGE PERFECTLY FIXED
  imageContainer: {
    width: 320,
    height: 320,
    borderRadius: 135,
    marginBottom: 25,
    marginTop: 15,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  centralImage: {
    width: 320,
    height: 320,
    borderRadius: 125,
  },
  textContainer: {
    marginBottom: 15,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#333',
    lineHeight: 34,
    marginBottom: 5,
  },
  highlightText: {
    color: '#E87C23', // Vinsta brand color for highlighted words
  },
  subtitle: {
    fontSize: 24,
    textAlign: 'center',
    fontWeight: '600',
    color: '#333',
    lineHeight: 30,
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    color: '#989898',
    lineHeight: 24,
    marginBottom: 30,
    paddingHorizontal: 10,
  },
  nextButton: {
    backgroundColor: '#E87C23',
    paddingVertical: 16,
    borderRadius: 30,
    width: '100%',
    alignItems: 'center',
    marginBottom: 10,
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  skipButtonBelow: {
    padding: 8,
  },
  skipText: {
    color: '#999999',
    fontSize: 16,
    fontWeight: '500',
  },
});

export default OnboardingScreen;