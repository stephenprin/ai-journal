import { useRouter } from 'expo-router';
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
  const router = useRouter();
  const theme = useTheme();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = () => {
    // In a real app, we would save the entry here
    console.log('Submitting entry:', { title, content });
    router.replace('/(app)/(tabs)');
  };

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <ScrollView flex={1} padding="$4">
          <YStack gap="$4">
            <H2 color="$color">New Journal Entry</H2>
            <Form gap="$4" onSubmit={handleSubmit}>
              <YStack gap="$2">
                <Label color="$color" fontSize="$5">Title</Label>
                <Input
                  value={title}
                  onChangeText={setTitle}
                  placeholder="Give your entry a title..."
                  borderColor="$borderColor"
                  backgroundColor="$background"
                  focusStyle={{ borderColor: '$borderColorHover' }}
                />
              </YStack>

              <YStack gap="$2">
                <Label color="$color" fontSize="$5">Content</Label>
                <TextArea
                  value={content}
                  onChangeText={setContent}
                  placeholder="Write your thoughts here..."
                  minHeight={200}
                  borderColor="$borderColor"
                  backgroundColor="$background"
                  focusStyle={{ borderColor: '$borderColorHover' }}
                />
              </YStack>

              <Form.Trigger asChild>
                <Button
                  backgroundColor="#b97a57"
                  color="white"
                  fontWeight="bold"
                  size="$4"
                  pressStyle={{ opacity: 0.8 }}
                >
                  Save Entry
                </Button>
              </Form.Trigger>
            </Form>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
