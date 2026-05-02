import { MOCK_ENTRIES } from '@/constants/mockData';
import { useRouter } from 'expo-router';
import { Card, H2, Paragraph, ScrollView, Theme, YStack } from 'tamagui';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HistoryScreen() {
  const router = useRouter();

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
        <ScrollView backgroundColor="$background">
          <YStack p="$4" gap="$4">
            <H2 color="$color">Journal History</H2>
            {MOCK_ENTRIES.map((entry) => (
              <Card
                key={entry.id}
                elevate
                p="$4"
                onPress={() => router.push(`/journal/${entry.id}`)}
                backgroundColor="$backgroundHover"
                borderColor="$borderColor"
                borderWidth={1}
              >
                <YStack gap="$2">
                  <H2 size="$6" color="$color">{entry.title}</H2>
                  <Paragraph color="$color" opacity={0.6}>{entry.date}</Paragraph>
                  <Paragraph color="$color" numberOfLines={2}>
                    {entry.content}
                  </Paragraph>
                </YStack>
              </Card>
            ))}
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
