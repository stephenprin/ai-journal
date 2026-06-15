import { FlatList } from 'react-native';
import { Card, H2, Paragraph, Theme, XStack, YStack, Text, Button } from 'tamagui';
import { Link } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { mockEntries, JournalEntry } from '@/constants/mockData';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function HistoryScreen() {
  const renderItem = ({ item }: { item: JournalEntry }) => (
    <Link href={`/journal/${item.id}`} asChild>
      <Card elevate bordered animation="bouncy" scale={0.9} hoverStyle={{ scale: 0.92 }} pressStyle={{ scale: 0.88 }} marginBottom="$4" marginHorizontal="$4">
        <Card.Header padded>
          <XStack justifyContent="space-between" alignItems="center">
            <H2 size="$6" color="$paper10">{item.title}</H2>
            <Text color="$paper12" fontSize="$3">{item.date}</Text>
          </XStack>
        </Card.Header>
        <Card.Footer padded>
          <Paragraph theme="alt1" numberOfLines={2} color="$paper11">
            {item.content}
          </Paragraph>
        </Card.Footer>
        <Card.Background />
      </Card>
    </Link>
  );

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
        <YStack flex={1} paddingVertical="$4">
          <XStack paddingHorizontal="$4" marginBottom="$4" justifyContent="space-between" alignItems="center">
            <H2 color="$paper10">Journal History</H2>
            <Link href="/new-entry" asChild>
              <Button circular icon={<IconSymbol name="plus" color="white" />} backgroundColor="$paper6" />
            </Link>
          </XStack>
          <FlatList
            data={mockEntries}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        </YStack>
      </SafeAreaView>
    </Theme>
  );
}
