import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Button,
  Form,
  H2,
  Input,
  Label,
  TextArea,
  Theme,
  YStack,
  useTheme,
} from 'tamagui';

export default function NewEntryScreen() {
  const router = useRouter();
  const theme = useTheme();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = () => {
    // Logic to save the entry would go here
    console.log('Saving entry:', { title, content });
    router.replace('/(app)/(tabs)');
  };

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <YStack flex={1} p="$4" gap="$4">
          <H2 color="$color">New Entry</H2>
          <Form onSubmit={handleSubmit} gap="$4">
            <YStack gap="$2">
              <Label color="$color" htmlFor="title">Title</Label>
              <Input
                id="title"
                value={title}
                onChangeText={setTitle}
                placeholder="Enter title..."
                borderColor="$borderColor"
              />
            </YStack>
            <YStack gap="$2">
              <Label color="$color" htmlFor="content">Content</Label>
              <TextArea
                id="content"
                value={content}
                onChangeText={setContent}
                placeholder="Write your thoughts..."
                borderColor="$borderColor"
                h={200}
              />
            </YStack>
            <Form.Trigger asChild>
              <Button
                bg="#b97a57"
                color="white"
                borderColor="#b97a57"
                mt="$4"
              >
                Save Entry
              </Button>
            </Form.Trigger>
          </Form>
        </YStack>
      </SafeAreaView>
    </Theme>
  );
}
