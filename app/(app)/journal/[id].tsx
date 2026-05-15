import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Button,
  H1,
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

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const theme = useTheme();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = mockEntries.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <Theme name="paper">
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
          <YStack f={1} jc="center" ai="center" p="$4" gap="$4">
            <Paragraph color="$color">Entry not found</Paragraph>
            <Button onPress={() => router.back()}>Go Back</Button>
          </YStack>
        </SafeAreaView>
      </Theme>
    );
  }

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <ScrollView flex={1} bg="$background">
          <YStack p="$4" gap="$4">
            <XStack ai="center" gap="$2">
              <Button
                circular
                icon={<IconSymbol name="chevron.right" size={24} color={theme.color.get()} style={{ transform: [{ rotate: '180deg' }] }} />}
                onPress={() => router.back()}
                variant="ghost"
              />
              <YStack>
                <H1
                  color="$color"
                  style={{
                    fontFamily: Fonts.rounded,
                    fontSize: 24,
                  }}>
                  {entry.title}
                </H1>
                <Paragraph color="$color" opacity={0.6} size="$2">
                  {entry.date}
                </Paragraph>
              </YStack>
            </XStack>

            <Paragraph
              color="$color"
              size="$5"
              style={{
                fontFamily: Fonts.serif,
                lineHeight: 28,
              }}>
              {entry.content}
            </Paragraph>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
