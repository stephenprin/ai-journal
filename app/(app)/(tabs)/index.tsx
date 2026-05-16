import { MOCK_JOURNAL_ENTRIES } from '@/constants/mockData';
import { Fonts } from '@/constants/theme';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Card,
  H1,
  Paragraph,
  ScrollView,
  Theme,
  YStack,
  useTheme,
} from 'tamagui';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function HistoryScreen() {
  const theme = useTheme();
  const router = useRouter();

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <ScrollView flex={1} bg="$background">
          <YStack p="$4" gap="$4">
            <H1
              color="$color"
              style={{
                fontFamily: Fonts.rounded,
              }}
            >
              History
            </H1>
            <YStack gap="$3">
              {MOCK_JOURNAL_ENTRIES.map((entry) => (
                <Card
                  key={entry.id}
                  elevate
                  bordered
                  onPress={() => router.push(`/(app)/journal/${entry.id}`)}
                  backgroundColor="$background"
                  animation="lazy"
                  pressStyle={{ scale: 0.98 }}
                >
                  <Card.Header padded>
                    <YStack gap="$1">
                      <Paragraph color="$color" size="$3" opacity={0.6}>
                        {entry.date}
                      </Paragraph>
                      <Paragraph
                        color="$color"
                        size="$6"
                        style={{ fontFamily: Fonts.rounded, fontWeight: 'bold' }}
                      >
                        {entry.title}
                      </Paragraph>
                    </YStack>
                  </Card.Header>
                  <Card.Body padded pt={0}>
                    <Paragraph color="$color" numberOfLines={2} opacity={0.8}>
                      {entry.content}
                    </Paragraph>
                  </Card.Body>
                  <Card.Footer padded pt={0}>
                     <IconSymbol name="chevron.right" size={20} color={theme.color.get()} style={{ marginLeft: 'auto' }} />
                  </Card.Footer>
                </Card>
              ))}
            </YStack>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
