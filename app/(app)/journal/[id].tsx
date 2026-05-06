import { mockEntries } from '@/constants/mockData';
import { Fonts } from '@/constants/theme';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, H2, Paragraph, ScrollView, Theme, XStack, YStack } from 'tamagui';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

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
                chromeless
              />
              <Paragraph size="$2" opacity={0.6}>{entry.date}</Paragraph>
            </XStack>

            <H2 style={{ fontFamily: Fonts.serif }}>{entry.title}</H2>

            <Paragraph
              size="$5"
              lineHeight={28}
              style={{ fontFamily: Fonts.serif, textAlign: 'justify' }}
            >
              {entry.content}
            </Paragraph>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
