import { IconSymbol } from "@/components/ui/icon-symbol";
import { mockEntries } from "@/constants/mockData";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Button,
  H2,
  Paragraph,
  ScrollView,
  Theme,
  useTheme,
  XStack,
  YStack,
} from "tamagui";

function JournalDetailContent() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const theme = useTheme();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = mockEntries.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <YStack flex={1} p="$4" justifyContent="center" alignItems="center">
          <Paragraph color="$color">Entry not found</Paragraph>
          <Button onPress={() => router.back()}>Go Back</Button>
        </YStack>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <ScrollView flex={1}>
        <YStack p="$4" gap="$4">
          <XStack alignItems="center" gap="$2">
            <Button
              circular
              icon={<IconSymbol name="chevron.left" color={theme.color.get()} />}
              onPress={() => router.back()}
              backgroundColor="transparent"
            />
            <Paragraph color="$color" opacity={0.5}>
              Back to History
            </Paragraph>
          </XStack>

          <YStack gap="$2">
            <H2 color="$color">{entry.title}</H2>
            <Paragraph color="$color" opacity={0.5}>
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

export default function JournalDetailScreen() {
  return (
    <Theme name="paper">
      <JournalDetailContent />
    </Theme>
  );
}
