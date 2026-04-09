import { useAuth } from "@clerk/clerk-expo";
import { Stack } from "expo-router";
import React from "react";
import { Spinner } from "tamagui";

export default function Layout() {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) {
    return <Spinner />;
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
              headerTitle: "Journal Detail",
              headerBackTitle: "History"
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
