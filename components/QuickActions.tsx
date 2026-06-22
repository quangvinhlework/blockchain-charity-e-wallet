import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { quickActions } from '../types';

interface QuickActionsProps {
  actions: quickActions[];
}

export default function QuickActions({ actions }: QuickActionsProps) {
  return (
    <View className="px-4 py-6">
      <Text className="text-gray-800 text-xl font-bold mb-4">Thao tác nhanh</Text>
      <View className="flex-row justify-between">
        {actions.map((action, index) => (
          <TouchableOpacity
            key={action.id}
            className={`bg-white p-4 rounded-2xl flex-1 items-center shadow-sm ${
              index < actions.length - 1 ? 'mr-3' : ''
            }`}
            onPress={action.onPress}
          >
            <View 
              className="p-3 rounded-full mb-2"
              style={{ backgroundColor: action.bgColor }}
            >
              <Ionicons name={action.icon} size={24} color={action.color} />
            </View>
            <Text className="text-gray-700 font-medium">{action.title}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}
