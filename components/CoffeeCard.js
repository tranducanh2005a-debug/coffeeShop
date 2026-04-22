import { View, Text, Image, TouchableOpacity } from 'react-native';

const images = {
  "coffee1.png": require('../assets/images/coffee1.png'),
  "coffee2.png": require('../assets/images/coffee2.png'),
  "coffee3.png": require('../assets/images/coffee3.png'),
  "coffee4.png": require('../assets/images/coffee4.png'),
};

export default function CoffeeCard({ item, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={{ flex: 1, margin: 5 }}>

      <Image
        source={images[item.image]}
        style={{ height: 120, borderRadius: 10 }}
      />

      <Text>{item.name}</Text>
      <Text>${item.price}</Text>
    </TouchableOpacity>
  );
}