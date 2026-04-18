import { Fonts } from '@/constants/theme';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, H2, Input, Label, Paragraph, ScrollView, TextArea, Theme, YStack } from 'tamagui';

export default function NewEntryScreen() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSave = () => {
    // Logic to save entry would go here
    console.log('Saving entry:', { title, content });
    alert('Entry saved! (Simulation)');
    setTitle('');
    setContent('');
  };

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
        <YStack flex={1} backgroundColor="$background">
          <YStack p="$4" gap="$2">
            <H2 color="$color" style={{ fontFamily: Fonts.rounded }}>
              New Entry
            </H2>
            <Paragraph color="$color" opacity={0.7}>
              Capture your thoughts and feelings.
            </Paragraph>
          </YStack>

          <ScrollView p="$4">
            <YStack gap="$4">
              <YStack gap="$2">
                <Label color="$color" fontSize="$4" fontWeight="600">Title</Label>
                <Input
                  value={title}
                  onChangeText={setTitle}
                  placeholder="What's on your mind?"
                  backgroundColor="$background"
                  borderColor="$borderColor"
                  focusStyle={{ borderColor: '$paper10' }}
                />
              </YStack>

              <YStack gap="$2" flex={1}>
                <Label color="$color" fontSize="$4" fontWeight="600">Content</Label>
                <TextArea
                  value={content}
                  onChangeText={setContent}
                  placeholder="Start writing..."
                  minHeight={300}
                  backgroundColor="$background"
                  borderColor="$borderColor"
                  focusStyle={{ borderColor: '$paper10' }}
                  style={{ fontFamily: Fonts.serif, fontSize: 16 }}
                />
              </YStack>

              <Button
                mt="$4"
                size="$5"
                backgroundColor="$paper6"
                color="white"
                onPress={handleSave}
                disabled={!title || !content}
                opacity={!title || !content ? 0.5 : 1}
              >
                Save Reflection
              </Button>
            </YStack>
          </ScrollView>
        </YStack>
      </SafeAreaView>
    </Theme>
  );
}
