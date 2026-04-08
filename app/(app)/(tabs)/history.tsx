import { MOCK_JOURNAL_ENTRIES } from "@/constants/mockData";
import { useRouter } from "expo-router";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Card, H2, H4, Paragraph, ScrollView, XStack, YStack, Text } from "tamagui";

export default function HistoryScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fdfaf6" }}>
      <ScrollView p="$4">
        <YStack gap="$4">
          <H2 color="$color">Journal History</H2>

          {MOCK_JOURNAL_ENTRIES.map((entry) => (
            <Card
              key={entry.id}
              elevate
              p="$4"
              backgroundColor="$background"
              onPress={() => router.push(`/journal/${entry.id}`)}
              hoverStyle={{ scale: 0.98 }}
              pressStyle={{ scale: 0.95 }}
            >
              <YStack gap="$2">
                <XStack justifyContent="space-between" alignItems="center">
                  <H4 color="$color">{entry.title}</H4>
                  <Text fontSize={20}>{entry.mood}</Text>
                </XStack>
                <Paragraph color="$color" opacity={0.6} size="$2">
                  {new Date(entry.date).toLocaleDateString()}
                </Paragraph>
                <Paragraph color="$color" numberOfLines={2} ellipsizeMode="tail">
                  {entry.content}
                </Paragraph>
              </YStack>
            </Card>
          ))}
        </YStack>
      </ScrollView>
    </SafeAreaView>
  );
}
