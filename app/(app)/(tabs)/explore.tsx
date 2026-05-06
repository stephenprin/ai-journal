import { Fonts } from '@/constants/theme';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, H1, Input, Label, ScrollView, TextArea, Theme, YStack } from 'tamagui';
import { useRouter } from 'expo-router';

export default function NewEntryScreen() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const router = useRouter();

  const handleSave = () => {
    // In a real app, we would save the entry to a database or state manager
    console.log('Saving entry:', { title, content });
    router.push('/');
  };

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '$background' }}>
        <ScrollView flex={1}>
          <YStack p="$4" gap="$4">
            <H1 style={{ fontFamily: Fonts.rounded }}>New Entry</H1>

            <YStack gap="$2">
              <Label style={{ fontFamily: Fonts.rounded }}>Title</Label>
              <Input
                value={title}
                onChangeText={setTitle}
                placeholder="Entry Title"
                borderColor="$borderColor"
                focusStyle={{ borderColor: '$paper10' }}
              />
            </YStack>

            <YStack gap="$2">
              <Label style={{ fontFamily: Fonts.rounded }}>Content</Label>
              <TextArea
                value={content}
                onChangeText={setContent}
                placeholder="Write your thoughts..."
                minHeight={200}
                borderColor="$borderColor"
                focusStyle={{ borderColor: '$paper10' }}
                style={{ fontFamily: Fonts.serif }}
              />
            </YStack>

            <Button
              onPress={handleSave}
              bg="#b97a57"
              color="white"
              disabled={!title || !content}
              opacity={(!title || !content) ? 0.5 : 1}
            >
              Save Entry
            </Button>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
