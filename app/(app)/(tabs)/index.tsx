import { FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import {
  Card,
  H2,
  Paragraph,
  Theme,
  YStack,
  XStack,
  Text,
  useTheme
} from 'tamagui';
import { SafeAreaView } from 'react-native-safe-area-context';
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
      onPress={() => router.push(`/journal/${item.id}`)}
      backgroundColor="$background"
    >
      <YStack gap="$2">
        <XStack justifyContent="space-between" alignItems="center">
          <Text fontWeight="bold" fontSize="$6" color="$color">
            {item.title}
          </Text>
          <Text fontSize="$3" color="$color" opacity={0.6}>
            {item.date}
          </Text>
        </XStack>
        <Paragraph numberOfLines={2} color="$color" opacity={0.8}>
          {item.content}
        </Paragraph>
        <XStack justifyContent="flex-end">
          <IconSymbol name="chevron.right" size={20} color={theme.color.get()} />
        </XStack>
      </YStack>
    </Card>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <YStack flex={1} p="$4" gap="$4">
        <H2 color="$color">History</H2>
        <FlatList
          data={mockEntries}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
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
