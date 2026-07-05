import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import { Button, Form, H2, Input, TextArea, Theme, YStack, Text } from 'tamagui';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function NewEntryScreen() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = () => {
    // In a real app, we would save the entry here
    console.log('Saving entry:', { title, content });
    router.back();
  };

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
        <YStack f={1} p="$4" space="$4">
          <H2>New Journal Entry</H2>
          <Form f={1} space="$4" onSubmit={handleSubmit}>
            <YStack space="$2">
              <Text fontWeight="bold" color="$color">Title</Text>
              <Input
                placeholder="Give your entry a title..."
                value={title}
                onChangeText={setTitle}
                backgroundColor="white"
              />
            </YStack>

            <YStack space="$2" f={1}>
              <Text fontWeight="bold" color="$color">Content</Text>
              <TextArea
                f={1}
                placeholder="Write your thoughts here..."
                value={content}
                onChangeText={setContent}
                backgroundColor="white"
                textAlignVertical="top"
              />
            </YStack>

            <Form.Trigger asChild>
              <Button backgroundColor="#b97a57" color="white" fontWeight="bold">
                Save Entry
              </Button>
            </Form.Trigger>
          </Form>
        </YStack>
      </SafeAreaView>
    </Theme>
  );
}
