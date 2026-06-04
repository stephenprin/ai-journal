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
  XStack,
  YStack,
  useTheme,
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
        <YStack flex={1} justifyContent="center" alignItems="center" p="$4">
          <Paragraph color="$color">Entry not found</Paragraph>
          <Button onPress={() => router.back()}>Go Back</Button>
        </YStack>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <YStack p="$4" borderBottomWidth={1} borderColor="$borderColor">
        <XStack alignItems="center" gap="$2">
          <Button
            circular
            icon={<IconSymbol name="chevron.left" size={24} color={theme.color.get()} />}
            onPress={() => router.back()}
            variant="ghost"
          />
          <H2 color="$color" size="$6">
            Entry Details
          </H2>
        </XStack>
      </YStack>
      <ScrollView p="$4">
        <YStack gap="$4">
          <YStack>
            <H2 color="$color">{entry.title}</H2>
            <Paragraph color="$color" opacity={0.6}>
              {entry.date}
            </Paragraph>
          </YStack>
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
      <JournalDetailContent />
    </Theme>
  );
}
