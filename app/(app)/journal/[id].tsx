import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { ScrollView } from 'react-native';
import { Button, H1, H3, Paragraph, Separator, Text, Theme, XStack, YStack } from 'tamagui';

import { IconSymbol } from '@/components/ui/icon-symbol';
import { mockEntries } from '@/constants/mockData';

export default function EntryDetailScreen() {
  const { id } = useLocalSearchParams();
  const entry = mockEntries.find((e) => e.id === id);

  if (!entry) {
    return (
      <Theme name="paper">
        <YStack f={1} ai="center" jc="center" p="$4" backgroundColor="$background">
          <Text color="$paper10">Entry not found</Text>
          <Button mt="$4" onPress={() => router.back()}>Go Back</Button>
        </YStack>
      </Theme>
    );
  }

  return (
    <Theme name="paper">
      <YStack f={1} backgroundColor="$background">
        <XStack p="$4" ai="center" gap="$2" mt="$6">
          <Button
            circular
            icon={<IconSymbol name="chevron.left" size={24} color="$paper10" />}
            onPress={() => router.back()}
            backgroundColor="transparent"
          />
          <H3 color="$paper10">Back to History</H3>
        </XStack>

        <ScrollView showsVerticalScrollIndicator={false}>
          <YStack p="$4" gap="$4">
            <YStack gap="$2">
              <H1 color="$paper10" size="$9" fontWeight="bold">
                {entry.title}
              </H1>
              <XStack ai="center" gap="$2">
                <IconSymbol name="calendar" size={16} color="$paper11" />
                <Text color="$paper11" fontSize="$4">
                  {new Date(entry.date).toLocaleDateString(undefined, {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </Text>
              </XStack>
            </YStack>

            <Separator borderColor="$paper5" />

            <XStack ai="center" gap="$2">
              <Text fontWeight="bold" color="$paper10">Mood:</Text>
              <XStack
                backgroundColor="$paper4"
                px="$3"
                py="$1"
                borderRadius="$4"
                ai="center"
                gap="$1"
              >
                <IconSymbol name="house.fill" size={14} color="$paper10" />
                <Text color="$paper10">{entry.mood}</Text>
              </XStack>
            </XStack>

            <Paragraph color="$paper11" fontSize="$5" lineHeight={28}>
              {entry.content}
            </Paragraph>

            <XStack gap="$2" flexWrap="wrap" mt="$4">
              {entry.tags.map((tag) => (
                <XStack
                  key={tag}
                  backgroundColor="$paper3"
                  px="$3"
                  py="$1"
                  borderRadius="$4"
                >
                  <Text color="$paper11" fontWeight="500">
                    #{tag}
                  </Text>
                </XStack>
              ))}
            </XStack>
          </YStack>
        </ScrollView>
      </YStack>
    </Theme>
  );
}
