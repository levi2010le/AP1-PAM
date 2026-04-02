
import { Card } from 'react-native-paper';
import { View, Text, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from
'@react-navigation/bottom-tabs';
const Tab = createBottomTabNavigator();

import CardAcademico from './components/CardAcademico';

export default function App() {
  return (
    <View style={styles.container}>
     <Card style={styles.card}>
      <CardAcademico
      name="Desenvolvimento de Sistemas"
      duracao="05/02/2025, 3ANOS"
      status="Ativo"
      descricao="O curso de Desenvolvimento de Sistemas da ETEC ensina a criar programas, sites e aplicativos. Ele aborda programação, banco de dados e tecnologia, preparando o aluno para trabalhar na área de TI ou continuar os estudos."
      />
     </Card >
     <Card style={styles.card}>
     <CardAcademico
      name="Yagigi"
      duracao="10/02/2017, 3ANOS"
      status="Encerrado"
      descricao="Curso de Inglês iniciante"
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

