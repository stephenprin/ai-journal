import { Button, Form, H2, Input, TextArea, Theme, YStack, Text, useTheme } from 'tamagui';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useState } from 'react';

function InnerNewEntry() {
  const theme = useTheme();
  const router = useRouter();
  const [status, setStatus] = useState<'off' | 'submitting' | 'submitted'>('off');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = () => {
    setStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setStatus('submitted');
      setTimeout(() => {
        router.replace('/');
      }, 1000);
    }, 1500);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <YStack f={1} padding="$4" backgroundColor="$background" space="$4">
        <H2 color="$color">New Journal Entry</H2>

        <Form
          gap="$4"
          onSubmit={handleSubmit}
          borderWidth={0}
        >
          <YStack space="$2">
            <Text color="$color" fontWeight="bold">Title</Text>
            <Input
              size="$4"
              placeholder="Enter title..."
              value={title}
              onChangeText={setTitle}
              backgroundColor="$background"
              borderColor="$borderColor"
              focusStyle={{ borderColor: '$borderColorFocus' }}
            />
          </YStack>

          <YStack space="$2" f={1}>
            <Text color="$color" fontWeight="bold">Content</Text>
            <TextArea
              size="$4"
              placeholder="Write your thoughts here..."
              f={1}
              minHeight={200}
              value={content}
              onChangeText={setContent}
              backgroundColor="$background"
              borderColor="$borderColor"
              focusStyle={{ borderColor: '$borderColorFocus' }}
            />
          </YStack>

          <Form.Trigger asChild>
            <Button
              backgroundColor="$paper6"
              color="white"
              disabled={status !== 'off'}
              opacity={status !== 'off' ? 0.5 : 1}
            >
              {status === 'off' ? 'Save Entry' : status === 'submitting' ? 'Saving...' : 'Saved!'}
            </Button>
          </Form.Trigger>
        </Form>
      </YStack>
    </SafeAreaView>
  );
}

export default function NewEntryScreen() {
  return (
    <Theme name="paper">
      <InnerNewEntry />
    </Theme>
  );
}
