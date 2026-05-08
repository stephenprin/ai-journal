import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, H1, Paragraph, SizableText, Theme, YStack, ScrollView, XStack } from 'tamagui';
import { mockEntries } from '@/constants/mockData';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  // Sanitize ID
  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = mockEntries.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <Theme name="paper">
        <SafeAreaView style={{ flex: 1, backgroundColor: '$background' }}>
          <YStack flex={1} ai="center" jc="center" p="$4">
            <Paragraph>Entry not found</Paragraph>
            <Button onPress={() => router.back()}>Go Back</Button>
          </YStack>
        </SafeAreaView>
      </Theme>
    );
  }

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '$background' }}>
        <ScrollView flex={1}>
          <YStack p="$4" gap="$4">
            <XStack ai="center" gap="$2">
              <Button
                circular
                icon={<IconSymbol name="chevron.left" size={24} color="$color" />}
                onPress={() => router.back()}
                variant="ghost"
              />
              <SizableText size="$4" color="$color" opacity={0.6} style={{ fontFamily: Fonts.rounded }}>
                {entry.date}
              </SizableText>
            </XStack>

            <YStack gap="$2">
              <H1 color="$color" style={{ fontFamily: Fonts.serif }}>
                {entry.title}
              </H1>
              <Paragraph size="$5" color="$color" lineHeight={28}>
                {entry.content}
              </Paragraph>
            </YStack>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
