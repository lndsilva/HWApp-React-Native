import React from "react";
import { Image, StyleSheet, View, Text, TextInput, TouchableOpacity } from "react-native";

export default () => {
    return (
        <View style={styles.container}>
            <Image source={require('../assets/logo_mochila.png')} style={styles.img} />
            <Text style={styles.txtTitulo}>Create Account</Text>
            <TextInput placeholder="Name" style={styles.caixaEntrada} />
            <TextInput placeholder="E-mail" style={styles.caixaEntrada} />
            <TextInput placeholder="Password" style={styles.caixaEntrada} />
            <TouchableOpacity style={styles.botao}>
                <Text style={{ color: "#ffffffff" }}>SIGN UP</Text>
            </TouchableOpacity>
            <Text style={styles.txtAccount}>Already have an account? Login</Text>
        </View>
    )
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        margin: 30
    },
    txtTitulo: {
        marginTop: 10,
        marginBottom: 10,
        color: "#7b07b1ff",
        fontSize: 24,
        alignSelf: "center",
    },
    caixaEntrada: {
        borderColor: "#7b07b1ff",
        borderWidth: 2,
        margin: 10,
        borderRadius: 10,
        alignItems: "center",
        padding: 20,
        height: 65,
        fontSize: 20,
    },
    txtForgot: {
        marginTop: 10,
        marginBottom: 10,
        marginRight: 10,
        color: "#050505ff",
        fontSize: 14,
        alignSelf: "flex-end",
        textAlign: "center",
    },
    txtAccount: {
        marginTop: 10,
        marginBottom: 10,
        marginRight: 10,
        color: "#050505ff",
        fontSize: 14,
        textAlign: "center",
    },
    botao: {
        borderColor: "#000",
        borderWidth: 2,
        margin: 10,
        borderRadius: 10,
        alignItems: "center",
        backgroundColor: "#000",
        color: "#ffffffff",
        backgroundColor: "#7b07b1ff",
        padding: 20,
    },
    img: {
        alignSelf: "center",
    }
})