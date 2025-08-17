import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { addFavorite } from '../redux/favoritesSlice';

export default function WeatherScreen({ route }) {
  const { name, lat, lon } = route.params;
  const [weather, setWeather] = useState(null);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const res = await axios.get(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`,
        );
        setWeather(res.data.current_weather);
      } catch (err) {
        console.error(err);
      }
    };
    fetchWeather();
  }, [lat, lon]);

  if (!weather) return <ActivityIndicator size="large" style={{ flex: 1 }} />;

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.city}>{name}</Text>
        <Text style={styles.temp}>{weather.temperature}°C</Text>
        <Text style={styles.info}>💨 Windspeed: {weather.windspeed} km/h</Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => dispatch(addFavorite({ name, lat, lon }))}
        >
          <Text style={styles.btnText}>⭐ Add to Favorites</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f2f6fc',
  },
  card: {
    backgroundColor: '#fff',
    padding: 25,
    borderRadius: 16,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  city: { fontSize: 22, fontWeight: '700', color: '#333' },
  temp: {
    fontSize: 48,
    fontWeight: '800',
    color: '#0077b6',
    marginVertical: 10,
  },
  info: { fontSize: 16, color: '#666', marginBottom: 20 },
  button: {
    backgroundColor: '#0077b6',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 12,
  },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
