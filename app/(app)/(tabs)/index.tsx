import { useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Card,
  H1,
  H3,
  Paragraph,
  ScrollView,
  Theme,
  YStack,
  XStack,
} from 'tamagui';

import { mockEntries } from '@/constants/mockData';
import { Fonts } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function HistoryScreen() {
  const router = useRouter();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: 'var(--paper1)' }}>
        <ScrollView flex={1} bg="$background">
          <YStack p="$4" gap="$4">
            <H1
              color="$color"
              style={{
                fontFamily: Fonts.rounded,
                marginTop: 20,
              }}
            >
              History
            </H1>

            <YStack gap="$4">
              {mockEntries.map((entry) => (
                <Card
                  key={entry.id}
                  elevate
                  p="$4"
                  backgroundColor="$background"
                  onPress={() => router.push(`/journal/${entry.id}`)}
                >
                  <YStack gap="$2">
                    <XStack justifyContent="space-between" alignItems="center">
                      <Paragraph color="$color" opacity={0.6} size="$2">
                        {formatDate(entry.date)}
                      </Paragraph>
                      <IconSymbol name="chevron.right" size={16} color="var(--paper12)" />
                    </XStack>
                    <H3 color="$color" style={{ fontFamily: Fonts.serif }}>
                      {entry.title}
                    </H3>
                    <Paragraph color="$color" numberOfLines={2} opacity={0.8}>
                      {entry.content}
                    </Paragraph>
                  </YStack>
                </Card>
              ))}
            </YStack>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
