import { useAuthContext } from '@/context/authContext';
import { Ionicons } from '@expo/vector-icons';
import { router, Tabs } from "expo-router";
import { Text, TouchableOpacity, TurboModuleRegistry, View } from 'react-native';

export default function TabsLayout() {
  const { logout, userInfo } = useAuthContext();

  const handleLogout = async () => {
    try {
      await logout();
      router.replace('/login')
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerRight: () => (
          <View className="flex-row items-center mr-4">
            <Text className="text-gray-700 mr-3">
              {userInfo.name || userInfo.username}
            </Text>
            <TouchableOpacity onPress={handleLogout}>
              <Ionicons name="log-out-outline" size={24} color="#ef4444" />
            </TouchableOpacity>
          </View>
        ),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Trang chủ',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}