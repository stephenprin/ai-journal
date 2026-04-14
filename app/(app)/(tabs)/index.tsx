import { MOCK_JOURNAL_ENTRIES } from '@/constants/mockData';
import { Fonts } from '@/constants/theme';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Card,
  H2,
  Paragraph,
  ScrollView,
  Text,
  Theme,
  XStack,
  YStack,
} from 'tamagui';

export default function HistoryScreen() {
  const router = useRouter();

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
        <YStack flex={1} p="$4" gap="$4">
          <YStack gap="$1">
            <H2
              style={{
                fontFamily: Fonts.serif,
                color: '$paper11',
              }}>
              Journal History
            </H2>
            <Paragraph opacity={0.6}>Your past reflections and memories</Paragraph>
          </YStack>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}>
            <YStack gap="$4">
              {MOCK_JOURNAL_ENTRIES.map((entry) => (
                <Card
                  key={entry.id}
                  elevate
                  p="$4"
                  backgroundColor="$background"
                  borderColor="$borderColor"
                  onPress={() => router.push(`/(app)/journal/${entry.id}`)}
                  pressStyle={{ scale: 0.98 }}>
                  <YStack gap="$2">
                    <XStack justifyContent="space-between" alignItems="center">
                      <Text
                        style={{
                          fontFamily: Fonts.serif,
                          fontSize: 18,
                          fontWeight: 'bold',
                          color: '$paper10',
                        }}>
                        {entry.title}
                      </Text>
                      <Text
                        style={{
                          fontSize: 12,
                          color: '$paper11',
                          opacity: 0.5,
                        }}>
                        {entry.date}
                      </Text>
                    </XStack>
                    <Paragraph
                      numberOfLines={2}
                      style={{
                        fontSize: 14,
                        color: '$paper11',
                        opacity: 0.8,
                      }}>
                      {entry.content}
                    </Paragraph>
                    <XStack>
                      <Text
                        style={{
                          fontSize: 12,
                          fontStyle: 'italic',
                          color: '$paper5',
                        }}>
                        Mood: {entry.mood}
                      </Text>
                    </XStack>
                  </YStack>
                </Card>
              ))}
            </YStack>
          </ScrollView>
        </YStack>
      </SafeAreaView>
    </Theme>
  );
}
