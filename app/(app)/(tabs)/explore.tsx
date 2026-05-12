import { Fonts } from '@/constants/theme';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Button,
  H1,
  Input,
  Label,
  ScrollView,
  TextArea,
  Theme,
  YStack,
  useTheme,
} from 'tamagui';

export default function NewEntryScreen() {
  const theme = useTheme();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSave = () => {
    // Logic to save entry would go here
    alert('Entry saved! (Mock only)');
    setTitle('');
    setContent('');
  };

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <ScrollView flex={1}>
          <YStack p="$4" gap="$4">
            <H1
              color="$color"
              style={{
                fontFamily: Fonts.rounded,
                textAlign: 'left'
              }}
            >
              New Entry
            </H1>

            <YStack gap="$2">
              <Label color="$color" style={{ fontFamily: Fonts.rounded }}>Title</Label>
              <Input
                placeholder="Give your entry a title..."
                value={title}
                onChangeText={setTitle}
                backgroundColor="$background"
                borderColor="$borderColor"
                focusStyle={{ borderColor: '$paper10' }}
              />
            </YStack>

            <YStack gap="$2">
              <Label color="$color" style={{ fontFamily: Fonts.rounded }}>Your Thoughts</Label>
              <TextArea
                placeholder="What's on your mind today?"
                value={content}
                onChangeText={setContent}
                backgroundColor="$background"
                borderColor="$borderColor"
                minHeight={200}
                focusStyle={{ borderColor: '$paper10' }}
                style={{ fontFamily: Fonts.serif, fontSize: 16 }}
              />
            </YStack>

            <Button
              mt="$4"
              backgroundColor="#b97a57"
              color="white"
              onPress={handleSave}
              disabled={!title || !content}
              opacity={!title || !content ? 0.5 : 1}
            >
              Save Entry
            </Button>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
