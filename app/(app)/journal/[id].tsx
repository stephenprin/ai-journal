import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  Button,
  H2,
  Paragraph,
  Theme,
  YStack,
  XStack,
  Text,
  useTheme,
  ScrollView,
  Separator
} from 'tamagui';
import { SafeAreaView } from 'react-native-safe-area-context';
import { mockEntries } from '@/constants/mockData';
import { IconSymbol } from '@/components/ui/icon-symbol';

function JournalDetailContent() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const theme = useTheme();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = mockEntries.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <YStack flex={1} p="$4" justifyContent="center" alignItems="center" gap="$4">
          <Text color="$color">Entry not found</Text>
          <Button onPress={() => router.back()}>Go Back</Button>
        </YStack>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <YStack flex={1} p="$4" gap="$4">
        <XStack alignItems="center" gap="$2">
          <Button
            circular
            icon={<IconSymbol name="chevron.left" size={24} color={theme.color.get()} />}
            onPress={() => router.back()}
            backgroundColor="transparent"
          />
          <H2 color="$color" flex={1}>{entry.title}</H2>
        </XStack>

        <XStack gap="$2" alignItems="center" px="$2">
          <IconSymbol name="clock.fill" size={16} color={theme.color.get()} />
          <Text color="$color" opacity={0.6}>{entry.date}</Text>
        </XStack>

        <Separator borderColor="$borderColor" />

        <ScrollView flex={1} px="$2">
          <Paragraph color="$color" fontSize="$5" lineHeight={24}>
            {entry.content}
          </Paragraph>
        </ScrollView>
      </YStack>
    </SafeAreaView>
  );
}

export default function JournalDetailScreen() {
  return (
    <Theme name="paper">
      <JournalDetailContent />
    </Theme>
  );
}
