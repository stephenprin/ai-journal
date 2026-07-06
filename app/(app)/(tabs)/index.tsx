import { FlatList } from 'react-native';
import { Card, H2, Paragraph, Theme, XStack, YStack, Text, useTheme } from 'tamagui';
import { MOCK_ENTRIES, JournalEntry } from '@/constants/mockData';
import { Link } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

function InnerHistory() {
  const theme = useTheme();
  const renderItem = ({ item }: { item: JournalEntry }) => (
    <Link href={`/journal/${item.id}`} asChild>
      <Card elevate bordered animation="bouncy" size="$4" marginVertical="$2" pressStyle={{ scale: 0.98 }}>
        <Card.Header padded>
          <XStack justifyContent="space-between" alignItems="center">
            <H2 size="$6" color="$color">
              {item.title}
            </H2>
            <Text color="$paper12" size="$2">
              {item.date}
            </Text>
          </XStack>
        </Card.Header>
        <Card.Footer padded>
          <Paragraph numberOfLines={2} color="$color" opacity={0.8}>
            {item.content}
          </Paragraph>
        </Card.Footer>
      </Card>
    </Link>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <YStack f={1} padding="$4" backgroundColor="$background">
        <H2 marginBottom="$4" color="$color">
          Journal History
        </H2>
        <FlatList
          data={MOCK_ENTRIES}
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
      <InnerHistory />
    </Theme>
  );
}
