import React from 'react';
import { useLocalSearchParams, Stack } from 'expo-router';
import { YStack, Text, Theme, ScrollView, useTheme } from 'tamagui';
import { SafeAreaView } from 'react-native-safe-area-context';
import { mockEntries } from '@/constants/mockData';
import { Fonts } from '@/constants/theme';

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const theme = useTheme();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = mockEntries.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <Theme name="paper">
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
          <YStack f={1} ai="center" jc="center" p="$4">
            <Text>Entry not found</Text>
          </YStack>
        </SafeAreaView>
      </Theme>
    );
  }

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <Stack.Screen options={{ title: 'Journal Entry', headerTintColor: theme.color.get() }} />
        <ScrollView>
          <YStack p="$4" gap="$4">
            <Text fontSize="$8" fontWeight="bold" style={{ fontFamily: Fonts.rounded }}>
              {entry.title}
            </Text>
            <Text color="$color" opacity={0.6} fontSize="$3">
              {new Date(entry.date).toLocaleDateString()}
            </Text>
            <Text fontSize="$5" lineHeight={24} style={{ fontFamily: Fonts.serif }}>
              {entry.content}
            </Text>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
