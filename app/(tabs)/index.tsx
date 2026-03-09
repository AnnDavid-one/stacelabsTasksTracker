import { FilterTab } from "@/components/FilterTab";
import TaskItem, { Task } from "@/components/TaskItem";
import { COLORS } from "@/constants/colors";
import styles from "@/styles/globalStyles";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useCallback, useEffect, useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

type FilterType = "All" | "Active" | "Completed";

const STORAGE_KEY = "@task_tracker_tasks";

// ─── Main App ─────────────────────────────────────────────────────────────────

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [inputText, setInputText] = useState("");
  const [filter, setFilter] = useState<FilterType>("All");
  const [isLoading, setIsLoading] = useState(true);
  const [inputError, setInputError] = useState(false);

  // Load tasks from storage on mount
  useEffect(() => {
    loadTasks();
  }, []);

  // Persist tasks whenever they change
  useEffect(() => {
    if (!isLoading) {
      saveTasks(tasks).catch((err) =>
        console.error("Failed to save tasks:", err),
      );
    }
  }, [tasks, isLoading]);

  const loadTasks = async () => {
    // Skip AsyncStorage calls in non-native environments (web, etc.)
    if (Platform.OS === "web") {
      setIsLoading(false);
      return;
    }
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        setTasks(JSON.parse(stored));
      }
    } catch (error) {
      // Silently handle storage errors in native environments
    } finally {
      setIsLoading(false);
    }
  };

  const saveTasks = async (taskList: Task[]) => {
    // Skip AsyncStorage calls in non-native environments (web, etc.)
    if (Platform.OS === "web") {
      return;
    }
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(taskList));
    } catch (error) {
      // Silently handle storage errors in native environments
    }
  };

  const addTask = useCallback(() => {
    const trimmed = inputText.trim();
    if (!trimmed) {
      setInputError(true);
      setTimeout(() => setInputError(false), 800);
      return;
    }

    const newTask: Task = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      text: trimmed,
      completed: false,
      createdAt: Date.now(),
    };

    setTasks((prev) => [newTask, ...prev]);
    setInputText("");
    setInputError(false);
  }, [inputText]);

  const toggleTask = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Derived counts
  const counts = {
    All: tasks.length,
    Active: tasks.filter((t) => !t.completed).length,
    Completed: tasks.filter((t) => t.completed).length,
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "Active") return !task.completed;
    if (filter === "Completed") return task.completed;
    return true;
  });

  const completionPercent =
    tasks.length > 0 ? Math.round((counts.Completed / tasks.length) * 100) : 0;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
      >
        <View style={styles.container}>
          {/* ── Header ── */}
          <View style={styles.header}>
            <View>
              <Text style={styles.headerTitle}>My Tasks</Text>
              <Text style={styles.headerSubtitle}>
                {counts.Completed} of {counts.All} completed
              </Text>
            </View>
            {/* Progress ring indicator */}
            <View style={styles.progressContainer}>
              <Text style={styles.progressText}>{completionPercent}%</Text>
            </View>
          </View>

          {/* ── Progress Bar ── */}
          {tasks.length > 0 && (
            <View style={styles.progressBarTrack}>
              <View
                style={[
                  styles.progressBarFill,
                  { width: `${completionPercent}%` as any },
                ]}
              />
            </View>
          )}

          {/* ── Input ── */}
          <View style={[styles.inputRow, inputError && styles.inputRowError]}>
            <TextInput
              style={styles.input}
              placeholder="Add a new task..."
              placeholderTextColor={COLORS.textMuted}
              value={inputText}
              onChangeText={(text) => {
                setInputText(text);
                if (inputError) setInputError(false);
              }}
              onSubmitEditing={addTask}
              returnKeyType="done"
              maxLength={200}
            />
            <TouchableOpacity
              style={styles.addButton}
              onPress={addTask}
              activeOpacity={0.85}
            >
              <Ionicons name="add" size={22} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
          {inputError && (
            <Text style={styles.errorText}>Please enter a task first.</Text>
          )}

          {/* ── Filters ── */}
          <View style={styles.filterRow}>
            {(["All", "Active", "Completed"] as FilterType[]).map((f) => (
              <FilterTab
                key={f}
                label={f}
                active={filter === f}
                count={counts[f]}
                onPress={() => setFilter(f)}
              />
            ))}
          </View>

          {/* ── Task List ── */}
          <FlatList
            data={filteredTasks}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TaskItem
                task={item}
                onToggle={toggleTask}
                onDelete={deleteTask}
              />
            )}
            contentContainerStyle={[
              styles.listContent,
              filteredTasks.length === 0 && styles.listEmpty,
            ]}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <View style={styles.emptyState}>
                <View style={styles.emptyIconWrapper}>
                  <Ionicons
                    name="checkmark-circle"
                    size={40}
                    color={COLORS.primary}
                  />
                  {/* <Check */}
                </View>
                <Text style={styles.emptyTitle}>
                  {filter === "Completed"
                    ? "No completed tasks yet"
                    : filter === "Active"
                      ? "No active tasks"
                      : "No tasks yet"}
                </Text>
                <Text style={styles.emptySubtitle}>
                  {filter === "All"
                    ? "Add your first task above to get started."
                    : `Switch to 'All' to see all your tasks.`}
                </Text>
              </View>
            }
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
