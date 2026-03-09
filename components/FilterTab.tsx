import styles from "@/styles/globalStyles";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

type FilterType = "All" | "Active" | "Completed";

interface Task {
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

interface FilterTabProps {
  label: FilterType;
  active: boolean;
  count: number;
  onPress: () => void;
}
export const FilterTab: React.FC<FilterTabProps> = ({
  label,
  active,
  count,
  onPress,
}) => (
  <TouchableOpacity
    style={[styles.filterTab, active && styles.filterTabActive]}
    onPress={onPress}
    activeOpacity={0.8}
  >
    <Text style={[styles.filterTabText, active && styles.filterTabTextActive]}>
      {label}
    </Text>
    <View style={[styles.filterBadge, active && styles.filterBadgeActive]}>
      <Text
        style={[styles.filterBadgeText, active && styles.filterBadgeTextActive]}
      >
        {count}
      </Text>
    </View>
  </TouchableOpacity>
);
