import { mockEntries } from '@/constants/mockData';
import { Fonts } from '@/constants/theme';
import { useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, H2, Paragraph, ScrollView, Theme, XStack, YStack, useTheme } from 'tamagui';
import { ChevronRight } from '@tamagui/lucide-icons';

export default function HistoryScreen() {
  const router = useRouter();
  const theme = useTheme();

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <ScrollView flex={1}>
          <YStack p="$4" gap="$4">
            <H2
              style={{
                fontFamily: Fonts.rounded,
                color: theme.color.get(),
              }}
            >
              Journal History
            </H2>

            <YStack gap="$3">
              {mockEntries.map((entry) => (
                <Card
                  key={entry.id}
                  elevate
                  bordered
                  onPress={() => router.push(`/journal/${entry.id}`)}
                  animation="quick"
                  pressStyle={{ scale: 0.98 }}
                >
                  <Card.Header padded>
                    <XStack justifyContent="space-between" alignItems="center">
                      <YStack flex={1}>
                        <H2 size="$4" style={{ fontFamily: Fonts.rounded }}>
                          {entry.title}
                        </H2>
                        <Paragraph size="$2" opacity={0.6}>
                          {entry.date}
                        </Paragraph>
                      </YStack>
                      <ChevronRight size={20} color="$color" />
                    </XStack>
                  </Card.Header>
                  <Card.Footer padded pt={0}>
                    <Paragraph numberOfLines={2} size="$3" opacity={0.8}>
                      {entry.content}
                    </Paragraph>
                  </Card.Footer>
                </Card>
              ))}
            </YStack>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
