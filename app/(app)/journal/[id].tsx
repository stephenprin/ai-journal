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
  Spacer
} from 'tamagui';
import { SafeAreaView } from 'react-native-safe-area-context';
import { mockEntries } from '@/constants/mockData';
import { Fonts } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const theme = useTheme();

  // Sanitize id: it could be a string or an array of strings
  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = mockEntries.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <Theme name="paper">
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background?.get() || '#fdfaf6' }}>
          <YStack flex={1} padding="$4" justifyContent="center" alignItems="center">
            <H2 color="$color">Entry Not Found</H2>
            <Button onPress={() => router.back()} mt="$4">
              Go Back
            </Button>
          </YStack>
        </SafeAreaView>
      </Theme>
    );
  }

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background?.get() || '#fdfaf6' }}>
        <ScrollView flex={1}>
          <YStack padding="$4" gap="$4">
            <XStack alignItems="center" gap="$2">
              <Button
                circular
                size="$3"
                icon={<IconSymbol name="chevron.left" size={20} color={theme.color?.get() || '#3b3b3b'} />}
                onPress={() => router.back()}
                backgroundColor="transparent"
                pressStyle={{ backgroundColor: '$backgroundHover' }}
              />
              <Text color="$color" opacity={0.5}>Back to History</Text>
            </XStack>

            <YStack gap="$2" mt="$2">
              <Text color="$paper10" fontWeight="bold" size="$2">
                {entry.date}
              </Text>
              <H2 color="$color" style={{ fontFamily: Fonts?.rounded }}>
                {entry.title}
              </H2>
            </YStack>

            <Spacer size="$2" />

            <Paragraph
              color="$color"
              size="$5"
              lineHeight={28}
              style={{ fontFamily: Fonts?.serif }}
            >
              {entry.content}
            </Paragraph>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
