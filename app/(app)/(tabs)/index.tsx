import { useRouter } from "expo-router";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Card,
  H2,
  H4,
  Paragraph,
  ScrollView,
  Theme,
  YStack,
} from "tamagui";

import { mockEntries } from "@/constants/mockData";
import { Fonts } from "@/constants/theme";

export default function HistoryScreen() {
  const router = useRouter();

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fdfaf6" }}>
        <ScrollView flex={1} bg="$background">
          <YStack p="$4" gap="$4">
            <H2
              color="$color"
              style={{
                fontFamily: Fonts.rounded,
              }}
            >
              Journal History
            </H2>

            <YStack gap="$3">
              {mockEntries.map((entry) => (
                <Card
                  key={entry.id}
                  elevate
                  bordered
                  p="$4"
                  backgroundColor="$background"
                  onPress={() => router.push(`/(app)/journal/${entry.id}`)}
                >
                  <YStack gap="$1">
                    <H4 color="$paper10">{entry.title}</H4>
                    <Paragraph color="$color" opacity={0.6} size="$2">
                      {entry.date}
                    </Paragraph>
                    <Paragraph color="$color" numberOfLines={2}>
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
