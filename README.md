# Task Tracker Pro

A production-ready task management application built with React Native and Expo. Task Tracker demonstrates modern mobile development best practices with a modular, scalable architecture suitable for enterprise-level applications.

---

## 📱 Project Overview & Stack

Task Tracker Pro is a single-screen task management application built with:

- **Framework**: React Native with Expo
- **Language**: TypeScript for type-safe development
- **Navigation**: Expo Router (file-based routing)
- **Icons**: Expo Vector Icons (Ionicons)
- **Storage**: @react-native-async-storage/async-storage
- **Architecture**: Modular component-based structure with separation of concerns

This project was refactored from a single-file implementation into a professional, modular architecture to demonstrate scalability and maintainability—key qualities for senior-level development roles.

---

## ✨ Features

### Task Management

- **Full CRUD Operations** — Create, read, update, and delete tasks with intuitive interactions
- **Task Completion** — Toggle task completion status with visual feedback via Ionicons
- **Input Validation** — Robust validation prevents empty task submissions with immediate error feedback

### Filtering & Organization

- **Status Filtering** — Filter tasks by status: All, Active, or Completed
- **Real-time Counts** — Badge indicators show task counts per filter category
- **Dynamic Subtitle** — Header displays completion progress in real-time

### Progress Visualization

- **Progress Bar** — Horizontal bar showing overall completion percentage
- **Percentage Ring** — Circular indicator in header displaying completion rate
- **Visual Feedback** — Completed tasks display with strikethrough styling and reduced opacity

### Animations

- **Entry Animations** — Tasks animate in with fade and scale effects using React Native's Animated API
- **Interactive Feedback** — Touch feedback on all interactive elements

---

## 🎨 Design System

The application implements a centralized design system for consistency and maintainability:

### Color Palette ([`constants/colors.ts`](constants/colors.ts))

All colors are abstracted into a centralized `COLORS` object:

| Token           | Value     | Usage                        |
| --------------- | --------- | ---------------------------- |
| `background`    | `#F8FAFC` | Off-white page background    |
| `surface`       | `#FFFFFF` | Card and input backgrounds   |
| `primary`       | `#4F46E5` | Primary actions (Indigo-600) |
| `primaryLight`  | `#EEF2FF` | Primary backgrounds          |
| `text`          | `#0F172A` | Primary text (Slate-900)     |
| `textSecondary` | `#64748B` | Secondary text               |
| `textMuted`     | `#94A3B8` | Placeholder and muted text   |
| `border`        | `#E2E8F0` | Border and dividers          |
| `danger`        | `#EF4444` | Delete and error states      |
| `success`       | `#10B981` | Success indicators           |

### Global Styles ([`styles/globalStyles.ts`](styles/globalStyles.ts))

All reusable styles are centralized in a single stylesheet object, providing:

- Consistent spacing and typography
- Reusable component styles
- Shadow and elevation tokens
- Responsive layout patterns

---

## 🏗️ Architectural Decisions

### Code Quality

#### TypeScript

TypeScript is used throughout the project for:

- **Type Safety** — Compile-time error detection prevents runtime bugs
- **Interface Definitions** — Explicit `Task` interface with `id`, `text`, `completed`, and `createdAt` properties
- **Prop Type Safety** — All component props are explicitly typed

#### React Hooks Optimization

The application demonstrates proficiency with React Hooks:

- **[`useState`](<app/(tabs)/index.tsx:27>)** — Manages tasks, input text, filter state, loading state, and error state
- **[`useEffect`](<app/(tabs)/index.tsx:34>)** — Handles data loading on mount and task persistence on changes
- **[`useCallback`](<app/(tabs)/index.tsx:77>)** — Memoizes `addTask`, `toggleTask`, and `deleteTask` to prevent unnecessary re-renders

### Expo Router

The app uses Expo Router's file-based routing for:

- **Declarative Navigation** — Routes defined by file structure in the `app/` directory
- **Native Performance** — Deep linking and native navigation transitions
- **Scalability** — Easy to add new screens without configuration

### Separation of Concerns

The refactored architecture separates:

