import { MOCK_JOURNAL_ENTRIES } from "@/constants/mockData";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Card,
  H3,
  Paragraph,
  ScrollView,
  Separator,
  Text,
  Theme,
  XStack,
  YStack,
} from "tamagui";
import { Sparkles } from "@tamagui/lucide-icons";

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const entry = MOCK_JOURNAL_ENTRIES.find((e) => e.id === id);

  if (!entry) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fdfaf6" }}>
        <YStack flex={1} justifyContent="center" alignItems="center">
          <Text>Entry not found</Text>
        </YStack>
      </SafeAreaView>
    );
  }

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fdfaf6" }}>
        <ScrollView flex={1} p="$4">
          <YStack gap="$4" pb="$8">
            <YStack gap="$1">
              <Text fontSize="$4" opacity={0.6} color="$color">
                {entry.date}
              </Text>
              <H3 color="$color">{entry.title}</H3>
              <XStack gap="$2" alignItems="center">
                <Text fontSize="$4">{entry.mood}</Text>
                <Separator vertical height={15} />
                <Text
                  fontSize="$3"
                  color={
                    entry.sentiment === "Positive"
                      ? "$green10"
                      : entry.sentiment === "Negative"
                      ? "$red10"
                      : "$color"
                  }
                >
                  {entry.sentiment}
                </Text>
              </XStack>
            </YStack>

            <Separator />

            <Paragraph fontSize="$5" lineHeight={24} color="$color">
              {entry.content}
            </Paragraph>

            <Separator />

            <Card p="$4" bg="$background" borderColor="$borderColor" borderWidth={1} elevate>
              <YStack gap="$3">
                <XStack gap="$2" alignItems="center">
                  <Sparkles size={20} color="$paper10" />
                  <Text fontWeight="bold" fontSize="$4" color="$color">
                    AI Insight
                  </Text>
                </XStack>
                <Paragraph fontStyle="italic" color="$color" opacity={0.9}>
                  {entry.aiInsight}
                </Paragraph>
              </YStack>
            </Card>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
