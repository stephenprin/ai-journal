import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Button,
  H1,
  Paragraph,
  ScrollView,
  Text,
  Theme,
  XStack,
  YStack,
  useTheme,
} from 'tamagui';

import { IconSymbol } from '@/components/ui/icon-symbol';
import { MOCK_JOURNAL_ENTRIES } from '@/constants/mockData';
import { Fonts } from '@/constants/theme';

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const theme = useTheme();

  // Sanitize id: it could be a string or an array of strings
  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = MOCK_JOURNAL_ENTRIES.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <Theme name="paper">
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
          <YStack flex={1} alignItems="center" justifyContent="center" p="$4" gap="$4">
            <H1>Entry Not Found</H1>
            <Button onPress={() => router.back()}>Go Back</Button>
          </YStack>
        </SafeAreaView>
      </Theme>
    );
  }

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <YStack flex={1}>
          <XStack p="$4" alignItems="center" gap="$4">
            <Button
              circular
              icon={<IconSymbol name="chevron.left" size={24} color={theme.color.get()} />}
              onPress={() => router.back()}
              backgroundColor="transparent"
            />
            <YStack flex={1}>
              <H1 fontFamily={Fonts.rounded} fontSize="$8" color="$color" numberOfLines={1}>
                {entry.title}
              </H1>
              <Text opacity={0.6}>{entry.date}</Text>
            </YStack>
          </XStack>

          <ScrollView flex={1} p="$4">
            <Paragraph fontSize="$5" lineHeight={28} color="$color">
              {entry.content}
            </Paragraph>
          </ScrollView>
        </YStack>
      </SafeAreaView>
    </Theme>
  );
}
