import { useState } from 'react';
import { SafeAreaView } from 'react-native';
import { Theme, Form, YStack, H2, Input, TextArea, Button, useTheme, Text } from 'tamagui';
import { useRouter } from 'expo-router';
import { Fonts } from '@/constants/theme';

export default function NewEntryScreen() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const theme = useTheme();
  const router = useRouter();

  const handleSubmit = () => {
    // In a real app, we would save the entry here
    console.log('Submitting entry:', { title, content });
    router.replace('/(tabs)');
  };

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <YStack f={1} p="$4" gap="$4">
          <H2 style={{ fontFamily: Fonts.rounded }}>New Journal Entry</H2>

          <Form f={1} gap="$4" onSubmit={handleSubmit}>
            <YStack gap="$2">
              <Text style={{ fontFamily: Fonts.rounded, fontWeight: 'bold' }}>Title</Text>
              <Input
                size="$4"
                placeholder="Entry title..."
                value={title}
                onChangeText={setTitle}
                style={{ fontFamily: Fonts.rounded }}
              />
            </YStack>

            <YStack gap="$2" f={1}>
              <Text style={{ fontFamily: Fonts.rounded, fontWeight: 'bold' }}>Content</Text>
              <TextArea
                f={1}
                size="$4"
                placeholder="Write your thoughts here..."
                value={content}
                onChangeText={setContent}
                textAlignVertical="top"
                style={{ fontFamily: Fonts.serif, fontSize: 16 }}
              />
            </YStack>

            <Form.Trigger asChild>
              <Button
                size="$5"
                themeInverse
                disabled={!title || !content}
                style={{ fontFamily: Fonts.rounded, fontWeight: 'bold' }}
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
