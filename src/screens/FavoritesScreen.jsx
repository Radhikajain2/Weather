import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { removeFavorite } from '../redux/favoritesSlice';

export default function FavoritesScreen({ navigation }) {
  const favorites = useSelector(state => state.favorites);
  const dispatch = useDispatch();

  return (
    <View style={styles.container}>
      <FlatList
        data={favorites}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate('Weather', {
                name: item.name,
                lat: item.lat,
                lon: item.lon,
              })
            }
          >
            <View style={styles.row}>
              <Text style={styles.city}>{item.name}</Text>
              <Text
                style={styles.remove}
                onPress={() => dispatch(removeFavorite(item))}
              >
                ❌
              </Text>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No favorites yet ⭐</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f6fc', padding: 15 },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 5,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  city: { fontSize: 16, fontWeight: '600', color: '#333' },
  remove: { fontSize: 16, color: '#e63946' },
  empty: { textAlign: 'center', marginTop: 50, color: '#666' },
});
