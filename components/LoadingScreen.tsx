import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';

interface LoadingScreenProps {
  message?: string;
}

export default function LoadingScreen({ message = 'Đang tải...' }: LoadingScreenProps) {
  return (
    <View className="flex-1 bg-white justify-center items-center">
      <View className="items-center">
        {/* Logo */}
        <View className="bg-blue-600 p-6 rounded-full mb-6">
          <Ionicons name="wallet" size={48} color="white" />
        </View>
        
        {/* Loading Indicator */}
        <ActivityIndicator size="large" color="#3b82f6" className="mb-4" />
        
        {/* Message */}
        <Text className="text-gray-600 text-lg font-medium text-center">
          {message}
        </Text>
        
        {/* Subtitle */}
        <Text className="text-gray-400 text-sm text-center mt-2">
          Charity Wallet
        </Text>
      </View>
    </View>
  );
}
