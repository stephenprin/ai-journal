import { useRouter } from 'expo-router';
import { FlatList } from 'react-native';
import { Card, H2, H3, Paragraph, Text, Theme, XStack, YStack } from 'tamagui';
import { mockEntries, JournalEntry } from '@/constants/mockData';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HistoryScreen() {
  const router = useRouter();

  const renderItem = ({ item }: { item: JournalEntry }) => (
    <Card
      elevate
      bordered
      padding="$4"
      marginBottom="$3"
      onPress={() => router.push(`/(app)/journal/${item.id}` as any)}
      hoverStyle={{ scale: 0.98 }}
      pressStyle={{ scale: 0.95 }}
    >
      <YStack gap="$2">
        <XStack justifyContent="space-between" alignItems="center">
          <H3 numberOfLines={1} flex={1}>{item.title}</H3>
          <Text fontSize="$2" color="$gray10">{item.date}</Text>
        </XStack>
        <Paragraph numberOfLines={2} opacity={0.7}>
          {item.content}
        </Paragraph>
        <XStack gap="$2" alignItems="center">
          <IconSymbol name="pencil" size={16} color="$paper10" />
          <Text fontSize="$2" fontWeight="bold" color="$paper10">
            {item.mood}
          </Text>
        </XStack>
      </YStack>
    </Card>
  );

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
        <YStack flex={1} padding="$4" gap="$4">
          <XStack alignItems="center" gap="$2">
            <IconSymbol name="book.fill" size={32} color="$paper10" />
            <H2>Journal History</H2>
          </XStack>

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
