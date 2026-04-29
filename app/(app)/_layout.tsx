import { useAuth } from "@clerk/clerk-expo";
import { Stack } from "expo-router";
import React from "react";
import { Spinner, YStack } from "tamagui";

export default function Layout() {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) {
    return (
      <YStack flex={1} alignItems="center" justifyContent="center">
        <Spinner size="large" color="$paper10" />
      </YStack>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {isSignedIn ? (
        <>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen
            name="journal/[id]"
            options={{
              headerShown: true,
              title: "Journal Entry",
              headerStyle: { backgroundColor: "#fdfaf6" },
              headerTintColor: "#8d5b2d",
            }}
          />
        </>
      ) : (
        <>
          <Stack.Screen name="sign-in" />
          <Stack.Screen name="sign-up" />
        </>
      )}
    </Stack>
  );
}
