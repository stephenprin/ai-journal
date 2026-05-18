import { FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import {
  Card,
  H2,
  Paragraph,
  Theme,
  YStack,
  Text,
  XStack,
  useTheme
} from 'tamagui';
import { SafeAreaView } from 'react-native-safe-area-context';
import { mockEntries, JournalEntry } from '@/constants/mockData';
import { Fonts } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function HistoryScreen() {
  const router = useRouter();
  const theme = useTheme();

  const renderItem = ({ item }: { item: JournalEntry }) => (
    <Card
      elevate
      bordered
      animation="quick"
      pressStyle={{ scale: 0.98 }}
      onPress={() => router.push(`/(app)/journal/${item.id}`)}
      mb="$4"
      backgroundColor="$background"
    >
      <Card.Header padded>
        <XStack justifyContent="space-between" alignItems="center">
          <H2 size="$5" color="$color" style={{ fontFamily: Fonts?.rounded }}>
            {item.title}
          </H2>
          <Text color="$color" opacity={0.5} size="$2">
            {item.date}
          </Text>
        </XStack>
      </Card.Header>
      <Card.Footer padded>
        <Paragraph color="$color" numberOfLines={2} opacity={0.7}>
          {item.content}
        </Paragraph>
      </Card.Footer>
      <XStack position="absolute" right="$3" bottom="$3">
        <IconSymbol name="chevron.right" size={20} color={theme.paper10?.get() || '#3b3b3b'} />
      </XStack>
    </Card>
  );

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background?.get() || '#fdfaf6' }}>
        <YStack flex={1} padding="$4" gap="$4">
          <H2 color="$color" style={{ fontFamily: Fonts?.rounded }}>
            Journal History
          </H2>
          <FlatList
            data={mockEntries}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        </YStack>
      </SafeAreaView>
    </Theme>
  );
}
