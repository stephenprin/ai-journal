import { useRouter } from 'expo-router';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Form, H2, Input, TextArea, Theme, YStack, useTheme } from 'tamagui';

export default function NewEntryScreen() {
  return (
    <Theme name="paper">
      <NewEntryContent />
    </Theme>
  );
}

function NewEntryContent() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const router = useRouter();
  const theme = useTheme();

  const handleSubmit = () => {
    // In a real app, we would save the entry here
    console.log('Submitting entry:', { title, content });
    router.replace('/');
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <YStack f={1} p="$4" gap="$4">
        <H2 color="$color" fontFamily="$rounded">New Entry</H2>
        <Form onSubmit={handleSubmit} gap="$4">
          <YStack gap="$2">
            <Input
              placeholder="Title"
              value={title}
              onChangeText={setTitle}
              size="$4"
              borderColor="$borderColor"
              focusStyle={{ borderColor: '$borderColorFocus' }}
            />
            <TextArea
              placeholder="What's on your mind?"
              value={content}
              onChangeText={setContent}
              size="$4"
              h={300}
              borderColor="$borderColor"
              focusStyle={{ borderColor: '$borderColorFocus' }}
            />
          </YStack>
          <Form.Trigger asChild>
            <Button
              backgroundColor="$paper6"
              color="white"
              disabled={!title || !content}
              opacity={(!title || !content) ? 0.5 : 1}
            >
              Save Entry
            </Button>
          </Form.Trigger>
        </Form>
      </YStack>
    </SafeAreaView>
  );
}
