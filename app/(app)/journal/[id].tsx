import { MOCK_ENTRIES } from '@/constants/mockData';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Button,
  H2,
  Paragraph,
  ScrollView,
  Theme,
  XStack,
  YStack,
} from 'tamagui';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  // Handle both string and array types for id
  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = MOCK_ENTRIES.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <Theme name="paper">
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6', justifyContent: 'center', alignItems: 'center' }}>
          <Paragraph color="$color">Entry not found</Paragraph>
          <Button onPress={() => router.back()}>Go Back</Button>
        </SafeAreaView>
      </Theme>
    );
  }

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
        <ScrollView flex={1} padding="$4">
          <YStack gap="$4">
            <XStack alignItems="center" gap="$2">
              <Button
                circular
                size="$3"
                icon={<IconSymbol name="chevron.left" color="white" />}
                onPress={() => router.back()}
                backgroundColor="$paper6"
              />
              <H2 color="$color" flex={1}>{entry.title}</H2>
            </XStack>

            <YStack gap="$2">
              <Paragraph color="$color" opacity={0.6}>
                {entry.date}
              </Paragraph>
              <Paragraph color="$color" fontSize="$5" lineHeight="$7">
                {entry.content}
              </Paragraph>
            </YStack>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
