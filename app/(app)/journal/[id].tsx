import { MOCK_JOURNAL_ENTRIES } from '@/constants/mockData';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button, H2, Paragraph, Theme, XStack, YStack, Text, ScrollView } from 'tamagui';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const entry = MOCK_JOURNAL_ENTRIES.find((e) => e.id === id);

  if (!entry) {
    return (
      <Theme name="paper">
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
          <YStack f={1} jc="center" ai="center" p="$4" space="$4">
            <Text fontSize="$6">Entry not found</Text>
            <Button onPress={() => router.back()}>Go Back</Button>
          </YStack>
        </SafeAreaView>
      </Theme>
    );
  }

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
        <YStack f={1}>
          <XStack p="$4" ai="center" space="$2">
            <Button
              icon={<IconSymbol name="chevron.left" color="black" size={24} />}
              onPress={() => router.back()}
              circular
              chromeless
            />
            <Text fontSize="$4" fontWeight="bold">Journal Entry</Text>
          </XStack>

          <ScrollView f={1} p="$4">
            <YStack space="$4">
              <YStack>
                <H2 color="$color">{entry.title}</H2>
                <Text fontSize="$3" color="$color" opacity={0.6}>
                  {entry.date}
                </Text>
              </YStack>

              <Paragraph fontSize="$5" lineHeight={24} color="$color">
                {entry.content}
              </Paragraph>
            </YStack>
          </ScrollView>
        </YStack>
      </SafeAreaView>
    </Theme>
  );
}
