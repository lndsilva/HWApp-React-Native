import React from "react";
import { Text, StyleSheet, View } from "react-native";

export default () => {
    return (
        <View style={estilo.container}>
            <Text style={estilo.txtTamPeq}>O número 2 é menor que o 100</Text>
            <Text style={estilo.txtTamMed}>O número 2 é menor que o 100</Text>
            <Text style={estilo.txtTamGr}>O número 2 é menor que o 100</Text>
        </View>
    )
}

const estilo = StyleSheet.create({
    container:{
        margin: 20,
    },
    txtTamPeq: {
        fontSize: 24,
        color:'red',
    },
    txtTamMed: {
        fontSize: 32,
        color:'#6495ed'
    },
    txtTamGr: {
        fontSize: 50,
        color:'rgba(214, 208, 35, 1)',
    }
})