import React from 'react';
import { Provider } from 'react-redux';
import { store } from './src/redux/store';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

import CountrySearch from './src/screens/CountrySearch';
import WeatherScreen from './src/screens/WeatherScreen';
import FavoritesScreen from './src/screens/FavoritesScreen';
import MapScreen from './src/screens/MapScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#222831',
          borderTopWidth: 0,
          height: 60,
          paddingBottom: 5,
        },
        tabBarLabelStyle: { fontSize: 12 },
        tabBarActiveTintColor: '#00ADB5',
        tabBarInactiveTintColor: '#EEEEEE',
        tabBarIcon: ({ color }) => {
          let iconName;
          if (route.name === 'Search') iconName = 'search';
          else if (route.name === 'Favorites') iconName = 'favorite';
          else if (route.name === 'Map') iconName = 'map';
          return <MaterialIcons name={iconName} size={24} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Search" component={CountrySearch} />
      <Tab.Screen name="Favorites" component={FavoritesScreen} />
      <Tab.Screen name="Map" component={MapScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen
            name="Home"
            component={Tabs}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Weather"
            component={WeatherScreen}
            options={{
              headerStyle: { backgroundColor: '#00ADB5' },
              headerTintColor: '#fff',
              headerTitleStyle: { fontWeight: 'bold' },
              title: 'Weather Details',
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  );
}
