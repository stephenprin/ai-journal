import { MOCK_JOURNAL_ENTRIES, JournalEntry } from '@/constants/mockData';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, H2, Paragraph, Text, Theme, YStack, useTheme } from 'tamagui';

function HistoryInner() {
  const router = useRouter();
  const theme = useTheme();

  const renderItem = ({ item }: { item: JournalEntry }) => (
    <Card
      elevate
      bordered
      p="$4"
      m="$2"
      onPress={() => router.push(`/journal/${item.id}`)}
      hoverStyle={{ scale: 0.98 }}
      pressStyle={{ scale: 0.95 }}
    >
      <YStack gap="$2">
        <Text fontSize="$3" color="$color" opacity={0.6}>
          {item.date}
        </Text>
        <H2 fontSize="$6" color="$color">
          {item.title}
        </H2>
        <Paragraph numberOfLines={2} color="$color" opacity={0.8}>
          {item.content}
        </Paragraph>
      </YStack>
    </Card>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <YStack flex={1} p="$2">
        <H2 p="$4" color="$color">History</H2>
        <FlatList
          data={MOCK_JOURNAL_ENTRIES}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </YStack>
    </SafeAreaView>
  );
}

export default function HistoryScreen() {
  return (
    <Theme name="paper">
      <HistoryInner />
    </Theme>
  );
}
