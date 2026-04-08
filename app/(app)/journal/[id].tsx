import { MOCK_JOURNAL_ENTRIES } from "@/constants/mockData";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button, H2, Paragraph, ScrollView, XStack, YStack, Text } from "tamagui";
import { ChevronLeft } from "@tamagui/lucide-icons";

export default function JournalEntryDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const entry = MOCK_JOURNAL_ENTRIES.find((e) => e.id === id);

  if (!entry) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fdfaf6", justifyContent: "center", alignItems: "center" }}>
        <Text>Entry not found</Text>
        <Button onPress={() => router.back()}>Go Back</Button>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fdfaf6" }}>
      <ScrollView p="$4">
        <YStack gap="$4">
          <XStack alignItems="center" gap="$2">
            <Button
              icon={ChevronLeft}
              circular
              onPress={() => router.back()}
              backgroundColor="transparent"
              color="$color"
            />
            <H2 color="$color" flex={1}>{entry.title}</H2>
            <Text fontSize={30}>{entry.mood}</Text>
          </XStack>

          <Paragraph color="$color" opacity={0.6}>
            {new Date(entry.date).toLocaleDateString(undefined, {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </Paragraph>

          <YStack
            p="$4"
            backgroundColor="$background"
            borderRadius="$4"
            borderWidth={1}
            borderColor="$borderColor"
          >
            <Paragraph color="$color" size="$4" lineHeight="$6">
              {entry.content}
            </Paragraph>
          </YStack>
        </YStack>
      </ScrollView>
    </SafeAreaView>
  );
}
