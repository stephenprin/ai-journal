import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import React from 'react';
import {
  Button,
  H2,
  Paragraph,
  ScrollView,
  Text,
  Theme,
  XStack,
  YStack,
  SizableText,
  Separator
} from 'tamagui';
import { mockEntries } from '@/constants/mockData';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function JournalEntryDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  // Sanitize ID: handle both string and array types
  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = mockEntries.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <Theme name="paper">
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
          <YStack flex={1} justifyContent="center" alignItems="center" padding="$4">
            <Text>Entry not found</Text>
            <Button marginTop="$4" onPress={() => router.back()}>Go Back</Button>
          </YStack>
        </SafeAreaView>
      </Theme>
    );
  }

  return (
    <Theme name="paper">
      <Stack.Screen
        options={{
          headerShown: false,
        }}
      />
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
        <YStack flex={1}>
          <XStack padding="$4" alignItems="center" gap="$4">
            <Button
              circular
              icon={<IconSymbol name="chevron.left" color="#3b3b3b" />}
              variant="ghost"
              onPress={() => router.back()}
            />
            <H2 style={{ fontFamily: Fonts.rounded, flex: 1 }} numberOfLines={1}>Entry Details</H2>
          </XStack>

          <ScrollView flex={1} paddingHorizontal="$4">
            <YStack gap="$4" paddingBottom="$10">
              <YStack gap="$1">
                <SizableText size="$5" color="$borderColorPress" fontWeight="bold">
                  {entry.date}
                </SizableText>
                <H2 style={{ fontFamily: Fonts.serif, fontSize: 32 }}>{entry.title}</H2>
              </YStack>

              <XStack gap="$2" alignItems="center">
                <Text
                  bg="$backgroundFocus"
                  paddingHorizontal="$3"
                  paddingVertical="$1"
                  borderRadius="$4"
                  fontSize={14}
                  fontWeight="bold"
                >
                  {entry.mood}
                </Text>
                <XStack gap="$2">
                  {entry.tags.map((tag) => (
                    <Text key={tag} color="$color" opacity={0.5}>#{tag}</Text>
                  ))}
                </XStack>
              </XStack>

              <Separator borderColor="$borderColor" />

              <Paragraph
                size="$5"
                lineHeight={28}
                color="$color"
                style={{ fontFamily: Fonts.sans }}
              >
                {entry.content}
              </Paragraph>
            </YStack>
          </ScrollView>
        </YStack>
      </SafeAreaView>
    </Theme>
  );
}
