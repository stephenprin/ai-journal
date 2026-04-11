import { Link } from 'expo-router';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, H1, H4, Paragraph, ScrollView, XStack, YStack } from 'tamagui';

import { mockEntries } from '@/constants/mockData';
import { Fonts } from '@/constants/theme';

export default function HistoryScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '$background' }}>
      <ScrollView flex={1} bg="$background">
        <YStack p="$4" gap="$4">
          <H1
            color="$color"
            style={{
              fontFamily: Fonts.rounded,
            }}>
            History
          </H1>
          <YStack gap="$4">
            {mockEntries.map((entry) => (
              <Link key={entry.id} href={`/(app)/journal/${entry.id}`} asChild>
                <Card elevate padding="$4" bordered animation="quick" pressStyle={{ scale: 0.98 }}>
                  <YStack gap="$2">
                    <XStack justifyContent="space-between" alignItems="center">
                      <H4 color="$color">{entry.title}</H4>
                      <Paragraph color="$color" opacity={0.6}>
                        {entry.mood}
                      </Paragraph>
                    </XStack>
                    <Paragraph color="$color" opacity={0.7}>
                      {entry.date}
                    </Paragraph>
                    <Paragraph color="$color" numberOfLines={2} ellipsizeMode="tail">
                      {entry.content}
                    </Paragraph>
                  </YStack>
                </Card>
              </Link>
            ))}
          </YStack>
        </YStack>
      </ScrollView>
    </SafeAreaView>
  );
}
