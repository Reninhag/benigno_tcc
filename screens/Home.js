import { fontes, cores } from "../components/Global";
import { FontAwesome } from "@expo/vector-icons";
import {View, TextInput, Text, Image, Pressable, TouchableOpacity, StyleSheet} from "react-native";
import {StatusBar} from 'react-native';

import React from 'react'
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  return (
    <>
    <StatusBar barStyle="dark-content" backgroundColor={cores.verdeClaro} translucent={false}/>
    <SafeAreaView style={style.container}>
        <View style={style.header}>
            <FontAwesome name="user" size={24} color={cores.verdeEscuro}></FontAwesome>
                <View style={style.containerHeader}>
                    <Text style={style.tituloLocalizacao}>Localização</Text>
                        <View style={style.localizacao}>
                            <FontAwesome name="map-marker" size={16}></FontAwesome>
                            <Text style={style.textoLocalizacao}>Guilhermina, Praia Grande</Text>
                        </View>
                </View>
            <FontAwesome name="cog" size={24} color={cores.verdeEscuro}></FontAwesome>
        </View>
        <View style={style.pesquisa}>
                <TextInput style={style.input}></TextInput>
            <FontAwesome name="sliders" size={24} color={cores.verdeEscuro}></FontAwesome>
        </View>

    </SafeAreaView>
    </>
  )
}

const style = StyleSheet.create({
    container:{
        flex: 1,
        alignItems: "center",
        backgroundColor: cores.fundoBranco
    },
    input:{
        borderRadius: 20,
        backgroundColor: "#f4f4f4",
        borderWidth: 1,
        width: 280,
    },
    containerHeader:{
        ...fontes.montserrat,
        justifyContent: "center",
        alignItems: "center",
    },
    header:{
        width: "100%",
        height: 80,
        justifyContent: 'space-around',
        alignItems: "center",
        flexDirection: 'row',
    },
    tituloLocalizacao:{
        ...fontes.merriweather,
        fontSize: 14
    },
    localizacao:{
        flexDirection: 'row'
    },
    textoLocalizacao:{
        ...fontes.montserratBold,
        marginLeft: 5,
        color: cores.verdeEscuro
    },
    pesquisa:{
        width: "100%",
        justifyContent: 'space-between',
        alignItems: "center",
        flexDirection: 'row',
        paddingHorizontal: 24,
    }

})

