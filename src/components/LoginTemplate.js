import React from "react";
import { Image, StyleSheet, View, Text, TouchableOpacity } from "react-native";

export default () => {
    return (
        <View style={styles.container}>
            <Image source={require('../assets/logo_mochila.png')} style={styles.img} />
            <Text style={styles.txtTitulo}>Login Template</Text>
            <Text style={styles.txtSubTitulo}>The easiest way to start with your amazing application</Text>
            <TouchableOpacity style={styles.botaoLogin}>
                <Text style={{ color: "#FFF" }}>LOGIN</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.botao}>
                <Text style={{ color: "#500342ff" }}>SIGN UP</Text>
            </TouchableOpacity>
        </View>
    )
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        margin: 30
    },
    botaoLogin: {
        borderColor: "#7b07b1ff",
        borderWidth: 2,
        margin: 10,
        backgroundColor: "#7b07b1ff",
        borderRadius: 10,
        alignItems: "center",
        padding: 20,
    },
    botao: {
        borderColor: "#000",
        borderWidth: 2,
        margin: 10,
        borderRadius: 10,
        alignItems: "center",
        color: "#7b07b1ff",
        padding: 20,
    },
    txtTitulo: {
        marginTop: 10,
        marginBottom: 10,
        color: "#7b07b1ff",
        fontSize: 24,
        alignSelf: "center",
    },
    txtSubTitulo: {
        marginTop: 10,
        marginBottom: 10,
        color: "#050505ff",
        fontSize: 17,
        alignSelf: "center",
        textAlign: "center",
    },
    img: {
        alignSelf: "center",
    }
})