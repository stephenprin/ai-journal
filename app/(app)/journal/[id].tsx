import { mockEntries } from '@/constants/mockData';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, H1, Paragraph, Text, Theme, YStack, useTheme } from 'tamagui';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function JournalDetailScreen() {
  return (
    <Theme name="paper">
      <JournalDetailContent />
    </Theme>
  );
}

function JournalDetailContent() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const theme = useTheme();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = mockEntries.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <YStack p="$4" gap="$4" alignItems="center">
          <Text color="$color">Entry not found</Text>
          <Button onPress={() => router.back()}>Go Back</Button>
        </YStack>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <ScrollView>
        <YStack p="$4" gap="$4">
          <Button
            alignSelf="flex-start"
            icon={<IconSymbol name="chevron.left" color={theme.color.get()} />}
            variant="ghost"
            onPress={() => router.back()}
            paddingLeft={0}
            color="$color"
          >
            Back
          </Button>
          <YStack gap="$2">
            <H1 color="$color">{entry.title}</H1>
            <Text fontSize="$4" color="$color" opacity={0.6}>
              {entry.date}
            </Text>
          </YStack>
          <Paragraph fontSize="$5" lineHeight={24} color="$color">
            {entry.content}
          </Paragraph>
        </YStack>
      </ScrollView>
    </SafeAreaView>
  );
}
