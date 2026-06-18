import { MOCK_ENTRIES } from "@/constants/mockData";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  H2,
  Paragraph,
  ScrollView,
  Separator,
  Text,
  Theme,
  YStack,
  useTheme,
} from "tamagui";

function JournalDetailContent() {
  const { id } = useLocalSearchParams();
  const theme = useTheme();

  const entry = MOCK_ENTRIES.find((e) => e.id === id);

  if (!entry) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <YStack flex={1} ai="center" jc="center" p="$4">
          <Text color="$color">Entry not found</Text>
        </YStack>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <ScrollView flex={1} bg="$background">
        <YStack p="$4" gap="$4">
          <YStack gap="$1">
            <H2 color="$color">{entry.title}</H2>
            <Text color="$color" opacity={0.5}>
              {new Date(entry.date).toLocaleString()}
            </Text>
          </YStack>

          <Separator borderColor="$borderColor" />

          <Paragraph color="$color" fontSize="$5" lineHeight={28}>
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
      <JournalDetailContent />
    </Theme>
  );
}
