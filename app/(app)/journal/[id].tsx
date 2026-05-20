import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Button,
  H3,
  Paragraph,
  ScrollView,
  Theme,
  XStack,
  YStack,
  useTheme,
  Text,
} from 'tamagui';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { mockEntries } from '@/constants/mockData';
import { IconSymbol } from '@/components/ui/icon-symbol';

function JournalDetailContent() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const theme = useTheme();

  // Handle case where id might be an array
  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = mockEntries.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <YStack flex={1} justifyContent="center" alignItems="center" padding="$4">
          <Text color="$color">Entry not found</Text>
          <Button onPress={() => router.back()} marginTop="$4">
            Go Back
          </Button>
        </YStack>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <ScrollView flex={1} padding="$4">
        <YStack gap="$4">
          <XStack alignItems="center" gap="$2">
            <Button
              circular
              icon={<IconSymbol name="chevron.left" size={24} color={theme.color.get()} />}
              onPress={() => router.back()}
              variant="outlined"
              borderColor="$borderColor"
            />
            <H3 color="$color" flex={1}>{entry.title}</H3>
          </XStack>

          <YStack padding="$4" backgroundColor="$background" borderRadius="$4" elevate bordered>
            <XStack justifyContent="space-between" marginBottom="$2">
              <Text color="$color" opacity={0.5} fontSize="$2">
                Date: {new Date(entry.date).toLocaleDateString()}
              </Text>
              <Text color="$color" opacity={0.5} fontSize="$2">
                {new Date(entry.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </Text>
            </XStack>

            <Paragraph color="$color" lineHeight="$5" fontSize="$4">
              {entry.content}
            </Paragraph>
          </YStack>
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
