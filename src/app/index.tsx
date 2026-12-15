import {SafeAreaProvider} from 'react-native-safe-area-context';
import {KeyboardAvoidingView, ScrollView, View, StyleSheet, Image, Platform, Text, TextInput} from "react-native";

export default function App(){
  return(
     <KeyboardAvoidingView style={styles.key} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS=== 'ios' ? 0 : 0}
     >
       <View style={styles.background} >
           <Image source={require('./assets/fondo.png')}
            style={StyleSheet.absoluteFill}
             resizeMode="cover"
                  accessibilityIgnoresInvertColors
           />
         <ScrollView style={styles.scroll} keyboardShouldPersistTaps={"handled"}>
           <SafeAreaProvider style={styles.container}>
                <View>
                    <Text>Los mejores juegos no terminan cuando apagas la consola.</Text>
                </View>
               <View>
                   <Text>SIGUE DONDE LO DEJASTE</Text>
                   <View>
                       <Text>Email</Text>
                       <TextInput keyboardType={'email-address'} autoCapitalize={'none'}/>
                       <Text>Contraseña</Text>
                       <TextInput autoCapitalize={'none'} secureTextEntry={true}/>
                   </View>
               </View>
           </SafeAreaProvider>
         </ScrollView>
       </View>
     </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
   key:{
       flex:1,
   },
    background:{
       flex:1,
    },
    scroll:{
      flexGrow:1,
    },
    container:{
      flex:1,
      padding:16,
      justifyContent:'center',
      gap:32,
    },

});