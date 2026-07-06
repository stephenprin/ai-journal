import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button, H2, Paragraph, Theme, XStack, YStack, Text, ScrollView, useTheme } from 'tamagui';
import { MOCK_ENTRIES } from '@/constants/mockData';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IconSymbol } from '@/components/ui/icon-symbol';

function InnerDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const theme = useTheme();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = MOCK_ENTRIES.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <YStack f={1} ai="center" jc="center" padding="$4">
          <Text color="$color">Entry not found</Text>
          <Button mt="$4" onPress={() => router.back()}>Go Back</Button>
        </YStack>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <YStack f={1} backgroundColor="$background">
        <XStack padding="$4" alignItems="center" space="$2">
          <Button
            circular
            icon={<IconSymbol name="chevron.left" size={24} color={theme.color.get()} />}
            onPress={() => router.back()}
            backgroundColor="transparent"
          />
          <H2 f={1} color="$color" numberOfLines={1}>{entry.title}</H2>
        </XStack>

        <ScrollView padding="$4">
          <YStack space="$4">
            <Text color="$paper12" size="$3">{entry.date}</Text>
            <Paragraph color="$color" size="$5" lineHeight="$7">
              {entry.content}
            </Paragraph>
          </YStack>
        </ScrollView>
      </YStack>
    </SafeAreaView>
  );
}

export default function JournalDetailScreen() {
  return (
    <Theme name="paper">
      <InnerDetail />
    </Theme>
  );
}
