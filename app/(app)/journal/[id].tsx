import { IconSymbol } from '@/components/ui/icon-symbol';
import { MOCK_JOURNAL_ENTRIES } from '@/constants/mockData';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, H2, Paragraph, ScrollView, Text, Theme, XStack, YStack, useTheme } from 'tamagui';

function JournalDetailInner() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const theme = useTheme();

  const entry = MOCK_JOURNAL_ENTRIES.find((e) => e.id === id);

  if (!entry) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <YStack flex={1} jc="center" ai="center" p="$4" gap="$4">
          <Text color="$color">Entry not found</Text>
          <Button onPress={() => router.back()} bg="$paper6" color="white">
            Go Back
          </Button>
        </YStack>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <YStack flex={1}>
        <XStack p="$4" ai="center" gap="$4">
          <Button
            circular
            icon={<IconSymbol name="chevron.left" size={24} color={theme.color.get()} />}
            onPress={() => router.back()}
            chromeless
          />
          <Text fontSize="$4" fontWeight="bold" color="$color">Journal Entry</Text>
        </XStack>

        <ScrollView flex={1} p="$4">
          <YStack gap="$4">
            <YStack gap="$2">
              <Text fontSize="$3" color="$color" opacity={0.6}>
                {entry.date}
              </Text>
              <H2 color="$color" fontSize="$8">
                {entry.title}
              </H2>
            </YStack>

            <Paragraph fontSize="$5" lineHeight={28} color="$color">
              {entry.content}
            </Paragraph>
          </YStack>
        </ScrollView>
      </YStack>
    </SafeAreaView>
  );
}

export default function JournalDetailScreen() {
  return (
    <Theme name="paper">
      <JournalDetailInner />
    </Theme>
  );
}
