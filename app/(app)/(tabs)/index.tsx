import { IconSymbol } from '@/components/ui/icon-symbol';
import { MOCK_ENTRIES } from '@/constants/mockData';
import { Fonts } from '@/constants/theme';
import { useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Button,
  Card,
  H1,
  H3,
  Paragraph,
  ScrollView,
  Separator,
  Text,
  Theme,
  XStack,
  YStack,
} from 'tamagui';

export default function HistoryScreen() {
  const router = useRouter();

  return (
    <Theme name="paper">
      <YStack flex={1} bg="$background">
        <SafeAreaView style={{ flex: 1 }}>
          <ScrollView flex={1} p="$4">
          <YStack gap="$4" pb="$8">
            <XStack justifyContent="space-between" alignItems="center">
              <YStack>
                <H1
                  style={{
                    fontFamily: Fonts.rounded,
                    color: '$color',
                  }}>
                  My Journal
                </H1>
                <Paragraph opacity={0.6} color="$color">
                  Your journey, one day at a time.
                </Paragraph>
              </YStack>
              <Button
                circular
                size="$4"
                bg="$paper10"
                onPress={() => router.push('/(app)/(tabs)/explore')}>
                <IconSymbol name="plus" color="white" size={24} />
              </Button>
            </XStack>

            <YStack gap="$3">
              <H3 color="$color" style={{ fontFamily: Fonts.rounded }}>
                Recent Entries
              </H3>
              {MOCK_ENTRIES.map((entry) => (
                <Card
                  key={entry.id}
                  elevate
                  bordered
                  padding="$4"
                  backgroundColor="white"
                  onPress={() => router.push(`/(app)/journal/${entry.id}`)}
                  pressStyle={{ scale: 0.98 }}>
                  <YStack gap="$2">
                    <XStack justifyContent="space-between" alignItems="center">
                      <Text fontWeight="bold" fontSize="$5" color="$color">
                        {entry.title}
                      </Text>
                      <XStack alignItems="center" gap="$1">
                        <IconSymbol name="calendar" size={14} color="#b97a57" />
                        <Text fontSize="$2" color="$paper6">
                          {entry.date}
                        </Text>
                      </XStack>
                    </XStack>
                    <Paragraph numberOfLines={2} color="$color" opacity={0.8}>
                      {entry.content}
                    </Paragraph>
                    <Separator />
                    <XStack justifyContent="space-between" alignItems="center">
                      <XStack alignItems="center" gap="$1">
                        <Text fontSize="$2" fontWeight="600" color="$paper7">
                          Mood: {entry.mood}
                        </Text>
                      </XStack>
                      <IconSymbol name="chevron.right" size={16} color="#d4a373" />
                    </XStack>
                  </YStack>
                </Card>
              ))}
            </YStack>
          </YStack>
        </ScrollView>
        </SafeAreaView>
      </YStack>
    </Theme>
  );
}
