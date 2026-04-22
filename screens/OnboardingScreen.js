import { View, Text, ImageBackground, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function OnboardingScreen({ navigation }) {
  return (
    <ImageBackground
      source={require('../assets/images/back1.png')}
      style={styles.container}
      resizeMode="cover"
    >
      {/* Gradient overlay */}
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.95)']}
        style={styles.overlay}
      >
        <View style={styles.content}>
          <Text style={styles.title}>
            Fall in Love with Coffee in Blissful Delight!
          </Text>

          <Text style={styles.desc}>
            Welcome to our cozy coffee corner, where every cup is a delightful for you.
          </Text>

          <TouchableOpacity
            style={styles.btn}
            onPress={() => navigation.replace('Main')}
          >
            <Text style={styles.btnText}>Get Started</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
  },

  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },

  content: {
    padding: 20,
    marginBottom: 30,
  },

  title: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 32,
  },

  desc: {
    color: '#ccc',
    textAlign: 'center',
    marginVertical: 15,
    fontSize: 14,
  },

  btn: {
    backgroundColor: '#c27b4f',
    padding: 15,
    borderRadius: 14,
    alignItems: 'center',
  },

  btnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});