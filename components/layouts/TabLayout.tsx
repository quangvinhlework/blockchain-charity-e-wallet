import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import BaseLayout from './BaseLayout';

interface TabLayoutProps {
  children: React.ReactNode;
  headerTitle?: string;
  headerSubtitle?: string;
  showBackButton?: boolean;
  onBackPress?: () => void;
  headerIcon?: keyof typeof Ionicons.glyphMap;
  headerBackgroundColor?: string;
}

export default function TabLayout({
  children,
  headerTitle = "Charity Wallet",
  headerSubtitle,
  showBackButton = false,
  onBackPress,
  headerIcon = "wallet",
  headerBackgroundColor = "bg-blue-600"
}: TabLayoutProps) {
  return (
    <BaseLayout
      showHeader={true}
      headerTitle={headerTitle}
      headerSubtitle={headerSubtitle}
      showBackButton={showBackButton}
      onBackPress={onBackPress}
      headerIcon={headerIcon}
      headerIconColor="white"
      headerBackgroundColor={headerBackgroundColor}
    >
      {children}
    </BaseLayout>
  );
}
