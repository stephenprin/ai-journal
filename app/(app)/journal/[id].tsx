import { MOCK_JOURNAL_ENTRIES } from '@/constants/mockData';
import { Fonts } from '@/constants/theme';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Button,
  H1,
  Paragraph,
  ScrollView,
  Theme,
  XStack,
  YStack,
  useTheme,
} from 'tamagui';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const theme = useTheme();
  const router = useRouter();

  const entry = MOCK_JOURNAL_ENTRIES.find((e) => e.id === (Array.isArray(id) ? id[0] : id));

  if (!entry) {
    return (
      <Theme name="paper">
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
          <YStack flex={1} jc="center" ai="center" p="$4">
            <Paragraph>Entry not found</Paragraph>
            <Button onPress={() => router.back()}>Go Back</Button>
          </YStack>
        </SafeAreaView>
      </Theme>
    );
  }

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <ScrollView flex={1} bg="$background">
          <YStack p="$4" gap="$4">
            <XStack ai="center" gap="$2">
              <Button
                circular
                size="$3"
                icon={<IconSymbol name="chevron.left" size={20} color={theme.color.get()} />}
                onPress={() => router.back()}
                backgroundColor="transparent"
                pressStyle={{ backgroundColor: '$backgroundHover' }}
              />
              <Paragraph color="$color" size="$4" opacity={0.6}>
                Back to History
              </Paragraph>
            </XStack>

            <YStack gap="$2">
              <Paragraph color="$color" size="$3" opacity={0.6}>
                {entry.date}
              </Paragraph>
              <H1
                color="$color"
                style={{
                  fontFamily: Fonts.rounded,
                }}
              >
                {entry.title}
              </H1>
            </YStack>

            <Paragraph color="$color" size="$5" lineHeight={24} opacity={0.9}>
              {entry.content}
            </Paragraph>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
