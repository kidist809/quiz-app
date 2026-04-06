import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { questions } from "../data/questions";

const ResultsScreen = ({ score, userAnswers, onRestart }) => {
  const percentage = Math.round((score / questions.length) * 100);

  let emoji = "📐";
  let message = "Keep practicing!";
  if (percentage >= 80) {
    emoji = "🎉";
    message = "Excellent work!";
  } else if (percentage >= 60) {
    emoji = "👏";
    message = "Good job!";
  } else if (percentage >= 40) {
    emoji = "👍";
    message = "Not bad!";
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.emoji}>{emoji}</Text>
      <Text style={styles.title}>Quiz Complete!</Text>
      <Text style={styles.scoreText}>
        {score} / {questions.length}
      </Text>
      <Text style={styles.percentage}>{percentage}%</Text>
      <Text style={styles.message}>{message}</Text>

      <View style={styles.reviewContainer}>
        <Text style={styles.reviewTitle}>Your Answers Review:</Text>

        {questions.map((q, index) => {
          const userAnswer = userAnswers.find((a) => a.questionIndex === index);
          const userAnsIndex = userAnswer?.selected;
          const isCorrect = userAnsIndex === q.correctIndex;

          return (
            <View
              key={index}
              style={[
                styles.reviewItem,
                isCorrect ? styles.correctItem : styles.incorrectItem,
              ]}
            >
              <Text style={styles.reviewQuestion}>{q.question}</Text>
              <Text style={styles.reviewAnswer}>
                Your answer:{" "}
                {userAnsIndex !== undefined
                  ? q.options[userAnsIndex]
                  : "Not answered"}
              </Text>
              {!isCorrect && userAnsIndex !== undefined && (
                <Text style={styles.correctAnswerText}>
                  Correct answer: {q.options[q.correctIndex]}
                </Text>
              )}
            </View>
          );
        })}
      </View>

      <Pressable
        style={({ hovered, pressed }) => [
          styles.restartButton,
          hovered && styles.restartButtonHover,
          pressed && styles.restartButtonPressed,
        ]}
        onPress={onRestart}
      >
        <Text style={styles.restartButtonText}>Restart Quiz</Text>
      </Pressable>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 24,
    alignItems: "center",
    backgroundColor: "#08112f",
  },
  emoji: { fontSize: 78, marginBottom: 12 },
  title: {
    fontSize: 34,
    fontWeight: "900",
    color: "#e0f2fe",
    marginBottom: 10,
  },
  scoreText: {
    fontSize: 48,
    fontWeight: "700",
    color: "#7dd3fc",
  },
  percentage: {
    fontSize: 28,
    color: "#94a3b8",
    marginBottom: 10,
  },
  message: {
    fontSize: 20,
    color: "#cbd5e1",
    marginBottom: 36,
    textAlign: "center",
  },
  reviewContainer: { width: "100%", marginBottom: 30 },
  reviewTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#e2e8f0",
    marginBottom: 16,
  },
  reviewItem: {
    padding: 18,
    borderRadius: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#1e293b",
  },
  correctItem: { backgroundColor: "#0f172a" },
  incorrectItem: { backgroundColor: "#111827" },
  reviewQuestion: {
    fontWeight: "700",
    color: "#f8fafc",
    marginBottom: 8,
  },
  reviewAnswer: { fontSize: 16, color: "#94a3b8" },
  correctAnswerText: {
    fontSize: 16,
    color: "#34d399",
    marginTop: 6,
  },
  restartButton: {
    backgroundColor: "#2563eb",
    paddingVertical: 16,
    paddingHorizontal: 44,
    borderRadius: 999,
    width: "100%",
    alignItems: "center",
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.22,
    shadowRadius: 16,
    elevation: 5,
  },
  restartButtonHover: {
    backgroundColor: "#1d4ed8",
  },
  restartButtonPressed: {
    backgroundColor: "#1e40af",
    transform: [{ scale: 0.98 }],
  },
  restartButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
  },
});

export default ResultsScreen;
