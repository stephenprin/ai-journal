import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button, H2, Paragraph, Theme, XStack, YStack, Text, ScrollView } from 'tamagui';
import { SafeAreaView } from 'react-native-safe-area-context';
import { mockEntries } from '@/constants/mockData';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = mockEntries.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <Theme name="paper">
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6', justifyContent: 'center', alignItems: 'center' }}>
          <Text color="$paper10">Entry not found</Text>
          <Button onPress={() => router.back()} marginTop="$4">Go Back</Button>
        </SafeAreaView>
      </Theme>
    );
  }

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
        <YStack flex={1}>
          <XStack padding="$4" alignItems="center" gap="$4">
            <Button
              circular
              icon={<IconSymbol name="chevron.left" color="white" />}
              backgroundColor="$paper6"
              onPress={() => router.back()}
            />
            <H2 color="$paper10" flex={1}>{entry.title}</H2>
          </XStack>

          <ScrollView padding="$4">
            <YStack gap="$4">
              <Text color="$paper12" fontSize="$4">{entry.date}</Text>
              <Paragraph fontSize="$5" lineHeight={28} color="$paper11">
                {entry.content}
              </Paragraph>
            </YStack>
          </ScrollView>
        </YStack>
      </SafeAreaView>
    </Theme>
  );
}
