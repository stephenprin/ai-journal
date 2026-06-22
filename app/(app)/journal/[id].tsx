import { MOCK_ENTRIES } from "@/constants/mockData";
import { useLocalSearchParams, useRouter } from "expo-router";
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
  useTheme,
} from "tamagui";
import { IconSymbol } from "@/components/ui/icon-symbol";

function JournalDetailContent() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const theme = useTheme();

  const entry = MOCK_ENTRIES.find((e) => e.id === id);

  if (!entry) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <YStack flex={1} padding="$4" alignItems="center" justifyContent="center" gap="$4">
          <Paragraph color="$color">Entry not found</Paragraph>
          <Button onPress={() => router.back()}>Go Back</Button>
        </YStack>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <ScrollView padding="$4">
        <YStack gap="$4">
          <XStack alignItems="center" gap="$2">
            <Button
              circular
              icon={<IconSymbol name="chevron.left" size={24} color={theme.color.get()} />}
              onPress={() => router.back()}
              chromeless
            />
            <Paragraph color="$color" opacity={0.6}>
              Back to History
            </Paragraph>
          </XStack>

          <YStack gap="$2">
            <H2 color="$color" fontFamily="$serif">
              {entry.title}
            </H2>
            <Paragraph color="$color" opacity={0.6}>
              {entry.date}
            </Paragraph>
          </YStack>

          <Paragraph color="$color" lineHeight={24} fontSize="$4">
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
