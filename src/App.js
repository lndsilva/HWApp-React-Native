import React from "react";
import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Logout from "./components/Logout";

// import RestorePassword from "./components/RestorePassword";
// import CreateAccount from "./components/CreateAccount";
// import Login from "./components/Login";
// import LoginTemplate from "./components/LoginTemplate";
// import Imagens from "./components/Imagens";
// import LarguraAltura from "./components/LarguraAltura";
// import Home, { Home01, Home02 } from "./components/Home"
// import MaximoMinino from "./components/MaximoMinino";
// import Quadrado from "./components/Quadrado";


export default function App() {
    return (
        <SafeAreaView style={styles.container}>
            <Logout/>
            {/* <RestorePassword /> */}
            {/* <CreateAccount/> */}
            {/* <Login/> */}
            {/* <LoginTemplate/> */}
            {/* <Imagens/> */}
            {/* <LarguraAltura/> */}
            {/* <Quadrado/> */}
            {/* <MaximoMinino /> */}
            {/* <Text>Olá React Native</Text>
            <Home />
            <Home01/>
            <Home02/> */}
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    }
})