import { useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView, StyleSheet } from 'react-native';
import { Theme, YStack, XStack, Text, H3, Paragraph, Button } from 'tamagui';

import { mockEntries } from '@/constants/mockData';
import { Fonts } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  // Sanitize ID from search params
  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = mockEntries.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <Theme name="paper">
        <YStack f={1} ai="center" jc="center" backgroundColor="$background">
          <Text>Entry not found</Text>
          <Button mt="$4" onPress={() => router.back()}>Go Back</Button>
        </YStack>
      </Theme>
    );
  }

  return (
    <Theme name="paper">
      <YStack f={1} backgroundColor="$background">
        <XStack ai="center" p="$4" mt="$6" gap="$3">
          <Button
            circular
            icon={<IconSymbol name="chevron.left" size={24} color="$color" />}
            onPress={() => router.back()}
            chromeless
          />
          <H3 f={1} style={{ fontFamily: Fonts.rounded }}>Entry Detail</H3>
        </XStack>

        <ScrollView contentContainerStyle={styles.scrollContent}>
          <YStack p="$4" gap="$4">
            <XStack jc="space-between" ai="center">
              <H3 style={{ fontFamily: Fonts.rounded }}>{entry.title}</H3>
              <Text fontSize="$8">{entry.mood}</Text>
            </XStack>

            <XStack ai="center" gap="$2">
              <IconSymbol name="calendar" size={16} color="$color" />
              <Paragraph theme="alt2">{entry.date}</Paragraph>
            </XStack>

            <YStack
              backgroundColor="$backgroundHover"
              p="$4"
              br="$4"
              borderWidth={1}
              borderColor="$borderColor"
              minHeight={300}
            >
              <Paragraph size="$4" lineHeight={24} style={{ fontFamily: Fonts.serif }}>
                {entry.content}
              </Paragraph>
            </YStack>
          </YStack>
        </ScrollView>
      </YStack>
    </Theme>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: 40,
  },
});
