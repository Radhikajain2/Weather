import React, { useState } from 'react';
import {
  View,
  TextInput,
  FlatList,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import axios from 'axios';

export default function CountrySearch({ navigation }) {
  const [query, setQuery] = useState('');
  const [countries, setCountries] = useState([]);

  const searchCountry = async () => {
    try {
      const res = await axios.get(
        `https://restcountries.com/v3.1/name/${query}`,
      );
      setCountries(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="🔍 Search country..."
        value={query}
        onChangeText={setQuery}
        onSubmitEditing={searchCountry}
        style={styles.input}
      />
      <FlatList
        data={countries}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate('Weather', {
                name: item.name.common,
                lat: item.latlng[0],
                lon: item.latlng[1],
              })
            }
          >
            <Text style={styles.countryName}>{item.name.common}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#f2f6fc' },
  input: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  countryName: { fontSize: 16, fontWeight: '600', color: '#333' },
});
