import { useAuthContext } from '@/context/authContext';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

interface ProtectedRouteProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export default function ProtectedRoute({ 
  children, 
  fallback 
}: ProtectedRouteProps) {
  const { isAuthenticated, isLoading } = useAuthContext();

  // Nếu đang loading, hiển thị fallback hoặc null
  if (isLoading) {
    return fallback || null;
  }

  // Nếu chưa đăng nhập, hiển thị màn hình yêu cầu đăng nhập
  if (!isAuthenticated) {
    return (
      <View className="flex-1 bg-white justify-center items-center px-6">
        <View className="items-center">
          {/* Icon */}
          <View className="bg-red-100 p-6 rounded-full mb-6">
            <Ionicons name="lock-closed" size={48} color="#ef4444" />
          </View>
          
          {/* Title */}
          <Text className="text-gray-800 text-2xl font-bold text-center mb-4">
            Truy cập bị từ chối
          </Text>
          
          {/* Message */}
          <Text className="text-gray-600 text-lg text-center mb-8 leading-relaxed">
            Bạn cần đăng nhập để truy cập tính năng này. Vui lòng đăng nhập hoặc tạo tài khoản mới.
          </Text>
          
          {/* Actions */}
          <View className="space-y-4 w-full">
            <TouchableOpacity 
              className="bg-blue-600 py-4 px-6 rounded-xl items-center"
              onPress={() => router.push('/login')}
            >
              <Text className="text-white font-semibold text-lg">Đăng nhập</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              className="bg-green-600 py-4 px-6 rounded-xl items-center"
              onPress={() => router.push('/signup')}
            >
              <Text className="text-white font-semibold text-lg">Tạo tài khoản</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              className="py-3 px-6 rounded-xl items-center"
              onPress={() => router.push('/welcome')}
            >
              <Text className="text-gray-600 font-medium">Về trang chủ</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }

  // Nếu đã đăng nhập, hiển thị children
  return <>{children}</>;
}
