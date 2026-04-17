import { Fonts } from '@/constants/theme';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Button,
  H2,
  Input,
  Label,
  Paragraph,
  ScrollView,
  TextArea,
  Theme,
  YStack,
} from 'tamagui';

export default function NewEntryScreen() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSave = () => {
    setIsLoading(true);
    // Simulate saving
    setTimeout(() => {
      setIsLoading(false);
      setTitle('');
      setContent('');
      router.push('/');
    }, 1000);
  };

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
        <ScrollView flex={1} backgroundColor="$background">
          <YStack p="$4" gap="$4">
            <YStack mb="$2" gap="$1">
              <H2 style={{ fontFamily: Fonts.rounded }}>New Journal Entry</H2>
              <Paragraph opacity={0.7}>Capture your thoughts and feelings</Paragraph>
            </YStack>

            <YStack gap="$2">
              <Label color="$color" fontWeight="bold">Title</Label>
              <Input
                placeholder="Entry Title"
                value={title}
                onChangeText={setTitle}
                borderColor="$borderColor"
                backgroundColor="$background"
                focusStyle={{ borderColor: '$paper10' }}
              />
            </YStack>

            <YStack gap="$2">
              <Label color="$color" fontWeight="bold">How are you feeling?</Label>
              <TextArea
                placeholder="Write your thoughts here..."
                value={content}
                onChangeText={setContent}
                minHeight={200}
                borderColor="$borderColor"
                backgroundColor="$background"
                focusStyle={{ borderColor: '$paper10' }}
              />
            </YStack>

            <Button
              mt="$4"
              backgroundColor="$paper6"
              color="white"
              fontWeight="bold"
              size="$5"
              onPress={handleSave}
              disabled={isLoading || !title || !content}
              opacity={isLoading || !title || !content ? 0.6 : 1}
            >
              {isLoading ? 'Saving...' : 'Save Entry'}
            </Button>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
