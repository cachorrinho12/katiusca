import React from "react";
import {StyleSheet, Text, View, FlatList, TouchableOpacity, SafeAreaView } from "react-native";
import {NavigationContainer} from'@react-navigation/native';
import {createStackavigator} from'@react-navigation/stack';

//---TELA DE CONFIGURAÇÕES(A NOVA PÁGINA)---
function SettingScreen() {
  return (
 <View style=(style=(styles.centerContainer)>
 <Text style=(styles.header)>Página de configurações</Text>
 <Text>Aqui você pode ajustar as preferências do app </Text>
</View>
);
)
//---TELA PRINCIPAL (O MENU)---
function Homescreen({ navigation}) {
const DATA = [
{id: '1', title : 'configurações'},
{id: '2', title: 'perfil'},
{id: '3', title: 'mensagem'},
{id: '4', title: 'segurança'},
{id: '5', title: 'ajuda'},
];
export default function App (){
const renderItem = ({item}) => (
<TouchableOpacity style={styles.button} onPress ={() => const renderItem =({item}) =>(
<TouchableOpacity
style=(styles.button}
  onPress=(O => {
  if (item.id==='1') (
    // se for o ID 1, navega para a página de Configurações
    navigation.navigate('Settings');
    {else {
      alert('Você clicou em:${item.title}');
    }
    }}
   >
<Text style={styles.buttonText}> {item.title}</Text>
</TouchableOpacity>
);

return(
<SafeAreaView style={styles.container}>
<Text style={styles.header}> Menu Principal</Text>
<FlatL.ist
  data={DATA}
  renderItem={renderItem}
    keyExtractor={item => item.id}
      contentContainerStyles={styles.listPadding}
      />
</SafeAreaView>
);
}
//---CONFIGURAÇÃO DO NAVEGADOR---
  const Stack = createStrackNavigator();

  export default function App() {
    return(
    <NavigationContainer>
    <SStack.Navigator initialR
const styles = StyleSheet.create({
container:{
flex: 1,
backgroundColor: '#f5f5f5'
},
header:{
fontSize:24,
fontWeight:'bold',
textAlign:'center',
marginVertical:20
},
listPadding:{
paddingHorizontal: 20
},
button:{
backgroundColor: '#007aff',
padding: 15,
borderRadius: 8,
marginBottom: 10,
alignItems:'center',
elevation: 2,
shadowColor: '#000',
shadowOffset:{width:0, height: 2},
shadowOpacity: 0.1,
shadowRadius:4,},
buttonText: {
color: '#fff',
fontSize: 16,
fontWeight:'600',
},
});

