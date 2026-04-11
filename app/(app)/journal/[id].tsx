import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, H2, Paragraph, ScrollView, Theme, XStack, YStack } from 'tamagui';

import { mockEntries } from '@/constants/mockData';
import { Fonts } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const entry = mockEntries.find((e) => e.id === id);

  if (!entry) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }}>
        <YStack flex={1} alignItems="center" justifyContent="center" p="$4">
          <Paragraph>Entry not found</Paragraph>
          <Button onPress={() => router.back()}>Go Back</Button>
        </YStack>
      </SafeAreaView>
    );
  }

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '$background' }}>
        <ScrollView flex={1}>
          <YStack p="$4" gap="$4">
            <XStack alignItems="center" gap="$2">
              <Button
                circular
                icon={<IconSymbol name="chevron.right" size={24} color="$color" style={{ transform: [{ rotate: '180deg' }] }} />}
                onPress={() => router.back()}
                chromeless
              />
              <H2
                color="$color"
                style={{
                  fontFamily: Fonts.rounded,
                }}>
                Entry Details
              </H2>
            </XStack>

            <YStack
              backgroundColor="$background"
              padding="$4"
              borderRadius="$4"
              gap="$4"
              style={{
                borderWidth: 1,
                borderColor: '$borderColor',
              }}>
              <XStack justifyContent="space-between" alignItems="center">
                <H2 color="$color" style={{ fontFamily: Fonts.serif }}>
                  {entry.title}
                </H2>
                <Paragraph fontSize="$8">{entry.mood}</Paragraph>
              </XStack>

              <XStack alignItems="center" gap="$2">
                <IconSymbol name="calendar" size={18} color="$color" opacity={0.6} />
                <Paragraph color="$color" opacity={0.6}>
                  {entry.date}
                </Paragraph>
              </XStack>

              <Paragraph
                color="$color"
                fontSize="$5"
                lineHeight="$6"
                style={{ fontFamily: Fonts.serif }}>
                {entry.content}
              </Paragraph>
            </YStack>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
