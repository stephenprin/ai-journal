import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, H1, ScrollView, YStack, Input, TextArea, Label, XStack } from 'tamagui';

import { Fonts } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function NewEntryScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '$background' }}>
      <ScrollView flex={1} bg="$background">
        <YStack p="$4" gap="$4">
          <H1
            color="$color"
            style={{
              fontFamily: Fonts.rounded,
            }}>
            New Entry
          </H1>

          <YStack gap="$4">
            <YStack gap="$2">
              <Label color="$color">Title</Label>
              <Input placeholder="Give your entry a title..." />
            </YStack>

            <YStack gap="$2">
              <Label color="$color">How are you feeling?</Label>
              <XStack gap="$2" flexWrap="wrap">
                {['😊', '😔', '💡', '☕', '🔥', '🌈'].map((mood) => (
                  <Button key={mood} circular size="$4" variant="outlined">
                    {mood}
                  </Button>
                ))}
              </XStack>
            </YStack>

            <YStack gap="$2">
              <Label color="$color">Content</Label>
              <TextArea
                placeholder="Write your thoughts here..."
                minHeight={200}
                textAlignVertical="top"
              />
            </YStack>

            <Button
              size="$5"
              bg="#b97a57"
              color="white"
              icon={<IconSymbol name="pencil" size={20} color="white" />}>
              Save Entry
            </Button>
          </YStack>
        </YStack>
      </ScrollView>
    </SafeAreaView>
  );
}
