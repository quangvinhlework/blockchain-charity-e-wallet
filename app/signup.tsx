import { useAuthContext } from '@/context/authContext';
import { Ionicons } from '@expo/vector-icons';
import { Link, router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import Button from '../components/Button';
import InputField from '../components/InputField';
import { AuthLayout } from '../components/layouts';

export default function SignupScreen() {
  const { register, error, clearError, isLoading } = useAuthContext();
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<{
    fullName?: string;
    username?: string;
    email?: string;
    phone?: string;
    password?: string;
    confirmPassword?: string;
  }>({});

  // Clear context error when component mounts
  useEffect(() => {
    clearError();
  }, [clearError]);

  // Show error from context if exists
  useEffect(() => {
    if (error) {
      Alert.alert('Error', error);
      clearError();
    }
  }, [error, clearError]);

  const validateForm = () => {
    const newErrors: typeof errors = {};

    if (!fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!username.trim()) {
      newErrors.username = 'Username is required';
    }

    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is not valid';
    }

    if (!phone) {
      newErrors.phone = 'Phone is required';
    } else if (!/^[0-9]{10,11}$/.test(phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Phone is not valid';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Confirm password is required';
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Password does not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignup = async () => {
    if (!validateForm()) return;

    try {
      await register({ username, password, email, name: fullName });
      // Nếu đăng ký thành công, hiển thị thông báo và chuyển về login
      Alert.alert(
        'Success!',
        'Account has been created successfully. Please login.',
        [
          {
            text: 'Login',
            onPress: () => router.replace('/login')
          }
        ]
      );
    } catch (error) {
      // Error đã được xử lý trong useEffect ở trên
      console.error('Signup error:', error);
    }
  };

  return (
    <AuthLayout
      headerTitle="Create account"
      headerSubtitle="Join the charity community with Charity Wallet"
      showBackButton={true}
      headerIcon="person-add"
      headerBackgroundColor="bg-green-600"
    >
      {/* Signup Form */}
      <ScrollView className="flex-1">
        <View className="px-6 py-8">
        <Text className="text-gray-800 text-2xl font-bold mb-6 text-center">
          Signup
        </Text>

        <InputField
          label="Full name"
          placeholder="Enter your full name"
          value={fullName}
          onChangeText={setFullName}
          error={errors.fullName}
        />

        <InputField
          label="Username"
          placeholder="Create username"
          value={username}
          onChangeText={setUsername}
          error={errors.username}
        />

        <InputField
          label="Email"
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          error={errors.email}
        />

        <InputField
          label="Phone"
          placeholder="Enter your phone"
          value={phone}
          onChangeText={setPhone}
          error={errors.phone}
        />

        <InputField
          label="Password"
          placeholder="Create password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          error={errors.password}
        />

        <InputField
          label="Confirm password"
          placeholder="Enter your password again"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
          error={errors.confirmPassword}
        />

        <Button
          title="Create account"
          onPress={handleSignup}
          loading={isLoading}
          size="large"
          className="mb-6"
        />

        {/* Terms and Conditions */}
        <View className="mb-6">
          <Text className="text-gray-600 text-sm text-center">
            By signing up, you agree to our{' '}
            <Text className="text-blue-600 font-medium">Terms of service</Text>
            {' '}and{' '}
            <Text className="text-blue-600 font-medium">Privacy policy</Text>
          </Text>
        </View>

        {/* Social Signup */}
        <View className="mb-6">
          <View className="flex-row items-center mb-4">
            <View className="flex-1 h-px bg-gray-300" />
            <Text className="mx-4 text-gray-500">or sign up with</Text>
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

        {/* Login Link */}
        <View className="flex-row justify-center">
          <Text className="text-gray-600">Already have an account? </Text>
          <Link href="/login" asChild>
            <TouchableOpacity>
              <Text className="text-green-600 font-semibold">Login</Text>
            </TouchableOpacity>
          </Link>
        </View>
        </View>
      </ScrollView>
    </AuthLayout>
  );
}
