import { IconSymbol } from '@/components/ui/icon-symbol';
import { MOCK_ENTRIES } from '@/constants/mockData';
import { Fonts } from '@/constants/theme';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Button,
  H2,
  Paragraph,
  ScrollView,
  Separator,
  Text,
  Theme,
  XStack,
  YStack,
} from 'tamagui';

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const entry = MOCK_ENTRIES.find((e) => e.id === id);

  if (!entry) {
    return (
      <Theme name="paper">
        <SafeAreaView style={{ flex: 1, backgroundColor: '$background' }}>
          <YStack flex={1} justifyContent="center" alignItems="center" p="$4">
            <Text color="$color">Entry not found</Text>
            <Button mt="$4" onPress={() => router.back()}>Go Back</Button>
          </YStack>
        </SafeAreaView>
      </Theme>
    );
  }

  return (
    <Theme name="paper">
      <YStack flex={1} bg="$background">
        <SafeAreaView style={{ flex: 1 }}>
          <ScrollView flex={1}>
          <YStack p="$4" gap="$4">
            <XStack alignItems="center" gap="$2">
              <Button
                chromeless
                icon={<IconSymbol name="chevron.left" size={24} color="#3b3b3b" />}
                onPress={() => router.back()}
              />
              <H2
                style={{
                  fontFamily: Fonts.rounded,
                  color: '$color',
                  flex: 1,
                }}>
                Entry Details
              </H2>
            </XStack>

            <YStack
              bg="white"
              p="$6"
              borderRadius="$4"
              elevate
              bordered
              gap="$4"
              style={{ minHeight: 400 }}>
              <YStack gap="$2">
                <XStack justifyContent="space-between" alignItems="center">
                  <XStack alignItems="center" gap="$2">
                    <IconSymbol name="calendar" size={18} color="#b97a57" />
                    <Text fontSize="$4" color="$paper6" fontWeight="600">
                      {entry.date}
                    </Text>
                  </XStack>
                  <XStack bg="$paper4" px="$3" py="$1" borderRadius="$10">
                    <Text fontSize="$2" fontWeight="700" color="$paper10">
                      {entry.mood.toUpperCase()}
                    </Text>
                  </XStack>
                </XStack>
                <H2 color="$color" style={{ fontFamily: Fonts.serif }}>
                  {entry.title}
                </H2>
              </YStack>

              <Separator />

              <Paragraph
                fontSize="$5"
                lineHeight={28}
                color="$color"
                style={{ fontFamily: Fonts.serif }}>
                {entry.content}
              </Paragraph>

              <YStack mt="auto" pt="$4">
                <XStack alignItems="center" gap="$2" opacity={0.5}>
                  <IconSymbol name="pencil" size={14} color="#3b3b3b" />
                  <Text fontSize="$2" fontStyle="italic" color="$color">
                    Last edited on {entry.date}
                  </Text>
                </XStack>
              </YStack>
            </YStack>

            <XStack gap="$3" mt="$2">
                <Button flex={1} variant="outlined" borderColor="$borderColor" color="$paper7">
                    Edit Entry
                </Button>
                <Button flex={1} bg="$paper7" color="white">
                    Share
                </Button>
            </XStack>
          </YStack>
        </ScrollView>
        </SafeAreaView>
      </YStack>
    </Theme>
  );
}
