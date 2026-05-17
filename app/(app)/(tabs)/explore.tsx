import React, { useState } from 'react';
import { YStack, Text, Theme, Form, Input, TextArea, Button, useTheme } from 'tamagui';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Fonts } from '@/constants/theme';
import { useRouter } from 'expo-router';

export default function NewEntryScreen() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const theme = useTheme();
  const router = useRouter();

  const handleSubmit = () => {
    // In a real app, we would save the entry here.
    // For now, we'll just go back to history.
    console.log('Saving entry:', { title, content });
    router.replace('/');
  };

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <YStack f={1} p="$4" gap="$4">
          <Text
            fontSize="$9"
            fontWeight="bold"
            mb="$2"
            style={{ fontFamily: Fonts.rounded }}
          >
            New Entry
          </Text>

          <Form onSubmit={handleSubmit} gap="$4">
            <YStack gap="$2">
              <Text fontWeight="600">Title</Text>
              <Input
                placeholder="Entry Title"
                value={title}
                onChangeText={setTitle}
                backgroundColor="$background"
              />
            </YStack>

            <YStack gap="$2" f={1}>
              <Text fontWeight="600">Thoughts</Text>
              <TextArea
                placeholder="What's on your mind?"
                value={content}
                onChangeText={setContent}
                f={1}
                minHeight={200}
                backgroundColor="$background"
                style={{ fontFamily: Fonts.serif }}
              />
            </YStack>

            <Form.Trigger asChild>
              <Button
                backgroundColor="$borderColor"
                color="white"
                size="$5"
                pressStyle={{ opacity: 0.8 }}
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
