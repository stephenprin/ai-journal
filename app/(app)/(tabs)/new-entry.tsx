import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Button,
  Form,
  H2,
  Input,
  Label,
  Spacer,
  TextArea,
  Theme,
  YStack,
  useTheme
} from 'tamagui';
import { useRouter } from 'expo-router';

function NewEntryContent() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const router = useRouter();
  const theme = useTheme();

  const handleSubmit = () => {
    // In a real app, we would save the entry here
    console.log('New Entry:', { title, content });
    router.replace('/(app)/(tabs)');
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <YStack f={1} p="$4" gap="$4">
        <H2 color="$color">New Journal Entry</H2>

        <Form onSubmit={handleSubmit} gap="$4">
          <YStack gap="$2">
            <Label color="$color">Title</Label>
            <Input
              value={title}
              onChangeText={setTitle}
              placeholder="Enter title..."
              borderColor="$borderColor"
              focusStyle={{ borderColor: '$paper10' }}
            />
          </YStack>

          <YStack gap="$2">
            <Label color="$color">Content</Label>
            <TextArea
              value={content}
              onChangeText={setContent}
              placeholder="Write your thoughts here..."
              size="$4"
              minHeight={200}
              borderColor="$borderColor"
              focusStyle={{ borderColor: '$paper10' }}
            />
          </YStack>

          <Spacer size="$4" />

          <Form.Trigger asChild>
            <Button backgroundColor="$paper6" color="white">
              Save Entry
            </Button>
          </Form.Trigger>
        </Form>
      </YStack>
    </SafeAreaView>
  );
}

export default function NewEntryScreen() {
  return (
    <Theme name="paper">
      <NewEntryContent />
    </Theme>
  );
}
