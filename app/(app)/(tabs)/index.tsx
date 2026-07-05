import { MOCK_JOURNAL_ENTRIES } from '@/constants/mockData';
import { useRouter } from 'expo-router';
import { FlatList } from 'react-native';
import { Card, H2, Paragraph, Theme, XStack, YStack, Text } from 'tamagui';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HistoryScreen() {
  const router = useRouter();

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
        <YStack f={1} p="$4" space="$4">
          <H2>Journal History</H2>
          <FlatList
            data={MOCK_JOURNAL_ENTRIES}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <Card
                elevate
                bordered
                p="$4"
                mb="$4"
                onPress={() => router.push(`/journal/${item.id}`)}
                animation="bouncy"
                hoverStyle={{ scale: 0.98 }}
                pressStyle={{ scale: 0.95 }}
              >
                <YStack space="$2">
                  <XStack jc="space-between" ai="center">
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
                </YStack>
              </Card>
            )}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        </YStack>
      </SafeAreaView>
    </Theme>
  );
}
