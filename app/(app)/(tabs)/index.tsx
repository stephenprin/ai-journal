import { mockEntries } from '@/constants/mockData';
import { Fonts } from '@/constants/theme';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, H2, Paragraph, ScrollView, Text, Theme, XStack, YStack } from 'tamagui';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function HistoryScreen() {
  const router = useRouter();

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
        <YStack flex={1} backgroundColor="$background">
          <YStack p="$4" gap="$2">
            <H2 color="$color" style={{ fontFamily: Fonts.rounded }}>
              Journal History
            </H2>
            <Paragraph color="$color" opacity={0.7}>
              Your past reflections and memories.
            </Paragraph>
          </YStack>

          <ScrollView p="$4" contentContainerStyle={{ pb: 40 }}>
            <YStack gap="$4">
              {mockEntries.map((entry) => (
                <Card
                  key={entry.id}
                  bordered
                  elevate
                  p="$4"
                  backgroundColor="$background"
                  borderColor="$borderColor"
                  onPress={() => router.push(`/(app)/journal/${entry.id}`)}
                >
                  <YStack gap="$2">
                    <XStack justifyContent="space-between" alignItems="center">
                      <Text
                        fontSize="$5"
                        fontWeight="700"
                        color="$color"
                        style={{ fontFamily: Fonts.serif }}
                      >
                        {entry.title}
                      </Text>
                      <IconSymbol name="chevron.right" size={20} color="$color" />
                    </XStack>
                    <XStack gap="$2" alignItems="center">
                      <IconSymbol name="calendar" size={14} color="$color" />
                      <Text fontSize="$3" color="$color" opacity={0.6}>
                        {new Date(entry.date).toLocaleDateString()}
                      </Text>
                      <Text fontSize="$3" color="$color" opacity={0.4}>
                        •
                      </Text>
                      <Text fontSize="$3" color="$color" opacity={0.6}>
                        {entry.mood}
                      </Text>
                    </XStack>
                    <Paragraph numberOfLines={2} color="$color" opacity={0.8}>
                      {entry.content}
                    </Paragraph>
                  </YStack>
                </Card>
              ))}
            </YStack>
          </ScrollView>
        </YStack>
      </SafeAreaView>
    </Theme>
  );
}
