import React from "react";
import { View, Platform, Linking, Text, TouchableOpacity } from "react-native";
import { WebView } from "react-native-webview";

export default function DetailsScreen({ route }) {
  const { url } = route.params;

  if (Platform.OS === "web") {
    // Expo Web → WebView não funciona, então abre no navegador
    return (
      <View style={{ flex: 1, padding: 20 }}>
        <Text style={{ fontSize: 16, marginBottom: 12 }}>
          WebView não funciona no navegador.  
          Clique abaixo para abrir a notícia:
        </Text>

        <TouchableOpacity
          style={{
            backgroundColor: "#007bff",
            padding: 12,
            borderRadius: 8,
          }}
          onPress={() => Linking.openURL(url)}
        >
          <Text style={{ color: "#fff", textAlign: "center" }}>
            Abrir notícia
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Android / iOS → WebView normal
  return (
    <View style={{ flex: 1 }}>
      <WebView source={{ uri: url }} />
    </View>
  );
}
