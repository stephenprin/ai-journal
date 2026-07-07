import { mockEntries } from "@/constants/mockData";
import { useLocalSearchParams, Stack } from "expo-router";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  H2,
  Paragraph,
  ScrollView,
  Theme,
  YStack,
  useTheme,
} from "tamagui";

function InnerJournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const theme = useTheme();

  const entry = mockEntries.find((e) => e.id === id);

  if (!entry) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <YStack p="$4" alignItems="center">
          <Paragraph color="$color">Entry not found</Paragraph>
        </YStack>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <Stack.Screen options={{ title: entry.date }} />
      <ScrollView p="$4">
        <YStack gap="$4">
          <H2 color="$color">{entry.title}</H2>
          <Paragraph color="$color" opacity={0.5}>
            {entry.date}
          </Paragraph>
          <Paragraph color="$color" lineHeight={24} size="$4">
            {entry.content}
          </Paragraph>
        </YStack>
      </ScrollView>
    </SafeAreaView>
  );
}

export default function JournalDetailScreen() {
  return (
    <Theme name="paper">
      <InnerJournalDetailScreen />
    </Theme>
  );
}
