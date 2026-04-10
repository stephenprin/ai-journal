import { mockJournalEntries } from '@/constants/mockData';
import { useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Card,
  H1,
  Paragraph,
  ScrollView,
  Theme,
  XStack,
  YStack,
  Text,
} from 'tamagui';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function JournalHistoryScreen() {
  const router = useRouter();

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
        <ScrollView p="$4" bg="$background">
          <YStack gap="$4">
            <XStack justifyContent="space-between" alignItems="center">
              <H1 color="$color">My Journal</H1>
              <IconSymbol name="book.fill" size={32} color="$paper10" />
            </XStack>

            <YStack gap="$3">
              {mockJournalEntries.map((entry) => (
                <Card
                  key={entry.id}
                  elevate
                  bordered
                  onPress={() => router.push(`/(app)/journal/${entry.id}`)}
                  p="$4"
                  backgroundColor="$background"
                  hoverStyle={{ scale: 0.98 }}
                  pressStyle={{ scale: 0.95 }}
                >
                  <YStack gap="$2">
                    <XStack justifyContent="space-between" alignItems="center">
                      <Text fontWeight="bold" fontSize="$6" color="$color">
                        {entry.title}
                      </Text>
                      <Paragraph size="$2" color="$color" opacity={0.6}>
                        {new Date(entry.date).toLocaleDateString()}
                      </Paragraph>
                    </XStack>
                    <Paragraph numberOfLines={2} color="$color" opacity={0.8}>
                      {entry.content}
                    </Paragraph>
                    <XStack gap="$2" alignItems="center">
                      <IconSymbol name="clock.fill" size={14} color="$paper10" />
                      <Paragraph size="$1" color="$paper10">
                        Mood: {entry.mood}
                      </Paragraph>
                    </XStack>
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
