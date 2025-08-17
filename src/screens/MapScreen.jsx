import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

export default function MapScreen({ route }) {
  const { lat = 20, lon = 77, name = 'Default' } = route.params || {};

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: lat,
          longitude: lon,
          latitudeDelta: 10,
          longitudeDelta: 10,
        }}
      >
        <Marker coordinate={{ latitude: lat, longitude: lon }} title={name} />
      </MapView>
      <View style={styles.overlay}>
        <Text style={styles.label}>📍 {name}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  overlay: {
    position: 'absolute',
    bottom: 30,
    alignSelf: 'center',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    elevation: 4,
  },
  label: { fontSize: 16, fontWeight: '600', color: '#333' },
});
