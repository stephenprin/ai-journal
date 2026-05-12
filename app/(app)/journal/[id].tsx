import { mockJournalEntries } from '@/constants/mockData';
import { Fonts } from '@/constants/theme';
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
import { ChevronLeft } from '@tamagui/lucide-icons';

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const theme = useTheme();

  // Sanitize id: handle both string and array types
  const journalId = Array.isArray(id) ? id[0] : id;
  const entry = mockJournalEntries.find((e) => e.id === journalId);

  if (!entry) {
    return (
      <Theme name="paper">
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
          <YStack flex={1} jc="center" ai="center" p="$4">
            <H1>Entry not found</H1>
            <Button onPress={() => router.back()}>Go Back</Button>
          </YStack>
        </SafeAreaView>
      </Theme>
    );
  }

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <ScrollView flex={1}>
          <YStack p="$4" gap="$4">
            <XStack ai="center" gap="$2">
              <Button
                icon={<ChevronLeft size="$1" />}
                circular
                chromeless
                onPress={() => router.back()}
              />
              <Paragraph color="$color" opacity={0.6}>
                {new Date(entry.date).toLocaleDateString(undefined, {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </Paragraph>
            </XStack>

            <H1
              color="$color"
              style={{
                fontFamily: Fonts.rounded,
                marginTop: 10,
              }}
            >
              {entry.title}
            </H1>

            <Paragraph
              color="$color"
              size="$5"
              style={{
                fontFamily: Fonts.serif,
                lineHeight: 28,
                marginTop: 20,
              }}
            >
              {entry.content}
            </Paragraph>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
