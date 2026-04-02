import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const Tab = createBottomTabNavigator();

import Cardhome from './components/CardHome';
import CardPessoal from './components/CardPessoal';
import Experienciaprof from './Experienciaprof';
import Experienciacad from './Experienciacad';
import Competenciastecni from './Competenciastecni';

function HomeScreen() {
  const cardPessoal = [
    { icon: 'account', label: 'Nome', value: 'Levi Antoniassi' },
    { icon: 'phone', label: 'Telefone', value: '(11)93737-4327' },
    { icon: 'email', label: 'Email', value: 'leviantoniassi5@gmail.com' },
    { icon: 'cake-variant', label: 'Data de Nascimento', value: '05/02/2010' },
  ];

  return (
    <ScrollView style={styles.container}>
      <Cardhome />
      <CardPessoal title="Dados Pessoais" data={cardPessoal} />
    </ScrollView>
  );
}

export default function Navigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerStyle: { backgroundColor: '#6C63FF' },

          headerTintColor: '#fff',

          headerTitleStyle: { fontWeight: 'bold' },

          tabBarStyle: { 
          height: 80, 
          paddingBottom: 10, 
          paddingTop: 10 
          },

          tabBarLabelStyle: { 
          fontSize: 12,
          marginTop: 5 
          },

          tabBarActiveTintColor: '#6C63FF',
          tabBarInactiveTintColor: '#636E72',
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            if (route.name === 'HOME') iconName = focused ? 'home' : 'home-outline';
            else if (route.name === 'Tela1') iconName = focused ? 'briefcase' : 'briefcase-outline';
            else if (route.name === 'Tela2') iconName = focused ? 'book' : 'book-outline';
            else if (route.name === 'Tela3') iconName = 'target';
            return <MaterialCommunityIcons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="HOME" component={HomeScreen} options={{ title: 'PESSOAL' }} />

        <Tab.Screen name="Tela1" component={Experienciaprof} options={{ title: 'PROFISSIONAL' }} />

        <Tab.Screen name="Tela2" component={Experienciacad} options={{ title: 'EXP-ACADEMICA' }} />
        
        <Tab.Screen name="Tela3" component={Competenciastecni} options={{ title: 'COMPETENCIAS' }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F8FB',
    padding: 16,
  },
});