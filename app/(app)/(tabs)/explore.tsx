import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Button,
  Form,
  H1,
  Input,
  Label,
  ScrollView,
  TextArea,
  Theme,
  XStack,
  YStack,
  useTheme,
} from 'tamagui';

import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';
import { useRouter } from 'expo-router';

export default function NewEntryScreen() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const theme = useTheme();
  const router = useRouter();

  const handleSubmit = () => {
    // In a real app, we would save the entry here
    console.log({ title, content });
    router.push('/');
  };

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <ScrollView flex={1} bg="$background">
          <YStack p="$4" gap="$4">
            <XStack ai="center" gap="$2">
              <IconSymbol name="plus" size={32} color={theme.color.get()} />
              <H1
                color="$color"
                style={{
                  fontFamily: Fonts.rounded,
                }}>
                New Entry
              </H1>
            </XStack>

            <Form onSubmit={handleSubmit} gap="$4">
              <YStack gap="$2">
                <Label color="$color" style={{ fontFamily: Fonts.rounded }}>Title</Label>
                <Input
                  value={title}
                  onChangeText={setTitle}
                  placeholder="Entry Title"
                  borderColor="$borderColor"
                  focusStyle={{ borderColor: '$paper10' }}
                  style={{ fontFamily: Fonts.serif }}
                />
              </YStack>

              <YStack gap="$2">
                <Label color="$color" style={{ fontFamily: Fonts.rounded }}>Content</Label>
                <TextArea
                  value={content}
                  onChangeText={setContent}
                  placeholder="Write your thoughts..."
                  borderColor="$borderColor"
                  focusStyle={{ borderColor: '$paper10' }}
                  size="$4"
                  minHeight={200}
                  style={{ fontFamily: Fonts.serif }}
                />
              </YStack>

              <Form.Trigger asChild>
                <Button
                  bg="#b97a57"
                  color="white"
                  borderColor="#b97a57"
                  size="$4"
                  disabled={!title || !content}>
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
