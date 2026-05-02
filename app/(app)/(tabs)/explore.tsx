import { Button, H2, Input, Label, ScrollView, TextArea, Theme, YStack } from 'tamagui';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { useRouter } from 'expo-router';

export default function NewEntryScreen() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const router = useRouter();

  const handleSave = () => {
    // In a real app, this would save the entry to a database
    console.log('Saving entry:', { title, content });
    router.replace('/');
  };

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
        <ScrollView backgroundColor="$background">
          <YStack p="$4" gap="$4">
            <H2 color="$color">New Journal Entry</H2>

            <YStack gap="$2">
              <Label color="$color" fontWeight="bold">Title</Label>
              <Input
                placeholder="Enter title..."
                value={title}
                onChangeText={setTitle}
                backgroundColor="$background"
                borderColor="$borderColor"
                focusStyle={{ borderColor: '$paper10' }}
              />
            </YStack>

            <YStack gap="$2">
              <Label color="$color" fontWeight="bold">Content</Label>
              <TextArea
                placeholder="Write your thoughts..."
                value={content}
                onChangeText={setContent}
                numberOfLines={10}
                backgroundColor="$background"
                borderColor="$borderColor"
                focusStyle={{ borderColor: '$paper10' }}
                minHeight={200}
              />
            </YStack>

            <Button
              mt="$4"
              backgroundColor="$paper10"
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
