import { useAuthContext } from '@/context/authContext';
import { Ionicons } from '@expo/vector-icons';
import { Link, router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import Button from '../components/Button';
import InputField from '../components/InputField';
import { AuthLayout } from '../components/layouts';

export default function LoginScreen() {
  const { login, error, clearError, isLoading } = useAuthContext();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ username?: string; password?: string }>({});
  const [loginError, setLoginError] = useState<string | null>(null);

  // Clear context error when component mounts
  useEffect(() => {
    clearError();
    setLoginError(null);
  }, [clearError]);

  // Show error from context if exists
  useEffect(() => {
    if (error) {
      setLoginError(error);
      clearError();
    }
  }, [error, clearError]);

  const validateForm = () => {
    const newErrors: { username?: string; password?: string } = {};

    if (!username) {
      newErrors.username = 'Username is required';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    setLoginError(null); // Clear login error when user starts typing
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) return;

    try {
      setLoginError(null); // Clear previous errors
      const response = await login({ username, password });
      
      // Kiểm tra response để hiển thị lỗi nếu có
      if (response && response.code !== 200) {
        setLoginError(response.message || 'Failed to login.');
      }

      if(response && response.code === 200) {
        router.replace("/(tabs)");
      }
      
    } catch (error) {
      console.error('Login error:', error);
      setLoginError('Failed to login. Please try again.');
      router.replace("/login");
    }
  };

  const handleForgotPassword = () => {
    console.log('Forgot password pressed');
  };

  return (
    <AuthLayout
      headerTitle="Charity Wallet"
      headerSubtitle="Login to continue using the charity wallet"
      showBackButton={true}
    >
      {/* Login Form */}
      <ScrollView className="flex-1">
        <View className="px-6 py-8">
          <Text className="text-gray-800 text-2xl font-bold mb-6 text-center">
            Login
          </Text>

          {/* Error Message */}
          {loginError && (
            <View className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
              <View className="flex-row items-center">
                <Ionicons name="alert-circle" size={20} color="#ef4444" />
                <Text className="text-red-700 ml-2 flex-1 text-sm">
                  {loginError}
                </Text>
              </View>
            </View>
          )}

          <InputField
            label="Username" 
            placeholder="Enter your username"
            value={username}
            onChangeText={(text) => {
              setUsername(text);
              setLoginError(null);
            }}
            error={errors.username}
          />

          <InputField
            label="Password"
            placeholder="Enter your password"
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              setLoginError(null);
            }}
            secureTextEntry
            error={errors.password}
          />

          <TouchableOpacity 
            className="self-end mb-6"
            onPress={handleForgotPassword}
          >
            <Text className="text-blue-600 font-medium">Forgot password?</Text>
          </TouchableOpacity>

          <Button
            title="Login"
            onPress={handleLogin}
            loading={isLoading}
            size="large"
            className="mb-6"
          />

          {/* Social Login */}
          <View className="mb-6">
            <View className="flex-row items-center mb-4">
              <View className="flex-1 h-px bg-gray-300" />
              <Text className="mx-4 text-gray-500">or login with</Text>
              <View className="flex-1 h-px bg-gray-300" />
            </View>
            
            <View className="flex-row space-x-4">
              <TouchableOpacity className="flex-1 bg-white border border-gray-200 p-3 rounded-xl items-center">
                <Ionicons name="logo-google" size={24} color="#ea4335" />
              </TouchableOpacity>
              <TouchableOpacity className="flex-1 bg-white border border-gray-200 p-3 rounded-xl items-center">
                <Ionicons name="logo-facebook" size={24} color="#1877f2" />
              </TouchableOpacity>
              <TouchableOpacity className="flex-1 bg-white border border-gray-200 p-3 rounded-xl items-center">
                <Ionicons name="logo-apple" size={24} color="#000000" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Sign Up Link */}
          <View className="flex-row justify-center">
            <Text className="text-gray-600">Don&apos;t have an account? </Text>
            <Link href="/signup" asChild>
              <TouchableOpacity>
                <Text className="text-blue-600 font-semibold">Register now</Text>
              </TouchableOpacity>
            </Link>
          </View>
        </View>
      </ScrollView>
    </AuthLayout>
  );
}
