import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { FontAwesome } from '@expo/vector-icons';

import Home from '../screens/Home';
import Estatisticas from '../screens/Estatisticas';
import Doar from '../screens/Doar';
import Favoritos from '../screens/Favoritos';
import Perfil from '../screens/Perfil';

import { cores } from '../components/Global';

const Tab = createBottomTabNavigator();

export default function TabRoutes() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: cores.laranjaEscuro,
        tabBarInactiveTintColor: cores.laranjaEscuro,
        tabBarStyle: {
          backgroundColor: "#fff",
          borderTopWidth: 0,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          marginBottom: 5,
          fontFamily: 'Montserrat_400Regular'
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarIcon: ({ color }) => (
            <FontAwesome name="home" size={22} color={color} />
          ),
          tabBarLabel: 'Início',
        }}
      />
      <Tab.Screen
        name="Estatisticas"
        component={Estatisticas}
        options={{
          tabBarIcon: ({ color }) => (
            <FontAwesome name="bar-chart" size={22} color={color} />
          ),
          tabBarLabel: 'Estatísticas',
        }}
      />
      <Tab.Screen
        name="Doar"
        component={Doar}
        options={{
          tabBarIcon: ({ color }) => (
            <FontAwesome name="gift" size={26} color={color} />
          ),
          tabBarLabel: 'Doar',
        }}
      />
      <Tab.Screen
        name="Favoritos"
        component={Favoritos}
        options={{
          tabBarIcon: ({ color }) => (
            <FontAwesome name="heart" size={22} color={color} />
          ),
          tabBarLabel: 'Favoritos',
        }}
      />
      <Tab.Screen
        name="Perfil"
        component={Perfil}
        options={{
          tabBarIcon: ({ color }) => (
            <FontAwesome name="user" size={22} color={color} />
          ),
          tabBarLabel: 'Perfil',
        }}
      />
    </Tab.Navigator>
  );
}