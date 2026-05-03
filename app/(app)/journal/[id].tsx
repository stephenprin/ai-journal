import { mockJournalEntries } from '@/constants/mockData';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button, H2, Paragraph, ScrollView, Text, Theme, XStack, YStack } from 'tamagui';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = mockJournalEntries.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <Theme name="paper">
        <SafeAreaView style={{ flex: 1, backgroundColor: '$background' }}>
          <YStack f={1} ai="center" jc="center" p="$4" bg="$background">
            <Text color="$color">Entry not found</Text>
            <Button mt="$4" onPress={() => router.back()}>Go Back</Button>
          </YStack>
        </SafeAreaView>
      </Theme>
    );
  }

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '$background' }}>
        <YStack f={1} bg="$background">
          <XStack p="$4" ai="center" gap="$4" borderBottomWidth={1} borderColor="$borderColor">
            <Button
              icon={<IconSymbol name="chevron.left" color="$paper10" />}
              circular
              onPress={() => router.back()}
              backgroundColor="transparent"
            />
            <H2 f={1} size="$6" color="$color" numberOfLines={1}>{entry.title}</H2>
          </XStack>

          <ScrollView p="$4">
            <YStack gap="$4">
              <Paragraph theme="alt2" color="$paper10">{entry.date}</Paragraph>
              <Text fontSize="$5" lineHeight={24} color="$color">
                {entry.content}
              </Text>
            </YStack>
          </ScrollView>
        </YStack>
      </SafeAreaView>
    </Theme>
  );
}
