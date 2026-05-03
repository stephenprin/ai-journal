import { mockJournalEntries } from '@/constants/mockData';
import { useRouter } from 'expo-router';
import { FlatList } from 'react-native';
import { Card, H2, Paragraph, Text, Theme, YStack, View } from 'tamagui';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HistoryScreen() {
  const router = useRouter();

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '$background' }}>
        <YStack f={1} p="$4" gap="$4" bg="$background">
          <H2 color="$color">Journal History</H2>
          <FlatList
            data={mockJournalEntries}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <Card
                elevate
                bordered
                mb="$4"
                onPress={() => router.push(`/journal/${item.id}`)}
                backgroundColor="$background"
              >
                <Card.Header padded>
                  <H2 size="$6" color="$color">{item.title}</H2>
                  <Paragraph theme="alt2" color="$paper10">{item.date}</Paragraph>
                </Card.Header>
                <View p="$4" pt={0}>
                  <Text numberOfLines={2} color="$color">
                    {item.content}
                  </Text>
                </View>
              </Card>
            )}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        </YStack>
      </SafeAreaView>
    </Theme>
  );
}
