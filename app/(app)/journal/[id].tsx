import { mockEntries } from "@/constants/mockData";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { H2, Paragraph, ScrollView, Text, Theme, YStack, useTheme } from "tamagui";

export default function JournalDetailScreen() {
  return (
    <Theme name="paper">
      <JournalDetailContent />
    </Theme>
  );
}

function JournalDetailContent() {
  const { id } = useLocalSearchParams();
  const theme = useTheme();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = mockEntries.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <YStack p="$4" alignItems="center" justifyContent="center" flex={1}>
          <Text color="$color">Entry not found</Text>
        </YStack>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <ScrollView flex={1}>
        <YStack p="$4" gap="$4">
          <YStack gap="$2">
            <H2 color="$color">{entry.title}</H2>
            <Text color="$color" opacity={0.6} fontSize="$4">
              {entry.date}
            </Text>
          </YStack>
          <Paragraph color="$color" fontSize="$5" lineHeight={24}>
            {entry.content}
          </Paragraph>
        </YStack>
      </ScrollView>
    </SafeAreaView>
  );
}
