import { mockEntries } from "@/constants/mockData";
import { useRouter } from "expo-router";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Card,
  H1,
  H3,
  Paragraph,
  ScrollView,
  Theme,
  XStack,
  YStack,
} from "tamagui";

export default function HistoryScreen() {
  const router = useRouter();

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fdfaf6" }}>
        <ScrollView flex={1} bg="$background">
          <YStack p="$4" gap="$4">
            <H1 color="$color">My Journal</H1>
            <Paragraph color="$color" opacity={0.7}>
              Look back at your journey.
            </Paragraph>

            <YStack gap="$4">
              {mockEntries.map((entry) => (
                <Card
                  key={entry.id}
                  elevate
                  bordered
                  padding="$4"
                  backgroundColor="$background"
                  pressStyle={{ scale: 0.98 }}
                  onPress={() => router.push(`/(app)/journal/${entry.id}`)}
                >
                  <YStack gap="$2">
                    <XStack justifyContent="space-between" alignItems="center">
                      <H3 color="$color" size="$6" numberOfLines={1} flex={1}>
                        {entry.title}
                      </H3>
                    </XStack>
                    <Paragraph color="$color" opacity={0.6} size="$3">
                      {entry.date}
                    </Paragraph>
                    <Paragraph color="$color" numberOfLines={2} opacity={0.8}>
                      {entry.content}
                    </Paragraph>
                  </YStack>
                </Card>
              ))}
            </YStack>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
