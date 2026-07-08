import { mockEntries } from "@/constants/mockData";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { H2, Paragraph, ScrollView, Theme, YStack, useTheme } from "tamagui";

export default function JournalDetailScreen() {
  return (
    <Theme name="paper">
      <InnerJournalDetailScreen />
    </Theme>
  );
}

function InnerJournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const theme = useTheme();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = mockEntries.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <SafeAreaView
        style={{ flex: 1, backgroundColor: theme.background.get() }}
        edges={["bottom"]}
      >
        <YStack p="$4">
          <Paragraph color="$color">Entry not found</Paragraph>
        </YStack>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: theme.background.get() }}
      edges={["bottom"]}
    >
      <ScrollView flex={1}>
        <YStack p="$4" gap="$4">
          <YStack>
            <H2 color="$color">{entry.title}</H2>
            <Paragraph color="$color" opacity={0.6}>
              {entry.date}
            </Paragraph>
          </YStack>

          <Paragraph color="$color" size="$4" lineHeight={24}>
            {entry.content}
          </Paragraph>
        </YStack>
      </ScrollView>
    </SafeAreaView>
  );
}
