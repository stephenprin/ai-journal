import { MOCK_JOURNAL_ENTRIES } from '@/constants/mockData';
import { Fonts } from '@/constants/theme';
import { useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, H2, Paragraph, ScrollView, Theme, YStack, Text } from 'tamagui';

export default function HistoryScreen() {
  const router = useRouter();

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
        <ScrollView flex={1} padding="$4" backgroundColor="$background">
          <YStack gap="$4">
            <H2 style={{ fontFamily: Fonts.rounded }} color="$color">
              Journal History
            </H2>
            {MOCK_JOURNAL_ENTRIES.map((entry) => (
              <Card
                key={entry.id}
                elevate
                padding="$4"
                onPress={() => router.push(`/journal/${entry.id}`)}
                backgroundColor="$background"
                borderColor="$borderColor"
                borderWidth={1}
              >
                <YStack gap="$2">
                  <Text
                    style={{
                      fontFamily: Fonts.rounded,
                      fontSize: 18,
                      fontWeight: 'bold',
                    }}
                    color="$color"
                  >
                    {entry.title}
                  </Text>
                  <Paragraph color="$color" opacity={0.8} numberOfLines={2}>
                    {entry.content}
                  </Paragraph>
                  <Paragraph color="$color" opacity={0.5} size="$2">
                    {entry.date}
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
