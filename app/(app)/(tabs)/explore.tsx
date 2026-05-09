import { Fonts } from '@/constants/theme';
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

export default function NewEntryScreen() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const theme = useTheme();

  const handleSubmit = () => {
    console.log('Submitting entry:', { title, content });
    // In a real app, this would save to a backend or local storage
    alert('Entry Saved!');
    setTitle('');
    setContent('');
  };

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <ScrollView flex={1}>
          <YStack p="$4" gap="$4">
            <H2
              style={{
                fontFamily: Fonts.rounded,
                color: theme.color.get(),
              }}
            >
              New Journal Entry
            </H2>

            <Form gap="$4" onSubmit={handleSubmit}>
              <YStack gap="$2">
                <Label style={{ fontFamily: Fonts.rounded }}>Title</Label>
                <Input
                  placeholder="What's on your mind?"
                  value={title}
                  onChangeText={setTitle}
                  borderColor="$borderColor"
                />
              </YStack>

              <YStack gap="$2">
                <Label style={{ fontFamily: Fonts.rounded }}>Your Thoughts</Label>
                <TextArea
                  placeholder="Write your thoughts here..."
                  value={content}
                  onChangeText={setContent}
                  minHeight={200}
                  borderColor="$borderColor"
                />
              </YStack>

              <Button
                bg="$paper5"
                color="white"
                onPress={handleSubmit}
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
