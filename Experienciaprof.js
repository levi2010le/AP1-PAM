import { Card } from 'react-native-paper';
import { View, Text, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from
'@react-navigation/bottom-tabs';
const Tab = createBottomTabNavigator();

import CardProfessional from './components/CardProfessional';

export default function App() {
  return (  
    <View style={styles.container}>
     <Card style={styles.card}>
     <CardProfessional 
      name="Bernadino de Souza Pereira"
      inicio="23/03/2026"
      status="Ativo"
      cargo="Estagiario"
      />
     </Card>
     <Card style={styles.card}>
     <CardProfessional 
      name="GENIO DOG"
      inicio="01/05/2022"
      status="Ativo"
      cargo="Empresa dos pais, faço serviços terceiros de Dog Walker, quanto ajudo na produção de acessórios"
      />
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