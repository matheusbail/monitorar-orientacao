import { useState, useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";
import { DeviceMotion } from "expo-sensors";
import { useBatteryLevel, useBatteryState } from "expo-battery";

function getOrientationText(orientationValue) {
  switch (orientationValue) {
    case 0:
      return "Em Pé (0°) 📱";
    case 90:
      return "Para a Esquerda (90°) 🔄";
    case 180:
      return "De Ponta Cabeça (180°) ↕️";
    case -90:
      return "Para a Direita (-90°) 🔄";
    default:
      return `Desconhecida (${orientationValue}°)`;
  }
}

function getBatteryStatusText(batteryState) {
  switch (batteryState) {
    case 1:
      return "Desconectado (Descarregando) 🔋";
    case 2:
      return "Desconectado (Descarregando) 🔋";
    case 3:
      return "Carregando... ⚡";
    case 4:
      return "Carga Completa ✅";
    default:
      return "Indisponível";
  }
}

export default function App() {
  const [orientationDisplay, setOrientationDisplay] = useState(
    "Aguardando Leitura..."
  );
  const [isAvailable, setIsAvailable] = useState(false);

  const batteryLevel = useBatteryLevel();
  const batteryState = useBatteryState();

  const displayLevel =
    batteryLevel === null || batteryLevel === undefined
      ? "Aguardando..."
      : `${Math.round(batteryLevel * 100)}%`;

  const displayStatus = getBatteryStatusText(batteryState);

  useEffect(() => {
    DeviceMotion.isAvailableAsync().then((result) => {
      setIsAvailable(result);
      if (!result) {
        setOrientationDisplay(
          "Sensor DeviceMotion não disponível neste dispositivo."
        );
        return;
      }

      DeviceMotion.setUpdateInterval(500);

      const subscription = DeviceMotion.addListener((deviceMotionData) => {
        const orientationValue = deviceMotionData.orientation;
        setOrientationDisplay(getOrientationText(orientationValue));
      });

      return () => {
        subscription.remove();
      };
    });
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {isAvailable ? "Monitoramento do Dispositivo" : "STATUS DO SENSOR"}
      </Text>

      <View style={styles.orientationBox}>
        <Text style={styles.boxTitle}>ORIENTAÇÃO ATUAL</Text>
        <Text style={styles.orientationText}>{orientationDisplay}</Text>
      </View>

      <View style={styles.batteryBox}>
        <Text style={styles.boxTitle}>DADOS DA BATERIA</Text>
        <Text style={styles.batteryLevelText}>Nível: {displayLevel}</Text>
        <Text style={styles.batteryStatusText}>Status: {displayStatus}</Text>
      </View>

      <Text style={styles.tip}>Gire o seu dispositivo para ver a mudança.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#121212",
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 40,
    color: "#e0e0e0",
  },
  boxTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#888",
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#333",
    paddingBottom: 5,
  },
  orientationBox: {
    padding: 20,
    borderRadius: 15,
    backgroundColor: "#1e1e1e",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
    elevation: 8,
    minWidth: "80%",
    alignItems: "center",
    justifyContent: "center",
  },
  orientationText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#4CAF50",
    textAlign: "center",
  },
  batteryBox: {
    padding: 20,
    borderRadius: 15,
    backgroundColor: "#1e1e1e",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
    elevation: 8,
    minWidth: "80%",
    alignItems: "flex-start",
    justifyContent: "center",
  },
  batteryLevelText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FBC02D",
    marginBottom: 5,
  },
  batteryStatusText: {
    fontSize: 18,
    color: "#E0E0E0",
  },
  tip: {
    marginTop: 50,
    fontSize: 14,
    color: "#aaaaaa",
    fontStyle: "italic",
  },
});
