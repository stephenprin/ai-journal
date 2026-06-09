import { Fonts } from '@/constants/theme';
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

const NewEntryContent = () => {
  const router = useRouter();
  const theme = useTheme();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSave = () => {
    // In a real app, this would save to a database
    console.log('Saving entry:', { title, content });
    router.replace('/(app)/(tabs)');
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <ScrollView flex={1} bg="$background">
        <YStack p="$4" gap="$4">
          <H2
            color="$color"
            style={{
              fontFamily: Fonts.rounded,
            }}
          >
            New Entry
          </H2>

          <Form onSubmit={handleSave} gap="$4">
            <YStack gap="$2">
              <Label color="$color" style={{ fontFamily: Fonts.rounded }}>Title</Label>
              <Input
                value={title}
                onChangeText={setTitle}
                placeholder="Entry title..."
                borderColor="$borderColor"
                backgroundColor="$background"
                focusStyle={{ borderColor: '$paper10' }}
              />
            </YStack>

            <YStack gap="$2">
              <Label color="$color" style={{ fontFamily: Fonts.rounded }}>How are you feeling?</Label>
              <TextArea
                value={content}
                onChangeText={setContent}
                placeholder="Write your thoughts here..."
                borderColor="$borderColor"
                backgroundColor="$background"
                minHeight={200}
                focusStyle={{ borderColor: '$paper10' }}
              />
            </YStack>

            <Form.Trigger asChild>
              <Button
                bg="$paper6"
                color="white"
                size="$4"
                fontWeight="bold"
                borderRadius="$4"
                marginTop="$4"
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
