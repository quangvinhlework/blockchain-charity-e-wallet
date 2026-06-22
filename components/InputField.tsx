import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TextInput, View } from 'react-native';

interface InputFieldProps {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  icon?: keyof typeof Ionicons.glyphMap;
  error?: string;
  keyboardType?: 'default' | 'numeric' | 'email-address' | 'phone-pad';
  autoFocus?: boolean;
  multiline?: boolean;
  numberOfLines?: number;
}

export default function InputField({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  icon,
  error,
  keyboardType = 'default',
  autoFocus = false,
  multiline = false,
  numberOfLines = 1
}: InputFieldProps) {
  return (
    <View className="mb-4">
      <Text className="text-gray-700 font-medium mb-2">{label}</Text>
      <View className="relative">
        {icon && (
          <View className="absolute left-3 top-3 z-10">
            <Ionicons name={icon} size={20} color="#6b7280" />
          </View>
        )}
        <TextInput
          className={`bg-white border rounded-xl px-4 py-3 text-gray-800 ${
            icon ? 'pl-12' : ''
          } ${error ? 'border-red-500' : 'border-gray-200'}`}
          placeholder={placeholder}
          placeholderTextColor="#9ca3af"
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry}
          autoCapitalize="none"
          keyboardType={keyboardType}
          autoFocus={autoFocus}
          multiline={multiline}
          numberOfLines={numberOfLines}
        />
      </View>
      {error && (
        <Text className="text-red-500 text-sm mt-1">{error}</Text>
      )}
    </View>
  );
}
