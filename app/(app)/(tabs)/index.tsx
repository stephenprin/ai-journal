import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Card,
  H1,
  H3,
  Paragraph,
  ScrollView,
  Theme,
  YStack,
  XStack,
  SizableText
} from 'tamagui';
import { mockEntries } from '@/constants/mockData';
import { Fonts } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function HistoryScreen() {
  const router = useRouter();

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '$background' }}>
        <ScrollView flex={1}>
          <YStack p="$4" gap="$4">
            <YStack gap="$1">
              <H1 color="$color" style={{ fontFamily: Fonts.rounded }}>
                History
              </H1>
              <Paragraph color="$color" opacity={0.6}>
                Your past journal entries
              </Paragraph>
            </YStack>

            <YStack gap="$3">
              {mockEntries.map((entry) => (
                <Card
                  key={entry.id}
                  elevate
                  bordered
                  padding="$4"
                  onPress={() => router.push(`/(app)/journal/${entry.id}`)}
                  pressStyle={{ scale: 0.98 }}
                >
                  <YStack gap="$2">
                    <XStack jc="space-between" ai="center">
                      <H3 color="$color" style={{ fontFamily: Fonts.serif }} numberOfLines={1}>
                        {entry.title}
                      </H3>
                      <IconSymbol name="chevron.right" size={20} color="$color" />
                    </XStack>
                    <SizableText color="$color" opacity={0.5} size="$2">
                      {entry.date}
                    </SizableText>
                    <Paragraph color="$color" numberOfLines={2} opacity={0.8}>
                      {entry.content}
                    </Paragraph>
                  </YStack>
                </Card>
              ))}
            </YStack>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
