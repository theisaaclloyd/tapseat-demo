// hooks/useSeats.ts
import { useState, useEffect } from "react";
import mqtt from "mqtt";

interface SeatStatus {
  occupied: boolean;
  lastUpdated: string | null;
}

interface SeatStatuses {
  [key: string]: SeatStatus;
}

export const useSeats = () => {
  const [seats, setSeats] = useState<SeatStatuses>({});
  const [client, setClient] = useState<mqtt.MqttClient | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  const MQTT_HOST =
    process.env.NEXT_PUBLIC_MQTT_HOST || "https://mqtt.tapseat.live";

  useEffect(() => {
    const mqttClient = mqtt.connect(MQTT_HOST, {
      protocol: "wss",
      keepalive: 30,
      protocolVersion: 4,
      reconnectPeriod: 1000,
      connectTimeout: 30 * 1000,
      clean: true,
    });

    mqttClient.on("connect", () => {
      console.log("Connected to MQTT broker");
      setIsConnected(true);

      // Subscribe to seat updates
      mqttClient.subscribe("seat/updates");
      mqttClient.subscribe("seat/status/response");

      // Request current status
      mqttClient.publish(
        "seat/status/request",
        JSON.stringify({
          timestamp: new Date(),
        })
      );
    });

    mqttClient.on("error", (err) => {
      console.error("MQTT connection error:", err);
      setIsConnected(false);
    });

    mqttClient.on("message", (topic, message) => {
      const data = JSON.parse(message.toString());

      switch (topic) {
        case "seat/updates":
          setSeats(data.seats);
          break;
        case "seat/status/response":
          setSeats(data.seats);
          break;
      }
    });

    setClient(mqttClient);

    return () => {
      mqttClient.end();
    };
  }, [MQTT_HOST]);

  const updateSeatStatus = (seatId: string, action: "occupy" | "vacate") => {
    if (!client || !isConnected) {
      console.error("MQTT client not connected");
      return;
    }

    client.publish(
      "seat/action",
      JSON.stringify({
        seatId,
        action,
        timestamp: new Date(),
      })
    );
  };

  return {
    seats,
    isConnected,
    updateSeatStatus,
  };
};
