import React, { useState } from 'react';
import { Button, H2, Input, Label, TextArea, Theme, YStack, XStack } from 'tamagui';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useRouter } from 'expo-router';

export default function NewEntryScreen() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [mood, setMood] = useState('');
  const router = useRouter();

  const handleSave = () => {
    // In a real app, this would save the entry to a database
    alert('Journal entry saved! (Mock only)');
    setTitle('');
    setContent('');
    setMood('');
    router.push('/');
  };

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
        <YStack flex={1} padding="$4" gap="$4">
          <XStack alignItems="center" gap="$2">
            <IconSymbol name="plus" size={32} color="$paper10" />
            <H2>New Entry</H2>
          </XStack>

          <YStack gap="$2">
            <Label>Title</Label>
            <Input
              placeholder="What's on your mind?"
              value={title}
              onChangeText={setTitle}
              borderColor="$borderColor"
              focusStyle={{ borderColor: '$paper10' }}
            />
          </YStack>

          <YStack gap="$2" flex={1}>
            <Label>Content</Label>
            <TextArea
              placeholder="Write your thoughts here..."
              flex={1}
              value={content}
              onChangeText={setContent}
              borderColor="$borderColor"
              focusStyle={{ borderColor: '$paper10' }}
              textAlignVertical="top"
            />
          </YStack>

          <YStack gap="$2">
            <Label>Mood</Label>
            <Input
              placeholder="How are you feeling?"
              value={mood}
              onChangeText={setMood}
              borderColor="$borderColor"
              focusStyle={{ borderColor: '$paper10' }}
            />
          </YStack>

          <Button
            backgroundColor="$paper6"
            color="white"
            onPress={handleSave}
            disabled={!title || !content}
            opacity={!title || !content ? 0.5 : 1}
          >
            Save Entry
          </Button>
        </YStack>
      </SafeAreaView>
    </Theme>
  );
}
