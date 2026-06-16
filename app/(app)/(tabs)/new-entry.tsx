import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Form, H1, Input, TextArea, Theme, YStack, useTheme } from 'tamagui';

export default function NewEntryScreen() {
  return (
    <Theme name="paper">
      <NewEntryContent />
    </Theme>
  );
}

function NewEntryContent() {
  const router = useRouter();
  const theme = useTheme();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = () => {
    // In a real app, we would save the entry here
    console.log('Submitting entry:', { title, content });
    router.replace('/');
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <YStack flex={1} p="$4" gap="$4">
        <H1 color="$color">New Entry</H1>
        <Form onSubmit={handleSubmit} gap="$4">
          <YStack gap="$2">
            <Input
              placeholder="Title"
              value={title}
              onChangeText={setTitle}
              borderColor="$borderColor"
              backgroundColor="$background"
            />
            <TextArea
              placeholder="Write your thoughts..."
              value={content}
              onChangeText={setContent}
              minHeight={200}
              borderColor="$borderColor"
              backgroundColor="$background"
            />
          </YStack>
          <Form.Trigger asChild>
            <Button backgroundColor="#b97a57" color="white">
              Save Entry
            </Button>
          </Form.Trigger>
        </Form>
      </YStack>
    </SafeAreaView>
  );
}
