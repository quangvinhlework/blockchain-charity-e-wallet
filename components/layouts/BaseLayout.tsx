import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

interface BaseLayoutProps {
  children: React.ReactNode;
  showHeader?: boolean;
  headerTitle?: string;
  headerSubtitle?: string;
  showBackButton?: boolean;
  onBackPress?: () => void;
  headerIcon?: keyof typeof Ionicons.glyphMap;
  headerIconColor?: string;
  headerBackgroundColor?: string;
}

export default function BaseLayout({
  children,
  showHeader = true,
  headerTitle = "Charity Wallet",
  headerSubtitle,
  showBackButton = false,
  onBackPress,
  headerIcon = "wallet",
  headerIconColor = "white",
  headerBackgroundColor = "bg-blue-600"
}: BaseLayoutProps) {
  const handleBackPress = () => {
    if (onBackPress) {
      onBackPress();
    } else {
      router.back();
    }
  };

  return (
    <View className="flex-1 bg-gray-50">
      {showHeader && (
        <View className={`${headerBackgroundColor} pt-12 pb-8 px-6`}>
          {showBackButton && (
            <TouchableOpacity 
              className="absolute top-12 left-6 z-10"
              onPress={handleBackPress}
            >
              <Ionicons name="arrow-back" size={24} color="white" />
            </TouchableOpacity>
          )}
          
          <View className="items-center mt-8">
            <View className="bg-white/20 p-4 rounded-full mb-4">
              <Ionicons name={headerIcon} size={48} color={headerIconColor} />
            </View>
            <Text className="text-white text-2xl font-bold mb-2">{headerTitle}</Text>
            {headerSubtitle && (
              <Text className="text-blue-100 text-center">
                {headerSubtitle}
              </Text>
            )}
          </View>
        </View>
      )}
      
      {children}
    </View>
  );
}
