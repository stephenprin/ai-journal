import { mockJournalEntries } from "@/constants/mockData";
import { useLocalSearchParams, useRouter, Stack } from "expo-router";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Button,
  H2,
  Paragraph,
  ScrollView,
  Theme,
  XStack,
  YStack,
  Text,
  Spacer,
} from "tamagui";
import { IconSymbol } from "@/components/ui/icon-symbol";

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = mockJournalEntries.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <Theme name="paper">
        <SafeAreaView style={{ flex: 1, backgroundColor: "#fdfaf6" }}>
          <YStack flex={1} justifyContent="center" alignItems="center" p="$4">
            <H2 color="$color">Entry not found</H2>
            <Spacer />
            <Button onPress={() => router.back()}>Go Back</Button>
          </YStack>
        </SafeAreaView>
      </Theme>
    );
  }

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fdfaf6" }}>
        <Stack.Screen
          options={{
            headerShown: true,
            headerTitle: "Entry Details",
            headerLeft: () => (
              <Button
                chromeless
                onPress={() => router.back()}
                icon={<IconSymbol name="chevron.left" size={24} color="$color" />}
              />
            ),
          }}
        />
        <ScrollView flex={1} bg="$background">
          <YStack p="$4" gap="$4">
            <YStack gap="$2">
              <H2 color="$color">{entry.title}</H2>
              <XStack justifyContent="space-between" alignItems="center">
                <Text color="$color" opacity={0.6}>
                  {entry.date}
                </Text>
                <Text color="$color" fontWeight="bold">
                  Mood: {entry.mood}
                </Text>
              </XStack>
            </YStack>

            <XStack gap="$2">
              {entry.tags.map((tag) => (
                <XStack
                  key={tag}
                  px="$2"
                  py="$1"
                  br="$4"
                  bg="$borderColor"
                  opacity={0.8}
                >
                  <Text fontSize="$2" color="$color">
                    #{tag}
                  </Text>
                </XStack>
              ))}
            </XStack>

            <Spacer size="$2" />

            <Paragraph color="$color" fontSize="$5" lineHeight={28}>
              {entry.content}
            </Paragraph>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
