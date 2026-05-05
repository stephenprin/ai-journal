import { MOCK_JOURNAL_ENTRIES } from '@/constants/mockData';
import { Fonts } from '@/constants/theme';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, H2, Paragraph, ScrollView, Theme, YStack, XStack, useTheme } from 'tamagui';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function JournalDetailScreen() {
  const theme = useTheme();
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = MOCK_JOURNAL_ENTRIES.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <Theme name="paper">
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6', justifyContent: 'center', alignItems: 'center' }}>
          <Paragraph color="$color">Entry not found</Paragraph>
          <Button onPress={() => router.back()} marginTop="$4">Go Back</Button>
        </SafeAreaView>
      </Theme>
    );
  }

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
        <ScrollView flex={1} padding="$4" backgroundColor="$background">
          <YStack gap="$4">
            <XStack alignItems="center" gap="$2">
              <Button
                circular
                size="$3"
                onPress={() => router.back()}
                backgroundColor="transparent"
                icon={<IconSymbol name="chevron.left" size={24} color={theme.color.get()} />}
              />
              <H2 style={{ fontFamily: Fonts.rounded }} color="$color">
                {entry.title}
              </H2>
            </XStack>

            <Paragraph color="$color" opacity={0.6}>
              {entry.date}
            </Paragraph>

            <Paragraph color="$color" size="$4" lineHeight={24}>
              {entry.content}
            </Paragraph>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
