import { useAuthContext } from '@/context/authContext';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

interface AuthStatusProps {
  showUserInfo?: boolean;
  showLogout?: boolean;
  className?: string;
}

export default function AuthStatus({ 
  showUserInfo = true, 
  showLogout = true,
  className = ''
}: AuthStatusProps) {
  const { isAuthenticated, userInfo, logout, isLoading } = useAuthContext();

  if (isLoading) {
    return (
      <View className={`flex-row items-center ${className}`}>
        <View className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mr-2" />
        <Text className="text-gray-500 text-sm">Đang kiểm tra...</Text>
      </View>
    );
  }

  if (!isAuthenticated) {
    return (
      <View className={`flex-row items-center ${className}`}>
        <Ionicons name="person-circle-outline" size={20} color="#6b7280" />
        <Text className="text-gray-500 text-sm ml-2">Chưa đăng nhập</Text>
      </View>
    );
  }

  return (
    <View className={`flex-row items-center justify-between ${className}`}>
      {showUserInfo && (
        <View className="flex-row items-center">
          <Ionicons name="person-circle" size={20} color="#3b82f6" />
          <Text className="text-gray-700 text-sm ml-2 font-medium">
            {userInfo.name || userInfo.username}
          </Text>
        </View>
      )}
      
      {showLogout && (
        <TouchableOpacity 
          onPress={logout}
          className="flex-row items-center ml-4"
        >
          <Ionicons name="log-out-outline" size={18} color="#ef4444" />
          <Text className="text-red-500 text-sm ml-1">Đăng xuất</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
