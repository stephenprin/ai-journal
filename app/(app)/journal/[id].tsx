import { mockEntries } from '@/constants/mockData';
import { Fonts } from '@/constants/theme';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, H2, Paragraph, ScrollView, Theme, YStack, useTheme, XStack } from 'tamagui';
import { ChevronLeft } from '@tamagui/lucide-icons';

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const theme = useTheme();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = mockEntries.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <Theme name="paper">
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
          <YStack flex={1} alignItems="center" justifyContent="center" p="$4">
            <Paragraph>Entry not found</Paragraph>
            <Button onPress={() => router.back()}>Go Back</Button>
          </YStack>
        </SafeAreaView>
      </Theme>
    );
  }

  return (
    <Theme name="paper">
      <Stack.Screen options={{
        title: entry.title,
        headerShown: true,
        headerLeft: () => (
          <Button
            chromeless
            icon={<ChevronLeft />}
            onPress={() => router.back()}
          />
        ),
        headerStyle: {
          backgroundColor: theme.background.get(),
        },
        headerTitleStyle: {
          fontFamily: Fonts.rounded,
          color: theme.color.get(),
        }
      }} />
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <ScrollView flex={1}>
          <YStack p="$4" gap="$4">
            <XStack justifyContent="space-between" alignItems="baseline">
              <H2 style={{ fontFamily: Fonts.rounded, flex: 1 }}>{entry.title}</H2>
            </XStack>
            <Paragraph opacity={0.6}>{entry.date}</Paragraph>
            <Paragraph
              style={{
                fontFamily: Fonts.serif,
                fontSize: 18,
                lineHeight: 26,
              }}
            >
              {entry.content}
            </Paragraph>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
