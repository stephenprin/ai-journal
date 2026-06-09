import { MOCK_ENTRIES } from '@/constants/mockData';
import { Fonts } from '@/constants/theme';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Button,
  H2,
  Paragraph,
  ScrollView,
  Theme,
  XStack,
  YStack,
  useTheme,
} from 'tamagui';
import { IconSymbol } from '@/components/ui/icon-symbol';

const JournalDetailContent = () => {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const theme = useTheme();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = MOCK_ENTRIES.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <YStack flex={1} justifyContent="center" alignItems="center" p="$4">
          <Paragraph>Entry not found</Paragraph>
          <Button onPress={() => router.back()}>Go Back</Button>
        </YStack>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <ScrollView flex={1} bg="$background">
        <YStack p="$4" gap="$4">
          <XStack alignItems="center" gap="$2">
            <Button
              circular
              icon={<IconSymbol name="chevron.left" size={24} color="$color" />}
              onPress={() => router.back()}
              variant="ghost"
            />
            <H2
              color="$color"
              style={{
                fontFamily: Fonts.rounded,
                flex: 1,
              }}
            >
              Entry Details
            </H2>
          </XStack>

          <YStack gap="$2" borderBottomWidth={1} borderColor="$borderColor" pb="$4">
            <Paragraph
              fontSize="$8"
              fontWeight="bold"
              color="$color"
              style={{ fontFamily: Fonts.serif }}
            >
              {entry.title}
            </Paragraph>
            <Paragraph color="$color" opacity={0.5}>
              {entry.date}
            </Paragraph>
          </YStack>

          <Paragraph
            fontSize="$5"
            lineHeight={28}
            color="$color"
            style={{ fontFamily: Fonts.sans }}
          >
            {entry.content}
          </Paragraph>
        </YStack>
      </ScrollView>
    </SafeAreaView>
  );
};

export default function JournalDetailScreen() {
  return (
    <Theme name="paper">
      <JournalDetailContent />
    </Theme>
  );
}
