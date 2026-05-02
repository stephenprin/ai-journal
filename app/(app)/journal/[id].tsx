import { MOCK_ENTRIES } from '@/constants/mockData';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button, H2, Paragraph, ScrollView, Theme, XStack, YStack } from 'tamagui';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = MOCK_ENTRIES.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <Theme name="paper">
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
          <YStack flex={1} jc="center" ai="center" p="$4">
            <H2 color="$color">Entry not found</H2>
            <Button mt="$4" onPress={() => router.back()}>Go Back</Button>
          </YStack>
        </SafeAreaView>
      </Theme>
    );
  }

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
        <XStack p="$4" ai="center" gap="$2">
          <Button
            circular
            icon={<IconSymbol name="chevron.left" color="$color" size={24} />}
            onPress={() => router.back()}
            chromeless
          />
          <H2 color="$color" f={1} numberOfLines={1}>{entry.title}</H2>
        </XStack>
        <ScrollView backgroundColor="$background" p="$4">
          <YStack gap="$4">
            <Paragraph color="$color" opacity={0.6}>{entry.date}</Paragraph>
            <Paragraph color="$color" size="$5" lineHeight={24}>
              {entry.content}
            </Paragraph>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
