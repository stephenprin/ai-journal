import { Fonts } from '@/constants/theme';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, H2, Input, Label, ScrollView, TextArea, Theme, YStack } from 'tamagui';

export default function NewEntryScreen() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSave = () => {
    // Placeholder for save logic
    console.log('Saving entry:', { title, content });
    alert('Entry saved (Mock)');
    setTitle('');
    setContent('');
  };

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
        <ScrollView flex={1} padding="$4" backgroundColor="$background">
          <YStack gap="$4">
            <H2 style={{ fontFamily: Fonts.rounded }} color="$color">
              New Entry
            </H2>

            <YStack gap="$2">
              <Label color="$color">Title</Label>
              <Input
                placeholder="Entry Title"
                value={title}
                onChangeText={setTitle}
                backgroundColor="$background"
                borderColor="$borderColor"
                focusStyle={{ borderColor: '$paper10' }}
              />
            </YStack>

            <YStack gap="$2">
              <Label color="$color">Content</Label>
              <TextArea
                placeholder="Write your thoughts..."
                value={content}
                onChangeText={setContent}
                backgroundColor="$background"
                borderColor="$borderColor"
                focusStyle={{ borderColor: '$paper10' }}
                numberOfLines={10}
                textAlignVertical="top"
              />
            </YStack>

            <Button
              onPress={handleSave}
              backgroundColor="$paper6"
              color="white"
              pressStyle={{ opacity: 0.8 }}
            >
              Save Entry
            </Button>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
