import { IconSymbol } from '@/components/ui/icon-symbol';
import { MOCK_JOURNAL_ENTRIES } from '@/constants/mockData';
import { Fonts } from '@/constants/theme';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Button,
  H2,
  Paragraph,
  ScrollView,
  Separator,
  Text,
  Theme,
  XStack,
  YStack,
} from 'tamagui';

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const entry = MOCK_JOURNAL_ENTRIES.find((e) => e.id === id);

  if (!entry) {
    return (
      <Theme name="paper">
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
          <YStack flex={1} alignItems="center" justifyContent="center" p="$4">
            <Text>Entry not found</Text>
            <Button mt="$4" onPress={() => router.back()}>
              Go Back
            </Button>
          </YStack>
        </SafeAreaView>
      </Theme>
    );
  }

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
        <YStack flex={1}>
          <XStack p="$4" alignItems="center" gap="$2">
            <Button
              circular
              icon={<IconSymbol name="chevron.left" color="$paper10" size={24} />}
              onPress={() => router.back()}
              backgroundColor="transparent"
            />
            <Text style={{ fontFamily: Fonts.serif, fontSize: 18, color: '$paper11' }}>
              Back to History
            </Text>
          </XStack>

          <ScrollView flex={1} p="$4">
            <YStack gap="$4" pb="$8">
              <YStack gap="$2">
                <Text style={{ fontSize: 14, color: '$paper5', fontWeight: 'bold' }}>
                  {entry.date}
                </Text>
                <H2 style={{ fontFamily: Fonts.serif, color: '$paper11' }}>{entry.title}</H2>
                <XStack alignItems="center" gap="$2">
                   <IconSymbol name="book.fill" color="$paper5" size={16} />
                   <Text style={{ fontSize: 14, color: '$paper5', fontStyle: 'italic' }}>
                    Mood: {entry.mood}
                  </Text>
                </XStack>
              </YStack>

              <Separator borderColor="$borderColor" />

              <Paragraph
                style={{
                  fontFamily: Fonts.serif,
                  fontSize: 18,
                  lineHeight: 28,
                  color: '$paper11',
                }}>
                {entry.content}
              </Paragraph>
            </YStack>
          </ScrollView>
        </YStack>
      </SafeAreaView>
    </Theme>
  );
}
