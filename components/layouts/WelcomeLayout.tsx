import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import BaseLayout from './BaseLayout';

interface WelcomeLayoutProps {
  children: React.ReactNode;
  headerTitle?: string;
  headerSubtitle?: string;
  showBackButton?: boolean;
  onBackPress?: () => void;
  headerIcon?: keyof typeof Ionicons.glyphMap;
  headerBackgroundColor?: string;
  showSkipButton?: boolean;
  onSkipPress?: () => void;
  skipButtonText?: string;
  showNextButton?: boolean;
  onNextPress?: () => void;
  nextButtonText?: string;
  showProgressDots?: boolean;
  currentStep?: number;
  totalSteps?: number;
}

export default function WelcomeLayout({
  children,
  headerTitle = "Charity Wallet",
  headerSubtitle,
  showBackButton = false,
  onBackPress,
  headerIcon = "wallet",
  headerBackgroundColor = "bg-blue-600",
  showSkipButton = false,
  onSkipPress,
  skipButtonText = "Skip",
  showNextButton = false,
  onNextPress,
  nextButtonText = "Next",
  showProgressDots = false,
  currentStep = 0,
  totalSteps = 1
}: WelcomeLayoutProps) {
  return (
    <BaseLayout
      showHeader={false}
    >
      {/* Custom Header for Welcome/Onboarding */}
      <View className="flex-row justify-between items-center px-6 pt-12">
        {showSkipButton && onSkipPress && (
          <TouchableOpacity onPress={onSkipPress}>
            <Text className="text-gray-600 font-medium">{skipButtonText}</Text>
          </TouchableOpacity>
        )}
        
        {showProgressDots && (
          <View className="flex-row space-x-2">
            {Array.from({ length: totalSteps }).map((_, index) => (
              <View
                key={index}
                className={`w-2 h-2 rounded-full ${
                  index === currentStep ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              />
            ))}
          </View>
        )}
        
        {showNextButton && onNextPress && (
          <TouchableOpacity onPress={onNextPress}>
            <Text className="text-blue-600 font-medium">
              {nextButtonText}
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Main Content */}
      {children}
    </BaseLayout>
  );
}
