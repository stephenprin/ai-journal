import { MOCK_JOURNAL_ENTRIES } from '@/constants/mockData';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, H2, Paragraph, ScrollView, Text, Theme, XStack, YStack, useTheme } from 'tamagui';
import { IconSymbol } from '@/components/ui/icon-symbol';

const JournalDetailContent = () => {
  const { id } = useLocalSearchParams();
  const theme = useTheme();
  const router = useRouter();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = MOCK_JOURNAL_ENTRIES.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() as string }}>
        <YStack flex={1} p="$4" alignItems="center" justifyContent="center">
          <Text color="$color">Entry not found</Text>
          <Button onPress={() => router.back()} marginTop="$4">Go Back</Button>
        </YStack>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() as string }}>
      <ScrollView flex={1} p="$4">
        <YStack gap="$4">
          <XStack alignItems="center" gap="$2">
            <Button
              circular
              icon={<IconSymbol name="chevron.left" size={24} color={theme.color.get() as string} />}
              onPress={() => router.back()}
              chromeless
            />
            <Text color="$color" fontSize="$4">Back to History</Text>
          </XStack>

          <YStack gap="$2">
            <H2 color="$color">{entry.title}</H2>
            <Text fontSize="$4" color="$color" opacity={0.6}>
              {entry.date}
            </Text>
          </YStack>

          <Paragraph fontSize="$5" lineHeight={28} color="$color">
            {entry.content}
          </Paragraph>
        </YStack>
      </ScrollView>
    </SafeAreaView>
  );
};

export default function JournalDetailScreen() {
  return (
    <Theme name="paper">
      <JournalDetailContent />
    </Theme>
  );
}
