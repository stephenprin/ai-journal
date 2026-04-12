import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Button,
  H1,
  Input,
  Label,
  ScrollView,
  TextArea,
  Theme,
  XStack,
  YStack,
} from 'tamagui';

export default function NewEntryScreen() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const onSave = () => {
    // Placeholder for save logic
    alert('Entry saved! (Mock)');
  };

  return (
    <Theme name="paper">
      <YStack flex={1} bg="$background">
        <SafeAreaView style={{ flex: 1 }}>
          <ScrollView flex={1} p="$4">
          <YStack gap="$4" pb="$8">
            <H1 style={{ fontFamily: Fonts.rounded, color: '$color' }}>
              New Entry
            </H1>

            <YStack gap="$4">
              <YStack gap="$2">
                <Label color="$color">Title</Label>
                <Input
                  value={title}
                  onChangeText={setTitle}
                  placeholder="What's on your mind?"
                  backgroundColor="white"
                  borderColor="$borderColor"
                />
              </YStack>

              <YStack gap="$2">
                <Label color="$color">How are you feeling?</Label>
                <XStack gap="$2" flexWrap="wrap">
                  {['Happy', 'Calm', 'Productive', 'Sad', 'Anxious'].map((mood) => (
                    <Button
                      key={mood}
                      size="$3"
                      variant="outlined"
                      borderColor="$borderColor"
                      color="$color">
                      {mood}
                    </Button>
                  ))}
                </XStack>
              </YStack>

              <YStack gap="$2">
                <Label color="$color">Journal Content</Label>
                <TextArea
                  value={content}
                  onChangeText={setContent}
                  placeholder="Start writing..."
                  backgroundColor="white"
                  borderColor="$borderColor"
                  minHeight={200}
                />
              </YStack>

              <Button
                bg="#8d5b4c"
                color="white"
                size="$4"
                onPress={onSave}
                icon={<IconSymbol name="paperplane.fill" color="white" />}>
                Save Entry
              </Button>
            </YStack>
          </YStack>
        </ScrollView>
        </SafeAreaView>
      </YStack>
    </Theme>
  );
}
