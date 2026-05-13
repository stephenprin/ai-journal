import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Card,
  H1,
  H3,
  Paragraph,
  Text,
  Theme,
  XStack,
  YStack,
  useTheme,
} from 'tamagui';

import { IconSymbol } from '@/components/ui/icon-symbol';
import { MOCK_JOURNAL_ENTRIES, JournalEntry } from '@/constants/mockData';
import { Fonts } from '@/constants/theme';

export default function HistoryScreen() {
  const router = useRouter();
  const theme = useTheme();

  const renderItem = ({ item }: { item: JournalEntry }) => (
    <Card
      elevate
      bordered
      animation="bouncy"
      size="$4"
      scale={0.9}
      hoverStyle={{ scale: 0.925 }}
      pressStyle={{ scale: 0.875 }}
      mb="$4"
      onPress={() => router.push(`/(app)/journal/${item.id}`)}
      backgroundColor="$background"
    >
      <Card.Header padded>
        <XStack justifyContent="space-between" alignItems="center">
          <YStack flex={1}>
            <H3 fontFamily={Fonts.rounded}>{item.title}</H3>
            <Text opacity={0.6} fontSize="$2">
              {item.date}
            </Text>
          </YStack>
          <IconSymbol name="chevron.right" size={24} color={theme.color.get()} />
        </XStack>
      </Card.Header>
      <Card.Footer padded>
        <Paragraph numberOfLines={2} opacity={0.8}>
          {item.content}
        </Paragraph>
      </Card.Footer>
    </Card>
  );

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <YStack flex={1} p="$4" gap="$4">
          <H1 fontFamily={Fonts.rounded} color="$color">
            Journal History
          </H1>
          <FlatList
            data={MOCK_JOURNAL_ENTRIES}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingBottom: 20 }}
            showsVerticalScrollIndicator={false}
          />
        </YStack>
      </SafeAreaView>
    </Theme>
  );
}
