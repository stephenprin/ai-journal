import { IconSymbol } from '@/components/ui/icon-symbol';
import { mockJournalEntries } from '@/constants/mockData';
import { Fonts } from '@/constants/theme';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, H2, Paragraph, ScrollView, Text, Theme, XStack, YStack } from 'tamagui';

export default function EntryDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const entry = mockJournalEntries.find((e) => e.id === id);

  if (!entry) {
    return (
      <Theme name="paper">
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
          <YStack flex={1} justifyContent="center" alignItems="center" p="$4">
            <Text>Entry not found</Text>
            <Button mt="$4" onPress={() => router.back()}>Go Back</Button>
          </YStack>
        </SafeAreaView>
      </Theme>
    );
  }

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
        <YStack p="$4" borderBottomWidth={1} borderColor="$borderColor">
          <XStack alignItems="center" gap="$2">
            <Button
              circular
              icon={<IconSymbol name="chevron.left" size={24} color="$color" />}
              onPress={() => router.back()}
              chromeless
            />
            <H2 style={{ fontFamily: Fonts.rounded }} flex={1}>{entry.title}</H2>
          </XStack>
          <XStack mt="$2" ml="$10" alignItems="center" gap="$4">
            <XStack alignItems="center" gap="$1">
              <IconSymbol name="calendar" size={14} color="$color" opacity={0.6} />
              <Text fontSize={14} color="$color" opacity={0.6}>
                {new Date(entry.date).toLocaleDateString()}
              </Text>
            </XStack>
            {entry.mood && (
              <XStack alignItems="center" gap="$1">
                <Text
                  fontSize={12}
                  px="$2"
                  py="$0.5"
                  borderRadius="$4"
                  backgroundColor="$paper4"
                  color="$paper10"
                >
                  {entry.mood}
                </Text>
              </XStack>
            )}
          </XStack>
        </YStack>

        <ScrollView flex={1} backgroundColor="$background">
          <YStack p="$4">
            <Paragraph
              fontSize={18}
              lineHeight={28}
              color="$color"
              style={{ fontFamily: Fonts.serif }}
            >
              {entry.content}
            </Paragraph>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
