import { mockEntries } from '@/constants/mockData';
import { Fonts } from '@/constants/theme';
import { useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, H1, H3, Paragraph, ScrollView, Theme, YStack, XStack } from 'tamagui';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function HistoryScreen() {
  const router = useRouter();

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '$background' }}>
        <ScrollView flex={1}>
          <YStack p="$4" gap="$4">
            <H1 style={{ fontFamily: Fonts.rounded }}>Journal History</H1>

            <YStack gap="$3">
              {mockEntries.map((entry) => (
                <Card
                  key={entry.id}
                  elevate
                  p="$4"
                  onPress={() => router.push(`/journal/${entry.id}`)}
                  backgroundColor="$background"
                  borderColor="$borderColor"
                  borderWidth={1}
                >
                  <YStack gap="$1">
                    <XStack jc="space-between" ai="center">
                      <H3 style={{ fontFamily: Fonts.serif }}>{entry.title}</H3>
                      <IconSymbol name="chevron.right" size={20} color="$color" />
                    </XStack>
                    <Paragraph size="$2" opacity={0.6}>{entry.date}</Paragraph>
                    <Paragraph numberOfLines={2} opacity={0.8}>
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
