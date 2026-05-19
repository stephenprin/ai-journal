import { FlatList, SafeAreaView } from 'react-native';
import { Theme, Card, YStack, Text, H2, Paragraph, useTheme, XStack } from 'tamagui';
import { useRouter } from 'expo-router';
import { mockJournalEntries, JournalEntry } from '@/constants/mockData';
import { Fonts } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function HistoryScreen() {
  const router = useRouter();
  const theme = useTheme();

  const renderItem = ({ item }: { item: JournalEntry }) => (
    <Card
      elevate
      bordered
      animation="bouncy"
      size="$4"
      mb="$4"
      onPress={() => router.push(`/journal/${item.id}`)}
      hoverStyle={{ scale: 0.98 }}
      pressStyle={{ scale: 0.95 }}
    >
      <Card.Header padded>
        <XStack jc="space-between" ai="center">
          <Text style={{ fontFamily: Fonts.rounded, opacity: 0.6 }}>{item.date}</Text>
          <IconSymbol name="chevron.right" size={16} color={theme.color.get()} />
        </XStack>
        <H2 style={{ fontFamily: Fonts.rounded }}>{item.title}</H2>
      </Card.Header>
      <Card.Footer padded>
        <Paragraph numberOfLines={2} style={{ fontFamily: Fonts.serif }}>
          {item.content}
        </Paragraph>
      </Card.Footer>
    </Card>
  );

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <YStack f={1} p="$4">
          <H2 mb="$4" style={{ fontFamily: Fonts.rounded }}>Journal History</H2>
          <FlatList
            data={mockJournalEntries}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        </YStack>
      </SafeAreaView>
    </Theme>
  );
}
