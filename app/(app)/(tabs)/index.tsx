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
  XStack,
  YStack,
  useTheme,
} from 'tamagui';

import { IconSymbol } from '@/components/ui/icon-symbol';
import { mockEntries } from '@/constants/mockData';
import { Fonts } from '@/constants/theme';

export default function HistoryScreen() {
  const router = useRouter();
  const theme = useTheme();

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <ScrollView flex={1} bg="$background">
          <YStack p="$4" gap="$4">
            <XStack ai="center" gap="$2">
              <IconSymbol name="clock.fill" size={32} color={theme.color.get()} />
              <H1
                color="$color"
                style={{
                  fontFamily: Fonts.rounded,
                }}>
                History
              </H1>
            </XStack>

            <YStack gap="$3">
              {mockEntries.map((entry) => (
                <Card
                  key={entry.id}
                  elevate
                  bordered
                  padding="$4"
                  backgroundColor="$background"
                  pressStyle={{ scale: 0.98 }}
                  onPress={() => router.push(`/(app)/journal/${entry.id}`)}>
                  <YStack gap="$1">
                    <XStack jc="space-between" ai="center">
                      <H3
                        color="$color"
                        style={{
                          fontFamily: Fonts.serif,
                        }}>
                        {entry.title}
                      </H3>
                      <IconSymbol name="chevron.right" size={20} color={theme.borderColor.get()} />
                    </XStack>
                    <Paragraph color="$color" opacity={0.6} size="$2">
                      {entry.date}
                    </Paragraph>
                    <Paragraph color="$color" numberOfLines={2} marginTop="$2">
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
