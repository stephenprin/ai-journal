import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Form, H2, Input, TextArea, Theme, YStack, useTheme } from 'tamagui';

function NewEntryInner() {
  const router = useRouter();
  const theme = useTheme();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = () => {
    // In a real app, we would save the entry here
    console.log('Saving entry:', { title, content });
    router.replace('/(app)/(tabs)');
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <YStack flex={1} p="$4" gap="$4">
        <H2 color="$color">New Entry</H2>

        <Form onSubmit={handleSubmit} gap="$4">
          <YStack gap="$2">
            <Input
              placeholder="Title"
              value={title}
              onChangeText={setTitle}
              borderColor="$borderColor"
              focusStyle={{ borderColor: "$paper10" }}
              fontSize="$5"
            />
          </YStack>

          <YStack gap="$2" flex={1}>
            <TextArea
              placeholder="Write your thoughts..."
              value={content}
              onChangeText={setContent}
              borderColor="$borderColor"
              focusStyle={{ borderColor: "$paper10" }}
              minHeight={200}
              fontSize="$4"
            />
          </YStack>

          <Form.Trigger asChild>
            <Button
              bg="$paper6"
              color="white"
              size="$4"
              onPress={handleSubmit}
              disabled={!title || !content}
              opacity={!title || !content ? 0.5 : 1}
            >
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
      <NewEntryInner />
    </Theme>
  );
}
