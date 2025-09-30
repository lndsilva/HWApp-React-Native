import React from "react";
import { Image, StyleSheet, View, Text, TextInput, TouchableOpacity } from "react-native";

export default () => {
    return (
        <View style={styles.container}>
            <Image source={require('../assets/logo_mochila.png')} style={styles.img} />
            <Text style={styles.txtTitulo}>Let's Start</Text>
            <Text style={styles.txtForgot}>Your amazing app starts here. Open you favorite code editor and start editing this project.</Text>
            <TouchableOpacity style={styles.botao}>
                <Text style={{ color: "#7b07b1ff" }}>LOGOUT</Text>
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
    txtTitulo: {
        marginTop: 10,
        marginBottom: 10,
        color: "#7b07b1ff",
        fontSize: 24,
        alignSelf: "center",
    },
    txtForgot: {
        marginTop: 10,
        marginBottom: 10,
        marginRight: 10,
        color: "#050505ff",
        fontSize: 25,
        // alignSelf: "flex-end",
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
        borderColor: "#c7c7c7ff",
        borderWidth: 2,
        margin: 10,
        borderRadius: 10,
        alignItems: "center",
        padding: 20,
    },
    img: {
        alignSelf: "center",
    }
})