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
  useTheme,
} from 'tamagui';
import { useRouter } from 'expo-router';

const NewEntryContent = () => {
  const theme = useTheme();
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = () => {
    // In a real app, we would save the entry here
    console.log('Submitting entry:', { title, content });
    router.replace('/');
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() as string }}>
      <ScrollView flex={1} p="$4">
        <YStack gap="$4">
          <H2 color="$color">New Journal Entry</H2>

          <Form gap="$4" onSubmit={handleSubmit}>
            <YStack gap="$2">
              <Label color="$color" fontSize="$4">Title</Label>
              <Input
                value={title}
                onChangeText={setTitle}
                placeholder="Enter entry title..."
                borderColor="$borderColor"
                focusStyle={{ borderColor: '$paper10' }}
              />
            </YStack>

            <YStack gap="$2">
              <Label color="$color" fontSize="$4">Content</Label>
              <TextArea
                value={content}
                onChangeText={setContent}
                placeholder="Write your thoughts here..."
                borderColor="$borderColor"
                focusStyle={{ borderColor: '$paper10' }}
                minHeight={200}
              />
            </YStack>

            <Form.Trigger asChild>
              <Button
                backgroundColor="#b97a57"
                color="white"
                size="$4"
                disabled={!title || !content}
                opacity={!title || !content ? 0.5 : 1}
              >
                Save Entry
              </Button>
            </Form.Trigger>
          </Form>
        </YStack>
      </ScrollView>
    </SafeAreaView>
  );
};

export default function NewEntryScreen() {
  return (
    <Theme name="paper">
      <NewEntryContent />
    </Theme>
  );
}
