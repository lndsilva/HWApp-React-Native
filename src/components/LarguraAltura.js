import React from "react";
import { View, Text } from "react-native";
import Estilo from "./estilo"

export default () => {
    return (
        <View style={{ flex: 1, flexDirection: "column" }}>
            <View style={{
                flex: 0,
                width: "auto",
                height: 150,
                backgroundColor: "red",
                alignItems: "center",
            }}>
                <Text style={{
                    color: "#FFFF",
                    fontSize: 24,

                }}>Título da Página</Text>
                <Text style={Estilo.txtGrande}>Título da Página</Text>

            </View>
            <View style={{
                flex: 3,
                width: "auto",
                height: 100,
                backgroundColor: "#006A67"
            }} >

                <View
                    style={{
                        width: 100,
                        height: 100,
                        backgroundColor: "#FFB200",
                        alignSelf: "center",
                        alignContent: "center",
                        justifyContent: "center"
                    }}
                >
                    <Text style={{
                        color: "#000000ff",
                        fontSize: 24,
                        alignSelf: "center"
                    }}>Center</Text>
                </View>
                <View
                    style={{
                        width: 100,
                        height: 100,
                        backgroundColor: "#D91656",
                        alignSelf: "flex-end",
                        alignContent: "center",
                        justifyContent: "center"
                    }}
                >
                    <Text style={{
                        color: "#ffea00ff",
                        fontSize: 24,
                        alignSelf: "center"
                    }}>Right</Text>
                </View>
                <View
                    style={{
                        width: 100,
                        height: 100,
                        backgroundColor: "#C62300",
                        alignSelf: "flex-start",
                        alignContent: "center",
                        justifyContent: "center"
                    }}
                >
                    <Text style={{
                        color: "#080fcdff",
                        fontSize: 24,
                        alignSelf: "center"
                    }}>Left</Text>
                </View>

            </View>
            <View style={{
                flex: 3,
                width: "auto",
                height: 150,
                backgroundColor: "green"
            }} >
                <View
                    style={{
                        width: 100,
                        height: 100,
                        backgroundColor: "#dfd000ff",
                        alignSelf: "center",
                        alignContent: "center",
                        justifyContent: "center"
                    }}
                >
                    <Text style={{
                        color: "#ffffffff",
                        fontSize: 24,
                        alignSelf: "center"
                    }}>Center</Text>
                </View>
                <View
                    style={{
                        width: 100,
                        height: 100,
                        backgroundColor: "#045121ff",
                        alignSelf: "flex-end",
                        alignContent: "center",
                        justifyContent: "center"
                    }}
                >
                    <Text style={{
                        color: "#ffffffff",
                        fontSize: 24,
                        alignSelf: "center"
                    }}>Right</Text>
                </View>
                <View
                    style={{
                        width: 100,
                        height: 100,
                        backgroundColor: "#2e00c6ff",
                        alignSelf: "flex-start",
                        alignContent: "center",
                        justifyContent: "center"
                    }}
                >
                    <Text style={{
                        color: "#ffffffff",
                        fontSize: 24,
                        alignSelf: "center"
                    }}>Left</Text>
                </View>
            </View>
            <View style={{
                flex: 2,
                width: "auto",
                height: 150,
                backgroundColor: "red",
                flexDirection: "row",
                padding: 10,
            }}>
                <View style={
                    {
                        margin:5,
                    }
                }>
                    <View
                        style={{
                            width: 100,
                            height: 100,
                            backgroundColor: "#00afc6ff",
                            alignSelf: "flex-start",
                            alignContent: "center",
                            justifyContent: "center"
                        }}
                    />
                    <Text style={{
                        color: "#ffffffff",
                        fontSize: 24,

                    }}>Azul</Text>

                </View>
                <View style={
                    {
                        margin:5
                    }
                }  >
                    <View
                        style={{
                            width: 100,
                            height: 100,
                            backgroundColor: "#460b52ff",
                            alignSelf: "flex-start",
                            alignContent: "center",
                            justifyContent: "center"
                        }}
                    />
                    <Text style={{
                        color: "#ffffffff",
                        fontSize: 24,

                    }}>Roxo</Text>

                </View>
                <View style={{
                    margin:5
                }}>
                    <View
                        style={{
                            width: 100,
                            height: 100,
                            backgroundColor: "#7fff10ff",
                            alignSelf: "flex-start",
                            alignContent: "center",
                            justifyContent: "center"
                        }}
                    />
                    <Text style={{
                        color: "#ffffffff",
                        fontSize: 24,

                    }}>Verde</Text>

                </View>
                <View style={{
                    margin:5,
                    justifyContent:"center"
                }} >
                    <View
                        style={{
                            width: 100,
                            height: 100,
                            backgroundColor: "#ffea00ff",
                            alignSelf: "center",
                            alignContent: "center",
                            justifyContent: "center"
                        }}
                    />
                    <Text style={{
                        color: "#ffffffff",
                        fontSize: 24,
                    }}>Amarelo</Text>

                </View>
            </View>
        </View>
    )
}