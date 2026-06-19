import { mockEntries } from '@/constants/mockData';
import { useRouter } from 'expo-router';
import { FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, H2, Paragraph, Text, Theme, XStack, YStack, useTheme } from 'tamagui';

export default function HistoryScreen() {
  return (
    <Theme name="paper">
      <HistoryContent />
    </Theme>
  );
}

function HistoryContent() {
  const router = useRouter();
  const theme = useTheme();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <YStack f={1} p="$4" gap="$4">
        <H2 color="$color" fontFamily="$rounded">Journal History</H2>
        <FlatList
          data={mockEntries}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Card
              elevate
              bordered
              p="$4"
              mb="$4"
              onPress={() => router.push(`/journal/${item.id}`)}
              hoverStyle={{ scale: 0.98 }}
              pressStyle={{ scale: 0.95 }}
            >
              <YStack gap="$2">
                <XStack jc="space-between" ai="center">
                  <Text fontWeight="bold" fontSize="$6" color="$color" fontFamily="$serif">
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
  );
}
