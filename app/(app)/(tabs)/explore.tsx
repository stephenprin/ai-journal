import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Button,
  H1,
  Input,
  Label,
  Paragraph,
  ScrollView,
  TextArea,
  Theme,
  YStack,
  Spacer
} from 'tamagui';
import { useRouter } from 'expo-router';
import { Fonts } from '@/constants/theme';

export default function NewEntryScreen() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const router = useRouter();

  const handleSave = () => {
    // In a real app, we would save the entry here
    console.log('Saving entry:', { title, content });
    router.replace('/(app)/(tabs)');
  };

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '$background' }}>
        <ScrollView flex={1}>
          <YStack p="$4" gap="$4">
            <YStack gap="$1">
              <H1 color="$color" style={{ fontFamily: Fonts.rounded }}>
                New Entry
              </H1>
              <Paragraph color="$color" opacity={0.6}>
                Capture your thoughts
              </Paragraph>
            </YStack>

            <YStack gap="$4">
              <YStack gap="$2">
                <Label color="$color" size="$4">Title</Label>
                <Input
                  placeholder="Give it a title..."
                  value={title}
                  onChangeText={setTitle}
                  borderColor="$borderColor"
                  focusStyle={{ borderColor: '$paper10' }}
                  backgroundColor="transparent"
                />
              </YStack>

              <YStack gap="$2">
                <Label color="$color" size="$4">Content</Label>
                <TextArea
                  placeholder="What's on your mind?"
                  value={content}
                  onChangeText={setContent}
                  borderColor="$borderColor"
                  focusStyle={{ borderColor: '$paper10' }}
                  backgroundColor="transparent"
                  minHeight={200}
                />
              </YStack>

              <Spacer />

              <Button
                bg="#b97a57"
                color="white"
                size="$4"
                onPress={handleSave}
                disabled={!title || !content}
                opacity={!title || !content ? 0.6 : 1}
              >
                Save Entry
              </Button>
            </YStack>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
