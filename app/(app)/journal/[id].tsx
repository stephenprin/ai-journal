import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Button,
  H1,
  Paragraph,
  ScrollView,
  Theme,
  YStack,
  XStack,
  Separator,
} from 'tamagui';

import { mockEntries } from '@/constants/mockData';
import { Fonts } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  // Sanitize id: handle both string and array types
  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = mockEntries.find((e) => e.id === entryId);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(undefined, {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (!entry) {
    return (
      <Theme name="paper">
        <SafeAreaView style={{ flex: 1, backgroundColor: 'var(--paper1)' }}>
          <YStack flex={1} alignItems="center" justifyContent="center" p="$4">
            <Paragraph>Entry not found</Paragraph>
            <Button mt="$4" onPress={() => router.back()}>
              Go Back
            </Button>
          </YStack>
        </SafeAreaView>
      </Theme>
    );
  }

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: 'var(--paper1)' }}>
        <XStack p="$4" alignItems="center">
          <Button
            circular
            size="$4"
            icon={<IconSymbol name="chevron.left" size={24} color="var(--paper10)" />}
            onPress={() => router.back()}
            chromeless
          />
        </XStack>

        <ScrollView flex={1} bg="$background">
          <YStack p="$4" gap="$4">
            <YStack gap="$2">
              <Paragraph color="$color" opacity={0.6}>
                {formatDate(entry.date)}
              </Paragraph>
              <H1 color="$color" style={{ fontFamily: Fonts.serif }}>
                {entry.title}
              </H1>
            </YStack>

            <Separator borderColor="$borderColor" />

            <Paragraph
              color="$color"
              size="$5"
              style={{
                lineHeight: 28,
                opacity: 0.9,
              }}
            >
              {entry.content}
            </Paragraph>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
