import { IconSymbol } from '@/components/ui/icon-symbol';
import { mockJournalEntries } from '@/constants/mockData';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Button,
  H2,
  Paragraph,
  ScrollView,
  Text,
  Theme,
  XStack,
  YStack,
  useTheme,
} from 'tamagui';

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const theme = useTheme();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = mockJournalEntries.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <Theme name="paper">
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
          <YStack padding="$4" alignItems="center" justifyContent="center" flex={1}>
            <Text color="$color">Entry not found</Text>
            <Button onPress={() => router.back()} marginTop="$4">Go Back</Button>
          </YStack>
        </SafeAreaView>
      </Theme>
    );
  }

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <ScrollView flex={1} padding="$4">
          <YStack gap="$4">
            <XStack alignItems="center" gap="$2">
              <Button
                circular
                icon={<IconSymbol name="chevron.left" color={theme.color.get()} />}
                onPress={() => router.back()}
                backgroundColor="transparent"
              />
              <H2 color="$color" flex={1}>{entry.title}</H2>
            </XStack>

            <YStack gap="$1" borderBottomWidth={1} borderColor="$borderColor" paddingBottom="$2">
              <Text fontSize="$4" color="$color" opacity={0.6}>
                {new Date(entry.date).toLocaleDateString(undefined, {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </Text>
            </YStack>

            <Paragraph fontSize="$5" lineHeight={24} color="$color">
              {entry.content}
            </Paragraph>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