- **Components** ([`components/`](components/)) — Reusable UI components (`TaskItem`, `FilterTab`)
- **Constants** ([`constants/`](constants/)) — Color tokens and theme configuration
- **Styles** ([`styles/`](styles/)) — Global styling rules
- **Hooks** ([`hooks/`](hooks/)) — Custom React hooks for theming
- **App Logic** ([`app/`](app/)) — Screen implementations and routing

---

## 💾 UI States

The application handles various UI states professionally:

### Empty States

- **No Tasks** — Friendly illustration with "No tasks yet" message
- **No Active Tasks** — Contextual message when filter shows no active tasks
- **No Completed Tasks** — Encouraging message prompting users to complete tasks
- Implemented via [`FlatList`'s `ListEmptyComponent`](<app/(tabs)/index.tsx:214>)

### Input Validation

- **Error State** — Input border turns red (`#EF4444`) when submission attempted with empty text
- **Error Message** — "Please enter a task first." appears below input
- **Auto-clear** — Error state clears after 800ms or on text input
- **Visual Feedback** — Button press triggers error state if input is empty

### Persistence States

- **Loading State** — `isLoading` state prevents premature saving
- **Load on Mount** — Tasks loaded from AsyncStorage in `useEffect`
- **Auto-save** — Tasks persist automatically whenever the `tasks` array changes
- **Error Handling** — Silent failure for storage errors to maintain UX

---

## 📦 Data Persistence

### AsyncStorage Implementation

The app uses `@react-native-async-storage/async-storage` for local data retention:

```typescript
const STORAGE_KEY = "@task_tracker_tasks";
```

- **Load** — Tasks retrieved on app mount via `AsyncStorage.getItem()`
- **Save** — Tasks persisted via `AsyncStorage.setItem()` with JSON serialization
- **Platform Safety** — Graceful handling for non-native environments (web)

AsyncStorage was chosen because:

- No backend required — fully offline-capable
- Simple API — key-value storage without database complexity
- Expo Native Module — works out of the box without native configuration
- Appropriate Scope — perfect for storing structured task data

---

## 🚀 Installation & Setup

### Prerequisites

- Node.js (v18+)
- npm or yarn
- Expo CLI
- Expo Go app (iOS/Android) or emulator/simulator

### Steps

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start development server**

   ```bash
   npx expo start
   ```

3. **Run on platform of choice**
   - Press `i` — iOS Simulator
   - Press `a` — Android Emulator
   - Scan QR — Expo Go on physical device

---

## 📁 Folder Structure

```
TaskTracker/
├── app/                          # Expo Router file-based routing
│   ├── _layout.tsx              # Root layout configuration
│   ├── modal.tsx                # Modal route handler
│   └── (tabs)/                  # Tab-based navigation group
│       ├── _layout.tsx          # Tab navigation layout
│       ├── index.tsx            # Main task list screen
│       └── explore.tsx          # Additional tab (template)
├── assets/                      # Static assets
│   └── images/                  # App icons and splash screens
├── components/                  # Reusable UI components
│   ├── FilterTab.tsx           # Filter tab component
│   ├── TaskItem.tsx            # Task card component
│   ├── SafeScreen.jsx          # Safe area wrapper
│   ├── hello-wave.tsx          # Template component
│   ├── haptic-tab.tsx          # Template component
│   ├── parallax-scroll-view.tsx # Template component
│   ├── external-link.tsx       # Template component
│   ├── themed-text.tsx         # Theme-aware text
│   ├── themed-view.tsx         # Theme-aware view
│   └── ui/                     # UI primitives
│       └── collapsible.tsx     # Collapsible component
├── constants/                   # Application constants
│   ├── colors.ts               # Centralized color palette
│   └── theme.ts                # Theme configuration
├── hooks/                       # Custom React hooks
│   ├── use-color-scheme.ts     # Color scheme detection
│   ├── use-color-scheme.web.ts # Web color scheme
│   └── use-theme-color.ts      # Theme color hook
├── styles/                      # Global styling
│   └── globalStyles.ts         # Centralized stylesheet
├── package.json                 # Dependencies and scripts
├── tsconfig.json               # TypeScript configuration
├── app.json                    # Expo configuration
└── eslint.config.js            # ESLint configuration
```

## 📄 License

This project is developed for demonstration purposes as part of a technical assessment.

---

Built with ❤️ using React Native & Expo
