import { MOCK_ENTRIES } from "@/constants/mockData";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Button,
  H3,
  Paragraph,
  ScrollView,
  Theme,
  XStack,
  YStack,
  useTheme,
  Text,
} from "tamagui";
import { IconSymbol } from "@/components/ui/icon-symbol";

function JournalDetailContent() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const theme = useTheme();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = MOCK_ENTRIES.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <YStack p="$4" alignItems="center" justifyContent="center" flex={1}>
          <Text color="$color">Entry not found</Text>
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
              icon={<IconSymbol name="chevron.left" size={24} color={theme.color.get()} />}
              onPress={() => router.back()}
              variant="ghost"
            />
            <H3 color="$color">Journal Entry</H3>
          </XStack>

          <YStack gap="$2" borderBottomWidth={1} borderColor="$borderColor" pb="$4">
            <Text fontSize="$3" color="$color" opacity={0.5}>
              {new Date(entry.date).toLocaleDateString(undefined, {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </Text>
            <H3 fontSize="$7" color="$color">
              {entry.title}
            </H3>
          </YStack>

          <Paragraph fontSize="$5" lineHeight={28} color="$color">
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
