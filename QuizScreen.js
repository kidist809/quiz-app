import { useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { questions } from "../data/questions";

const QuizScreen = ({ onFinish }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]);
  const [remainingSeconds, setRemainingSeconds] = useState(60);

  const currentQuestion = questions[currentIndex];

  useEffect(() => {
    setRemainingSeconds(60);
    setSelectedIndex(null);
    setShowFeedback(false);
  }, [currentIndex]);

  useEffect(() => {
    if (showFeedback) return;

    const timer = setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentIndex, showFeedback]);

  const handleTimeout = () => {
    if (showFeedback) return;
    const updatedAnswers = [
      ...userAnswers,
      { questionIndex: currentIndex, selected: null },
    ];

    setShowFeedback(true);
    setSelectedIndex(null);
    setUserAnswers(updatedAnswers);

    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        setCurrentIndex((prev) => prev + 1);
      } else {
        onFinish(score, updatedAnswers);
      }
    }, 1400);
  };

  const handleSelect = (index) => {
    if (showFeedback) return;

    setSelectedIndex(index);
    setShowFeedback(true);

    const isCorrect = index === currentQuestion.correctIndex;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    setUserAnswers((prev) => [
      ...prev,
      { questionIndex: currentIndex, selected: index },
    ]);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      onFinish(score, userAnswers);
    }
  };

  const isCorrect = selectedIndex === currentQuestion.correctIndex;
  const feedbackText =
    selectedIndex === null
      ? `⏱️ Time's up! The correct answer is: ${currentQuestion.options[currentQuestion.correctIndex]}`
      : isCorrect
        ? "✅ Correct!"
        : `❌ Wrong. The correct answer is: ${currentQuestion.options[currentQuestion.correctIndex]}`;

  const timerWidth = `${Math.max((remainingSeconds / 60) * 100, 0)}%`;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.progress}>
        <Text style={styles.progressText}>
          Question {currentIndex + 1} of {questions.length}
        </Text>
        <Text style={styles.scoreText}>Score: {score}</Text>
      </View>

      <View style={styles.timerCard}>
        <Text style={styles.timerLabel}>Time left</Text>
        <Text style={styles.timerValue}>{remainingSeconds}s</Text>
        <View style={styles.timerBarBackground}>
          <View style={[styles.timerBarFill, { width: timerWidth }]} />
        </View>
      </View>

      <Text style={styles.question}>{currentQuestion.question}</Text>
      <Text style={styles.subtitle}>Choose the best answer carefully.</Text>

      <View style={styles.optionsContainer}>
        {currentQuestion.options.map((option, index) => {
          let bgColor = "#182a4f";
          let textColor = "#eef2ff";
          if (showFeedback) {
            if (index === currentQuestion.correctIndex) bgColor = "#16a34a";
            else if (index === selectedIndex) bgColor = "#dc2626";
          }

          return (
            <Pressable
              key={index}
              style={({ hovered, pressed }) => [
                styles.option,
                { backgroundColor: bgColor },
                hovered && !showFeedback && styles.optionHover,
                pressed && styles.optionPressed,
              ]}
              onPress={() => handleSelect(index)}
              disabled={showFeedback}
            >
              <Text style={[styles.optionText, { color: textColor }]}>
                {String.fromCharCode(65 + index)}. {option}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {showFeedback && (
        <View style={styles.feedback}>
          <Text style={styles.feedbackText}>{feedbackText}</Text>
        </View>
      )}

      {showFeedback && (
        <Pressable
          style={({ hovered, pressed }) => [
            styles.nextButton,
            hovered && styles.nextButtonHover,
            pressed && styles.nextButtonPressed,
          ]}
          onPress={handleNext}
        >
          <Text style={styles.nextButtonText}>
            {currentIndex < questions.length - 1
              ? "Next Question →"
              : "See Results"}
          </Text>
        </Pressable>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 24,
    backgroundColor: "#08112f",
  },
  progress: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  progressText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#67e8f9",
  },
  scoreText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#f8fafc",
  },
  timerCard: {
    marginBottom: 26,
    padding: 18,
    borderRadius: 20,
    backgroundColor: "#0f172a",
    borderWidth: 1,
    borderColor: "#334155",
  },
  timerLabel: {
    color: "#94a3b8",
    fontSize: 14,
    marginBottom: 6,
  },
  timerValue: {
    color: "#7dd3fc",
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 10,
  },
  timerBarBackground: {
    width: 260,
    height: 10,
    borderRadius: 6,
    backgroundColor: "#1e293b",
    overflow: "hidden",
  },
  timerBarFill: {
    height: "100%",
    backgroundColor: "#38bdf8",
  },
  question: {
    fontSize: 26,
    fontWeight: "800",
    marginBottom: 8,
    color: "#eff6ff",
    lineHeight: 36,
  },
  subtitle: {
    fontSize: 16,
    color: "#94a3b8",
    marginBottom: 24,
  },
  optionsContainer: {
    gap: 14,
    marginBottom: 30,
  },
  option: {
    padding: 20,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#334155",
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 4,
  },
  optionHover: {
    transform: [{ scale: 1.01 }],
    borderColor: "#60a5fa",
  },
  optionPressed: {
    transform: [{ scale: 0.99 }],
  },
  optionText: {
    fontSize: 18,
    fontWeight: "600",
  },
  feedback: {
    padding: 18,
    backgroundColor: "#0f172a",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#334155",
    marginBottom: 20,
  },
  feedbackText: {
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
    color: "#e2e8f0",
  },
  nextButton: {
    backgroundColor: "#2563eb",
    padding: 18,
    borderRadius: 999,
    alignItems: "center",
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.22,
    shadowRadius: 16,
    elevation: 5,
  },
  nextButtonHover: {
    backgroundColor: "#1d4ed8",
  },
  nextButtonPressed: {
    backgroundColor: "#1e40af",
    transform: [{ scale: 0.98 }],
  },
  nextButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
  },
});

export default QuizScreen;
