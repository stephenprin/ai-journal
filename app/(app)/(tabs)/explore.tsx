import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Button,
  Form,
  H2,
  Input,
  Label,
  ScrollView,
  TextArea,
  Theme,
  YStack,
} from 'tamagui';

export default function NewEntryScreen() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = () => {
    // In a real app, you would save this to a database or state management
    console.log('New Entry:', { title, content });
    alert('Entry saved! (Mock only)');
    setTitle('');
    setContent('');
  };

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
        <ScrollView flex={1} padding="$4">
          <YStack gap="$4">
            <H2 color="$color">New Journal Entry</H2>

            <Form onSubmit={handleSubmit} gap="$4">
              <YStack gap="$2">
                <Label color="$color" fontSize="$4">Title</Label>
                <Input
                  value={title}
                  onChangeText={setTitle}
                  placeholder="Enter title..."
                  backgroundColor="white"
                  borderColor="$borderColor"
                />
              </YStack>

              <YStack gap="$2">
                <Label color="$color" fontSize="$4">Content</Label>
                <TextArea
                  value={content}
                  onChangeText={setContent}
                  placeholder="How was your day?"
                  minHeight={200}
                  backgroundColor="white"
                  borderColor="$borderColor"
                />
              </YStack>

              <Button
                onPress={handleSubmit}
                backgroundColor="$paper6"
                color="white"
                size="$4"
                disabled={!title || !content}
                opacity={!title || !content ? 0.5 : 1}
              >
                Save Entry
              </Button>
            </Form>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
