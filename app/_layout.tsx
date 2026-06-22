import { AuthProvider, useAuthContext } from "@/context/authContext";
import { Stack } from "expo-router";
import "./global.css";

function RootLayoutContent() {
  const { isAuthenticated } = useAuthContext();

  console.log('isAuthenticated: ', isAuthenticated);

  return (
    <Stack>
      <Stack.Screen name="welcome" options={{ headerShown: false }} />
      <Stack.Screen name="login" options={{ headerShown: false }} />
      <Stack.Screen name="signup" options={{ headerShown: false }} />
      {isAuthenticated && (
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      )}
      <Stack.Screen name="FundCampaignDetails" options={{ headerShown: false }} />
      <Stack.Screen name="+not-found" />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootLayoutContent />
    </AuthProvider>
  );
}
