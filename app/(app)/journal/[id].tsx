import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Button,
  H2,
  Paragraph,
  ScrollView,
  Theme,
  YStack,
  useTheme,
  XStack,
  Text
} from 'tamagui';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { mockEntries } from '@/constants/mockData';
import { IconSymbol } from '@/components/ui/icon-symbol';

function JournalDetailContent() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const theme = useTheme();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = mockEntries.find(e => e.id === entryId);

  if (!entry) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <YStack f={1} jc="center" ai="center" p="$4">
          <Text color="$color">Entry not found</Text>
          <Button mt="$4" onPress={() => router.back()}>Go Back</Button>
        </YStack>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <ScrollView f={1}>
        <YStack p="$4" gap="$4">
          <XStack ai="center" gap="$2">
            <Button
              circular
              icon={<IconSymbol name="chevron.left" size={24} color={theme.color.get()} />}
              onPress={() => router.back()}
              backgroundColor="transparent"
            />
            <H2 color="$color" f={1}>{entry.title}</H2>
          </XStack>

          <Text color="$color" opacity={0.6}>{entry.date}</Text>

          <Paragraph color="$color" size="$5" lineHeight={28}>
            {entry.content}
          </Paragraph>
        </YStack>
      </ScrollView>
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
