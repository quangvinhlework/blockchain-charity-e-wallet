import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  className?: string;
}

export default function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  className = ''
}: ButtonProps) {
  const getButtonStyle = () => {
    const baseStyle = 'rounded-xl font-semibold items-center justify-center';
    
    // Size styles
    const sizeStyles = {
      small: 'px-4 py-2',
      medium: 'px-6 py-3',
      large: 'px-8 py-4'
    };
    
    // Variant styles
    const variantStyles = {
      primary: 'bg-blue-600',
      secondary: 'bg-gray-600',
      outline: 'bg-transparent border-2 border-blue-600'
    };
    
    return `${baseStyle} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;
  };
  
  const getTextStyle = () => {
    const baseTextStyle = 'font-semibold';
    
    const variantTextStyles = {
      primary: 'text-white',
      secondary: 'text-white',
      outline: 'text-blue-600'
    };
    
    return `${baseTextStyle} ${variantTextStyles[variant]}`;
  };

  return (
    <TouchableOpacity
      className={`${getButtonStyle()} ${disabled ? 'opacity-50' : ''}`}
      onPress={onPress}
      disabled={disabled || loading}
    >
      {loading ? (
        <View className="flex-row items-center">
          <View className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
          <Text className={getTextStyle()}>Đang xử lý...</Text>
        </View>
      ) : (
        <Text className={getTextStyle()}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}
