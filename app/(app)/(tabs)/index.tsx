import React from 'react';
import { FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Card,
  H2,
  H3,
  Paragraph,
  Theme,
  YStack,
  useTheme,
  XStack,
  Text
} from 'tamagui';
import { useRouter } from 'expo-router';
import { mockEntries, JournalEntry } from '@/constants/mockData';
import { IconSymbol } from '@/components/ui/icon-symbol';

function HistoryContent() {
  const router = useRouter();
  const theme = useTheme();

  const renderItem = ({ item }: { item: JournalEntry }) => (
    <Card
      elevate
      p="$4"
      mb="$4"
      onPress={() => router.push(`/(app)/journal/${item.id}`)}
      backgroundColor="$background"
      borderColor="$borderColor"
      borderWidth={1}
    >
      <YStack gap="$2">
        <XStack jc="space-between" ai="center">
          <H3 color="$color">{item.title}</H3>
          <IconSymbol name="chevron.right" size={20} color={theme.color.get()} />
        </XStack>
        <Text color="$color" opacity={0.6} size="$2">{item.date}</Text>
        <Paragraph color="$color" numberOfLines={2} opacity={0.8}>
          {item.content}
        </Paragraph>
      </YStack>
    </Card>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <YStack f={1} p="$4">
        <H2 color="$color" mb="$4">Journal History</H2>
        <FlatList
          data={mockEntries}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
        />
      </YStack>
    </SafeAreaView>
  );
}

export default function HistoryScreen() {
  return (
    <Theme name="paper">
      <HistoryContent />
    </Theme>
  );
}
