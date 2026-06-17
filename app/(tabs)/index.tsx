import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

const WEATHER_API_KEY = "2b5fe63c38bc4044b1502434261706";
const LOCATION = "Nasugbu,Batangas";
const DISPLAY_LOCATION = "NASUGBU BATANGAS, PH";
const STUDENT_NAME = "SIR MAGS";

interface WeatherData {
  temp_c: number;
  condition: { text: string };
  humidity: number;
  wind_kph: number;
}

export default function HomeScreen() {
  const [now, setNow] = useState(new Date());
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const res = await fetch(
          `https://api.weatherapi.com/v1/current.json?key=${WEATHER_API_KEY}&q=${LOCATION}&aqi=no`,
        );
        const data = await res.json();
        setWeather(data.current);
      } catch {
        // silent
      } finally {
        setLoading(false);
      }
    };
    fetchWeather();
    const id = setInterval(fetchWeather, 5 * 60 * 1000);
    return () => clearInterval(id);
  }, []);

  const h24 = now.getHours();
  const ampm = h24 >= 12 ? "PM" : "AM";
  const h12 = (h24 % 12 || 12).toString().padStart(2, "0");
  const mm = now.getMinutes().toString().padStart(2, "0");
  const ss = now.getSeconds().toString().padStart(2, "0");
  const timeStr = `${h12}:${mm}:${ss}`;
  const dateStr = now.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <LinearGradient colors={["#4A0E17", "#2A080C"]} style={styles.gradient}>
      <StatusBar barStyle="light-content" backgroundColor="#4A0E17" />
      <SafeAreaView style={styles.safe}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
        >
          {/* Location pill */}
          <View style={styles.locationWrap}>
            <View style={styles.locationPill}>
              <Ionicons name="location-sharp" size={12} color="#D4AF37" />
              <Text style={styles.locationText}>{DISPLAY_LOCATION}</Text>
            </View>
          </View>

          {/* Time card */}
          <View style={styles.card}>
            <View style={styles.sectionHeader}>
              <Ionicons name="time-outline" size={13} color="#D4AF37" />
              <Text style={styles.sectionLabel}>CURRENT TIME</Text>
            </View>
            <View style={styles.timeRow}>
              <Text style={styles.timeText}>{timeStr}</Text>
              <Text style={styles.ampmText}> {ampm}</Text>
            </View>
            <View style={styles.dateRow}>
              <Ionicons
                name="calendar-outline"
                size={13}
                color="rgba(255,255,255,0.7)"
              />
              <Text style={styles.dateText}> {dateStr}</Text>
            </View>
          </View>

          {/* Weather card */}
          <View style={styles.card}>
            <View style={styles.sectionHeader}>
              <Ionicons name="help-circle-outline" size={13} color="#D4AF37" />
              <Text style={styles.sectionLabel}>WEATHER UPDATES</Text>
            </View>
            {loading ? (
              <ActivityIndicator
                color="#D4AF37"
                size="large"
                style={styles.loader}
              />
            ) : weather ? (
              <>
                <Text style={styles.tempText}>{weather.temp_c}°C</Text>
                <Text style={styles.conditionText}>
                  {weather.condition.text}
                </Text>
                <View style={styles.statsBar}>
                  <View style={styles.statItem}>
                    <Text style={styles.statLabel}>HUMIDITY</Text>
                    <Text style={styles.statValue}>{weather.humidity}%</Text>
                  </View>
                  <View style={styles.statDivider} />
                  <View style={styles.statItem}>
                    <Text style={styles.statLabel}>WIND</Text>
                    <Text style={styles.statValue}>
                      {weather.wind_kph} km/h
                    </Text>
                  </View>
                </View>
              </>
            ) : (
              <Text style={styles.conditionText}>Unable to load weather</Text>
            )}
          </View>

          {/* Name card */}
          <View style={styles.card}>
            <View style={styles.sectionHeader}>
              <Ionicons name="logo-react" size={13} color="#D4AF37" />
              <Text style={styles.sectionLabel}>REACT NATIVE</Text>
            </View>
            <Text style={styles.studentName}>{STUDENT_NAME}</Text>
          </View>

          {/* Footer */}
          <Text style={styles.footerText}>✦ REACT NATIVE • LIVE MONITORS</Text>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const CARD_BG = "rgba(255,255,255,0.07)";
const CARD_BORDER = "rgba(255,255,255,0.12)";

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  safe: { flex: 1 },
  scroll: {
    padding: 18,
    paddingTop: 35,
    gap: 10,
  },

  locationWrap: {
    alignItems: "center",
    marginBottom: 70,
  },
  locationPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.25)",
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 14,
  },
  locationText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.2,
  },

  card: {
    backgroundColor: CARD_BG,
    borderWidth: 1,
    borderColor: CARD_BORDER,
    borderRadius: 18,
    padding: 15,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 10,
  },
  sectionLabel: {
    color: "#D4AF37",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.8,
  },

  timeRow: {
    flexDirection: "row",
    alignItems: "flex-end",
  },
  timeText: {
    color: "#FFFFFF",
    fontSize: 40,
    fontWeight: "800",
    letterSpacing: -1,
    fontVariant: ["tabular-nums"],
  },
  ampmText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
  },
  dateRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },
  dateText: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 12,
  },

  loader: { marginVertical: 24 },
  tempText: {
    color: "#FFFFFF",
    fontSize: 54,
    fontWeight: "800",
  },
  conditionText: {
    color: "rgba(255,255,255,0.85)",
    fontSize: 14,
    fontWeight: "500",
    marginTop: 2,
    marginBottom: 16,
  },
  statsBar: {
    flexDirection: "row",
    backgroundColor: "rgba(0,0,0,0.25)",
    borderRadius: 12,
    overflow: "hidden",
  },
  statItem: {
    flex: 1,
    paddingVertical: 14,
    alignItems: "center",
    gap: 4,
  },
  statDivider: {
    width: 1,
    backgroundColor: "rgba(255,255,255,0.15)",
    marginVertical: 10,
  },
  statLabel: {
    color: "#D4AF37",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.2,
  },
  statValue: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },

  studentName: {
    color: "#FFFFFF",
    fontSize: 40,
    fontWeight: "900",
    letterSpacing: 1,
    textAlign: "center",
  },

  footerText: {
    color: "#D4AF37",
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 2,
    textAlign: "center",
    paddingVertical: 90,
  },
});
