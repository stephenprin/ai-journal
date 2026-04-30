import { MOCK_ENTRIES } from '@/constants/mockData';
import { useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Card,
  H2,
  H3,
  Paragraph,
  ScrollView,
  Theme,
  XStack,
  YStack,
} from 'tamagui';

export default function HistoryScreen() {
  const router = useRouter();

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
        <ScrollView flex={1} padding="$4">
          <YStack gap="$4">
            <H2 color="$color">Journal History</H2>

            {MOCK_ENTRIES.map((entry) => (
              <Card
                key={entry.id}
                elevate
                padding="$4"
                onPress={() => router.push(`/(app)/journal/${entry.id}`)}
                backgroundColor="white"
                borderColor="$borderColor"
                hoverStyle={{ scale: 0.98 }}
                pressStyle={{ scale: 0.95 }}
              >
                <YStack gap="$1">
                  <XStack justifyContent="space-between" alignItems="center">
                    <H3 color="$color" size="$6">{entry.title}</H3>
                  </XStack>
                  <Paragraph color="$color" opacity={0.6} size="$3">
                    {entry.date}
                  </Paragraph>
                  <Paragraph color="$color" numberOfLines={2} marginTop="$2">
                    {entry.content}
                  </Paragraph>
                </YStack>
              </Card>
            ))}
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
