import { FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, H3, Paragraph, Text, Theme, XStack, YStack, useTheme } from 'tamagui';
import { useRouter } from 'expo-router';
import { mockEntries } from '@/constants/mockData';
import { IconSymbol } from '@/components/ui/icon-symbol';

function HistoryContent() {
  const router = useRouter();
  const theme = useTheme();

  const renderItem = ({ item }: { item: typeof mockEntries[0] }) => (
    <Card
      elevate
      bordered
      padding="$4"
      marginVertical="$2"
      onPress={() => router.push(`/(app)/journal/${item.id}`)}
      animation="quick"
      pressStyle={{ scale: 0.98 }}
    >
      <YStack gap="$2">
        <XStack justifyContent="space-between" alignItems="center">
          <H3 color="$color" numberOfLines={1} flex={1}>{item.title}</H3>
          <Text color="$color" opacity={0.5} fontSize="$2">
            {new Date(item.date).toLocaleDateString()}
          </Text>
        </XStack>
        <Paragraph color="$color" opacity={0.7} numberOfLines={2}>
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
      <YStack flex={1} padding="$4">
        <H3 marginBottom="$4" color="$color">Journal History</H3>
        <FlatList
          data={mockEntries}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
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
