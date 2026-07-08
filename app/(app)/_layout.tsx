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
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: "#fdfaf6",
        },
        headerTintColor: "#3b3b3b",
      }}
    >
      {isSignedIn ? (
        <>
          <Stack.Screen
            name="(tabs)"
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="journal/[id]"
            options={{
              title: "Journal Entry",
            }}
          />
        </>
      ) : (
        <>
          <Stack.Screen
            name="sign-in"
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="sign-up"
            options={{
              headerShown: false,
            }}
          />
        </>
      )}
    </Stack>
  );
}
