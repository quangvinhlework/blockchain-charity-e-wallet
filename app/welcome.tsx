import { useAuthContext } from '@/context/authContext';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Dimensions, ScrollView, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

const onboardingData = [
  {
    id: 1,
    title: 'Chào mừng đến với Charity Wallet',
    description: 'Nền tảng ví điện tử từ thiện đầu tiên tại Việt Nam, kết nối trái tim nhân ái với những hoàn cảnh khó khăn.',
    icon: 'wallet',
    color: '#3b82f6'
  },
  {
    id: 2,
    title: 'Quyên góp dễ dàng',
    description: 'Chỉ với vài thao tác đơn giản, bạn có thể đóng góp cho các chiến dịch từ thiện ý nghĩa.',
    icon: 'heart',
    color: '#ef4444'
  },
  {
    id: 3,
    title: 'Minh bạch và an toàn',
    description: 'Mọi giao dịch đều được ghi nhận trên blockchain, đảm bảo tính minh bạch và bảo mật tuyệt đối.',
    icon: 'shield-checkmark',
    color: '#10b981'
  }
];

export default function WelcomeScreen() {
  const { isAuthenticated, isLoading } = useAuthContext();
  const [currentIndex, setCurrentIndex] = useState(0);

  // Kiểm tra nếu user đã đăng nhập thì chuyển hướng
  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.replace('/(tabs)');
    }
  }, [isAuthenticated, isLoading]);


  const handleNext = () => {
    if (currentIndex < onboardingData.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handleSkip = () => {
    router.replace('/login');
  };

  const handleGetStarted = () => {
    router.replace('/signup');
  };

  const handleGoBack = () => {
    if(currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <View className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row justify-between items-center px-6 pt-12">
        <TouchableOpacity onPress={handleSkip}>
          <Text className="text-gray-600 font-medium">Bỏ qua</Text>
        </TouchableOpacity>
        
        <View className="flex-row space-x-2">
          {onboardingData.map((_, index) => (
            <View
              key={index}
              className={`w-2 h-2 rounded-full ${
                index === currentIndex ? 'bg-blue-600' : 'bg-gray-300'
              }`}
            />
          ))}
        </View>
        
        <TouchableOpacity onPress={handleNext}>
          <Text className="text-blue-600 font-medium">
            {currentIndex === onboardingData.length - 1 ? '' : 'Tiếp theo'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <ScrollView 
        className="flex-1 px-6"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <View className="flex-1 justify-center items-center">
          {/* Icon */}
          <View 
            className="w-32 h-32 rounded-full items-center justify-center mb-8"
            style={{ backgroundColor: `${onboardingData[currentIndex].color}20` }}
          >
            <Ionicons 
              name={onboardingData[currentIndex].icon as any} 
              size={64} 
              color={onboardingData[currentIndex].color} 
            />
          </View>

          {/* Title */}
          <Text className="text-gray-800 text-3xl font-bold text-center mb-4 leading-tight">
            {onboardingData[currentIndex].title}
          </Text>

          {/* Description */}
          <Text className="text-gray-600 text-lg text-center leading-relaxed px-4">
            {onboardingData[currentIndex].description}
          </Text>
        </View>
      </ScrollView>

      {/* Bottom Actions */}
      <View className="px-6 pb-8">
        {currentIndex === onboardingData.length - 1 ? (
          <View className="space-y-4">
            <Button
              title="Bắt đầu ngay"
              onPress={handleGetStarted}
              variant="primary"
              size="large"
            />
            <Button
              title="Đã có tài khoản? Đăng nhập"
              onPress={() => router.replace('/login')}
              variant="outline"
              size="large"
            />
          </View>
        ) : (
          <View className="flex-row space-x-4">
            <Button
              title="Bỏ qua"
              onPress={handleSkip}
              variant="outline"
              size="large"
              className="flex-1"
            />
            <Button
              title="Tiếp theo"
              onPress={handleNext}
              variant="primary"
              size="large"
              className="flex-1"
            />
          </View>
        )}
      </View>
    </View>
  );
}

// Simple Button component for this screen
function Button({ 
  title, 
  onPress, 
  variant = 'primary', 
  size = 'medium',
  className = ''
}: {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'outline';
  size?: 'small' | 'medium' | 'large';
  className?: string;
}) {
  const getButtonStyle = () => {
    const baseStyle = 'rounded-xl font-semibold items-center justify-center';
    
    const sizeStyles = {
      small: 'px-4 py-2',
      medium: 'px-6 py-3',
      large: 'px-6 py-4'
    };
    
    const variantStyles = {
      primary: 'bg-blue-600',
      outline: 'bg-transparent border-2 border-blue-600'
    };
    
    return `${baseStyle} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;
  };
  
  const getTextStyle = () => {
    const variantTextStyles = {
      primary: 'text-white',
      outline: 'text-blue-600'
    };
    
    return `font-semibold ${variantTextStyles[variant]}`;
  };

  return (
    <TouchableOpacity className={getButtonStyle()} onPress={onPress}>
      <Text className={getTextStyle()}>{title}</Text>
    </TouchableOpacity>
  );
}
