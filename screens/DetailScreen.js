import { View, Text, Image, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';

const images = {
  "coffee1.png": require('../assets/images/coffee1.png'),
  "coffee2.png": require('../assets/images/coffee2.png'),
  "coffee3.png": require('../assets/images/coffee3.png'),
  "coffee4.png": require('../assets/images/coffee4.png'),
};

export default function DetailScreen({ route, navigation }) {
  const { item } = route.params;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>

        {/* HEADER */}
        <View style={styles.header}>
          <Ionicons name="arrow-back" size={24} onPress={() => navigation.goBack()} />
          <Text style={styles.headerTitle}>Detail</Text>
          <Ionicons name="heart-outline" size={22} />
        </View>

        {/* IMAGE */}
        <Image source={images[item.image]} style={styles.image} />

        {/* INFO */}
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.sub}>Ice/Hot</Text>

        {/* ICON ROW */}
        <View style={styles.iconRow}>
          <MaterialIcons name="delivery-dining" size={20} color="#c27b4f" />
          <Ionicons name="cafe" size={20} color="#c27b4f" />
          <Ionicons name="cube" size={20} color="#c27b4f" />
        </View>

        {/* RATING */}
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={16} color="#f5a623" />
          <Text style={styles.rating}> 4.8</Text>
          <Text style={styles.review}> (230)</Text>
        </View>

        {/* DESCRIPTION */}
        <Text style={styles.descTitle}>Description</Text>
        <Text style={styles.desc} numberOfLines={3}>
          A cappuccino is an approximately 150 ml (5 oz) beverage, with 25 ml of espresso coffee and 85ml of fresh milk...
        </Text>
        <Text style={styles.readMore}>Read More</Text>

        {/* SIZE */}
        <Text style={styles.descTitle}>Size</Text>
        <View style={styles.sizeRow}>
          <Text style={styles.size}>S</Text>
          <Text style={styles.sizeActive}>M</Text>
          <Text style={styles.size}>L</Text>
        </View>

        {/* BOTTOM */}
        <View style={styles.bottom}>
          <View>
            <Text style={styles.priceLabel}>Price</Text>
            <Text style={styles.price}>${item.price}</Text>
          </View>

          <TouchableOpacity
            style={styles.btn}
            onPress={() => navigation.navigate('Order', { item })}
          >
            <Text style={styles.btnText}>Buy Now</Text>
          </TouchableOpacity>
        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },

  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 45,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },

  headerTitle: {
    fontWeight: 'bold',
    fontSize: 16,
  },

  image: {
    width: '100%',
    height: 220,
    borderRadius: 20,
    marginVertical: 15,
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  sub: {
    color: '#999',
    marginBottom: 10,
  },

  iconRow: {
    flexDirection: 'row',
    gap: 15,
    marginBottom: 10,
  },

  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },

  rating: {
    fontWeight: 'bold',
  },

  review: {
    color: '#888',
  },

  descTitle: {
    fontWeight: 'bold',
    marginTop: 10,
  },

  desc: {
    color: '#666',
    marginTop: 5,
  },

  readMore: {
    color: '#c27b4f',
    marginTop: 3,
  },

  sizeRow: {
    flexDirection: 'row',
    marginTop: 10,
  },

  size: {
    flex: 1,
    padding: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    marginRight: 10,
    textAlign: 'center',
  },

  sizeActive: {
    flex: 1,
    padding: 12,
    borderWidth: 1,
    borderColor: '#c27b4f',
    borderRadius: 12,
    marginRight: 10,
    textAlign: 'center',
    color: '#c27b4f',
  },

  bottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 'auto',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 20,
  },

  priceLabel: {
    color: '#999',
  },

  price: {
    color: '#c27b4f',
    fontSize: 18,
    fontWeight: 'bold',
  },

  btn: {
    backgroundColor: '#c27b4f',
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 15,
  },

  btnText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});