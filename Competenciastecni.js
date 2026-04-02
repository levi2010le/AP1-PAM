
import { Card } from 'react-native-paper';
import { View, Text, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from
'@react-navigation/bottom-tabs';
const Tab = createBottomTabNavigator();

import CardCompetecias from './components/CardCompetecias';

export default function App() {
  return (
    <View style={styles.container}>
     <Card style={styles.card}>
      <CardCompetecias
      texto="HTML, CSS, JavaScript, C#, PHP" />
     </Card>
     <Card style={styles.card}>
      <CardCompetecias
      texto="Proativo" />
     </Card>
      <Card style={styles.card}>
      <CardCompetecias
      texto="Organizado" />
     </Card>
      <Card style={styles.card}>
      <CardCompetecias
      texto="Inteligente" />
     </Card>
     <Card style={styles.card}>
      <CardCompetecias
      texto="Boa comunicação" />
     </Card>
     <Card style={styles.card}>
      <CardCompetecias
      texto="Inglês inciante" />
     </Card>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 8,
  },
   card: {
    marginBottom: 20,
  },
});

