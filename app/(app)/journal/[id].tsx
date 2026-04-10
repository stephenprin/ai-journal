import { IconSymbol } from '@/components/ui/icon-symbol';
import { mockJournalEntries } from '@/constants/mockData';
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
  Text,
} from 'tamagui';

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const entry = mockJournalEntries.find((e) => e.id === id);

  if (!entry) {
    return (
      <Theme name="paper">
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
          <YStack flex={1} justifyContent="center" alignItems="center" p="$4">
            <Text fontSize="$6">Entry not found</Text>
            <Button mt="$4" onPress={() => router.back()}>
              Go Back
            </Button>
          </YStack>
        </SafeAreaView>
      </Theme>
    );
  }

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
        <YStack flex={1}>
          <XStack p="$4" alignItems="center" gap="$3">
            <Button
              circular
              icon={<IconSymbol name="chevron.right" size={24} color="$paper10" style={{ transform: [{ rotate: '180deg' }] }} />}
              onPress={() => router.back()}
              backgroundColor="transparent"
            />
            <Text fontSize="$5" fontWeight="bold" color="$color">
              Journal Entry
            </Text>
          </XStack>

          <ScrollView p="$4" bg="$background">
            <YStack gap="$4">
              <YStack gap="$2">
                <H1 color="$color">{entry.title}</H1>
                <XStack gap="$2" alignItems="center">
                  <IconSymbol name="calendar" size={16} color="$paper10" />
                  <Paragraph color="$color" opacity={0.6}>
                    {new Date(entry.date).toLocaleDateString(undefined, {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </Paragraph>
                </XStack>
                <XStack gap="$2" alignItems="center">
                  <IconSymbol name="clock.fill" size={16} color="$paper10" />
                  <Paragraph color="$paper10" fontWeight="bold">
                    Mood: {entry.mood}
                  </Paragraph>
                </XStack>
              </YStack>

              <YStack
                p="$4"
                br="$4"
                bg="$backgroundHover"
                bw={1}
                bc="$borderColor"
                style={{ minHeight: 300 }}
              >
                <Paragraph fontSize="$5" lineHeight={28} color="$color">
                  {entry.content}
                </Paragraph>
              </YStack>
            </YStack>
          </ScrollView>
        </YStack>
      </SafeAreaView>
    </Theme>
  );
}
