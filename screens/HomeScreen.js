import { View, Text, TextInput, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';
import data from '../data.json';

const images = {
  "coffee1.png": require('../assets/images/coffee1.png'),
  "coffee2.png": require('../assets/images/coffee2.png'),
  "coffee3.png": require('../assets/images/coffee3.png'),
  "coffee4.png": require('../assets/images/coffee4.png'),
};

export default function HomeScreen({ navigation }) {

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('Detail', { item })}
    >
      <Image source={images[item.image]} style={styles.img} />

      <View style={styles.cardContent}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.desc}>Deep Foam</Text>

        <View style={styles.row}>
          <Text style={styles.price}>${item.price}</Text>

          <TouchableOpacity style={styles.addBtn}>
            <Text style={{ color: '#fff' }}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <Text style={styles.location}>Location</Text>
      <Text style={styles.city}>Bilzen, Tanjungbalai ▼</Text>

      {/* SEARCH */}
      <View style={styles.searchRow}>
        <TextInput placeholder="Search coffee" style={styles.search} />

        <TouchableOpacity style={styles.filterBtn}>
          <Text style={{ color: '#fff' }}>≡</Text>
        </TouchableOpacity>
      </View>

      {/* ✅ BANNER (sửa lỗi tên file có dấu cách) */}
      <View style={styles.banner}>
        <Image
          source={require('../assets/images/banner1.png')}
          style={styles.bannerImg}
        />

        <View style={styles.bannerOverlay}>
          <Text style={styles.promo}>Promo</Text>
          <Text style={styles.bannerText}>Buy one get one FREE</Text>
        </View>
      </View>

      {/* CATEGORY */}
      <View style={styles.tabs}>
        <Text style={styles.tabActive}>All Coffee</Text>
        <Text style={styles.tab}>Machiato</Text>
        <Text style={styles.tab}>Latte</Text>
        <Text style={styles.tab}>Americano</Text>
      </View>

      {/* LIST */}
      <FlatList
        data={data}
        numColumns={2}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#f5f5f5',
  },

  location: {
    color: '#aaa',
    marginTop: 10,
  },

  city: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 10,
  },

  searchRow: {
    flexDirection: 'row',
    marginBottom: 15,
  },

  search: {
    flex: 1,
    backgroundColor: '#eee',
    padding: 12,
    borderRadius: 12,
  },

  filterBtn: {
    backgroundColor: '#c27b4f',
    marginLeft: 10,
    padding: 12,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  banner: {
    height: 140,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 15,
  },

  bannerImg: {
    width: '100%',
    height: '100%',
  },

  bannerOverlay: {
    position: 'absolute',
    left: 15,
    bottom: 15,
  },

  promo: {
    backgroundColor: 'red',
    color: '#fff',
    paddingHorizontal: 8,
    borderRadius: 6,
    alignSelf: 'flex-start',
    marginBottom: 5,
  },

  bannerText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    width: 180,
  },

  tabs: {
    flexDirection: 'row',
    marginBottom: 10,
  },

  tabActive: {
    backgroundColor: '#c27b4f',
    color: '#fff',
    padding: 8,
    borderRadius: 10,
    marginRight: 10,
  },

  tab: {
    padding: 8,
    marginRight: 10,
    color: '#555',
  },

  card: {
    flex: 1,
    backgroundColor: '#fff',
    margin: 5,
    borderRadius: 15,
    overflow: 'hidden',
  },

  img: {
    width: '100%',
    height: 120,
  },

  cardContent: {
    padding: 10,
  },

  name: {
    fontWeight: 'bold',
  },

  desc: {
    color: '#888',
    fontSize: 12,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
    alignItems: 'center',
  },

  price: {
    fontWeight: 'bold',
  },

  addBtn: {
    backgroundColor: '#c27b4f',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
});