import { StyleSheet, Text, View, Image, Button, TextInput } from 'react-native';
import { ScrollView } from 'react-native-web';

export default function App() {
  return (
    <View style={styles.container}>

      <ScrollView style={{ width: '100%' }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ alignItems: 'center' }}>



        <View style={styles.cabecalho}>
          <Text style={styles.texto}>Geoffrey Everest Hinton</Text>

        </View>

        <Image
          style={styles.imagem}
          source={{ uri: 'https://www.nobelprize.org/images/165768-portrait-medium.jpg' }}
        />

        <View style={styles.textoBiografia}>
          Geoffrey Everest Hinton, frequentemente chamado de "Padrinho da Inteligência Artificial", é um psicólogo cognitivo e cientista da computação anglo-canadense cuja trajetória moldou o mundo moderno. Nascido em 1947, em uma linhagem de grandes intelectuais — sendo tataraneto do lógico George Boole —, Hinton desafiou o ceticismo da comunidade científica na década de 1970 para insistir que as redes neurais artificiais, inspiradas no cérebro humano, eram o caminho para a verdadeira inteligência das máquinas.



          Sua carreira acadêmica consolidou-se na Universidade de Toronto, onde ele refinou o algoritmo de retropropagação (backpropagation), a técnica fundamental que permite às máquinas aprenderem com seus erros. Em 2012, ele e seus alunos provaram a superioridade do aprendizado profundo (deep learning) ao vencerem uma competição global de visão computacional, o que levou à aquisição de sua startup pelo Google. Lá, Hinton atuou por uma década como vice-presidente e Engineering Fellow, ajudando a criar as tecnologias que hoje sustentam desde assistentes de voz até sistemas de diagnóstico médico.



          O reconhecimento máximo de seu trabalho veio em duas frentes: primeiro com o Prêmio Turing em 2018 (o "Nobel da Computação") e, mais recentemente, com o Prêmio Nobel de Física em 2024, por suas descobertas fundamentais que permitem às máquinas encontrar padrões em dados usando conceitos da física estatística.


          Apesar de seu sucesso, Hinton tornou-se uma voz de alerta global em 2023, quando pediu demissão do Google para falar livremente sobre os riscos existenciais da IA. Ele expressa preocupação com a possibilidade de a tecnologia superar a inteligência humana em um futuro próximo, o potencial para o uso de armas autônomas e a disseminação incontrolável de desinformação. Hoje, ele dedica seus esforços a conscientizar governos e a comunidade técnica sobre a urgência de garantir a segurança da IA antes que ela se torne incontrolável.


          
          Você gostaria que eu detalhasse a saída dele do Google ou prefere entender melhor a conexão entre a física e o prêmio Nobel que ele recebeu?


        </View>

      </ScrollView>
    </View>
  );
}





const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'fff'
  },


  cabecalho: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: 68,
    width: '85%',
    backgroundColor: 'red',
    margin: 20,
    borderRadius: 12
  },

  texto: {
    fontSize: 40,
  },

  imagem: {
    width: 300,
    height: 300,
    margin: 20,
    borderRadius: 12,
  },

  textoBiografia: {
    fontSize: 30,
    fontWeight: 300,
    marginLeft: 14,
    marginRight: 14,
  }
});