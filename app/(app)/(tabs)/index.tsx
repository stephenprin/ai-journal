import React from 'react';
import { FlatList } from 'react-native';
import { Link } from 'expo-router';
import { YStack, Text, Theme, Card, H4, Paragraph, useTheme, XStack } from 'tamagui';
import { SafeAreaView } from 'react-native-safe-area-context';
import { mockEntries, JournalEntry } from '@/constants/mockData';
import { Fonts } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function HistoryScreen() {
  const theme = useTheme();

  const renderItem = ({ item }: { item: JournalEntry }) => (
    <Link href={`/journal/${item.id}`} asChild>
      <Card
        elevate
        size="$4"
        bordered
        mb="$3"
        pressStyle={{ scale: 0.98 }}
        backgroundColor="$background"
      >
        <Card.Header padded>
          <XStack jc="space-between" ai="center">
            <YStack f={1}>
              <H4 style={{ fontFamily: Fonts.rounded }}>{item.title}</H4>
              <Paragraph theme="alt2" size="$2">
                {new Date(item.date).toLocaleDateString()}
              </Paragraph>
            </YStack>
            <IconSymbol name="chevron.right" size={20} color={theme.color.get()} />
          </XStack>
        </Card.Header>
        <Card.Footer padded>
          <Paragraph numberOfLines={2} style={{ fontFamily: Fonts.serif }}>
            {item.content}
          </Paragraph>
        </Card.Footer>
      </Card>
    </Link>
  );

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <YStack f={1} p="$4">
          <Text
            fontSize="$9"
            fontWeight="bold"
            mb="$4"
            style={{ fontFamily: Fonts.rounded }}
          >
            History
          </Text>
          <FlatList
            data={mockEntries}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
          />
        </YStack>
      </SafeAreaView>
    </Theme>
  );
}
