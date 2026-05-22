import { IconSymbol } from '@/components/ui/icon-symbol';
import { mockEntries } from '@/constants/mockData';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Button,
  H2,
  Paragraph,
  ScrollView,
  Text,
  Theme,
  useTheme,
  XStack,
  YStack,
} from 'tamagui';

function JournalDetailContent() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const theme = useTheme();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = mockEntries.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <YStack flex={1} ai="center" jc="center" p="$4">
          <Text color="$color">Entry not found</Text>
          <Button onPress={() => router.back()}>Go Back</Button>
        </YStack>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <ScrollView padding="$4">
        <YStack gap="$4">
          <XStack ai="center" gap="$2">
            <Button
              circular
              icon={<IconSymbol name="chevron.left" color={theme.color.get()} />}
              onPress={() => router.back()}
              variant="outlined"
              borderColor="$borderColor"
            />
            <H2 color="$color" flex={1}>
              {entry.title}
            </H2>
          </XStack>

          <YStack gap="$2" borderBottomWidth={1} borderBottomColor="$borderColor" pb="$4">
            <Text color="$color" opacity={0.6}>
              {entry.date}
            </Text>
          </YStack>

          <Paragraph color="$color" fontSize="$5" lineHeight={24}>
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
