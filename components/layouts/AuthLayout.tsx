import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import BaseLayout from './BaseLayout';

interface AuthLayoutProps {
  children: React.ReactNode;
  headerTitle?: string;
  headerSubtitle?: string;
  showBackButton?: boolean;
  onBackPress?: () => void;
  headerIcon?: keyof typeof Ionicons.glyphMap;
  headerBackgroundColor?: string;
}

export default function AuthLayout({
  children,
  headerTitle = "Charity Wallet",
  headerSubtitle = "Login to continue using the charity wallet",
  showBackButton = true,
  onBackPress,
  headerIcon = "wallet",
  headerBackgroundColor = "bg-blue-600"
}: AuthLayoutProps) {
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
