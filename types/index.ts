import { Ionicons } from '@expo/vector-icons';

export interface quickActions {
  id: string;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  bgColor: string;
  onPress: () => void;
}

// Re-export auth types
export * from './auth';

