import { COLORS } from "@/constants/colors";
import styles from "@/styles/globalStyles";
import { Ionicons } from "@expo/vector-icons";
import React, { useEffect } from "react";
import { Alert, Animated, Text, TouchableOpacity, View } from "react-native";


export interface Task {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
}

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle, onDelete }) => {
  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  const scaleAnim = React.useRef(new Animated.Value(0.95)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleDelete = () => {
    Alert.alert("Delete Task", "Are you sure you want to delete this task?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => onDelete(task.id),
      },
    ]);
  };

  return (
    <Animated.View
      style={[
        styles.taskCard,
        { opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
      ]}
    >
      <TouchableOpacity
        style={styles.taskToggle}
        onPress={() => onToggle(task.id)}
        activeOpacity={0.7}
      >
        {task.completed ? (
          <Ionicons name="checkmark-circle" size={24} color={COLORS.primary} />
        ) : (
          <Ionicons name="ellipse-outline" size={24} color={COLORS.textMuted} />
        )}
      </TouchableOpacity>

      <Text
        style={[styles.taskText, task.completed && styles.taskTextCompleted]}
        numberOfLines={3}
      >
        {task.text}
      </Text>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={handleDelete}
        activeOpacity={0.7}
      >
        <View style={styles.deleteButtonInner}>
          <Ionicons name="trash-outline" size={16} color={COLORS.danger} />
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

export default TaskItem;
