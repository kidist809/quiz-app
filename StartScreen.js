import { Pressable, StyleSheet, Text, View } from "react-native";

const StartScreen = ({ onStart }) => (
  <View style={styles.container}>
    <Text style={styles.title}>QuizMaster</Text>
    <Text style={styles.subtitle}>Trick Math Challenge</Text>
    <Text style={styles.description}>
      5 questions • 1 minute per question • sharp thinking required
    </Text>

    <View style={styles.badgeRow}>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>60s</Text>
        <Text style={styles.badgeLabel}>per question</Text>
      </View>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>5</Text>
        <Text style={styles.badgeLabel}>total problems</Text>
      </View>
    </View>

    <Pressable
      style={({ hovered, pressed }) => [
        styles.startButton,
        hovered && styles.startButtonHover,
        pressed && styles.startButtonPressed,
      ]}
      onPress={onStart}
    >
      <Text style={styles.startButtonText}>Start Quiz</Text>
    </Pressable>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: "#08112f",
  },
  title: {
    fontSize: 44,
    fontWeight: "900",
    color: "#7dd3fc",
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 24,
    color: "#c7d2fe",
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: "#94a3b8",
    textAlign: "center",
    marginBottom: 30,
    lineHeight: 24,
    maxWidth: 320,
  },
  badgeRow: {
    flexDirection: "row",
    gap: 14,
    marginBottom: 40,
  },
  badge: {
    backgroundColor: "#0f172a",
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 18,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#1e293b",
    minWidth: 120,
  },
  badgeText: {
    fontSize: 20,
    fontWeight: "800",
    color: "#e0f2fe",
  },
  badgeLabel: {
    fontSize: 14,
    color: "#94a3b8",
    marginTop: 4,
    textAlign: "center",
  },
  startButton: {
    backgroundColor: "#2563eb",
    paddingVertical: 18,
    paddingHorizontal: 44,
    borderRadius: 999,
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.22,
    shadowRadius: 16,
    elevation: 5,
  },
  startButtonHover: {
    backgroundColor: "#1d4ed8",
  },
  startButtonPressed: {
    backgroundColor: "#1e40af",
    transform: [{ scale: 0.98 }],
  },
  startButtonText: {
    color: "white",
    fontSize: 20,
    fontWeight: "700",
  },
});

export default StartScreen;
