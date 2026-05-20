import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Button,
  Form,
  H3,
  Input,
  Label,
  ScrollView,
  TextArea,
  Theme,
  YStack,
  useTheme,
  Spacer,
} from 'tamagui';
import { useRouter } from 'expo-router';
import { useModal } from '@/constants/ModalContext';

function NewEntryContent() {
  const router = useRouter();
  const theme = useTheme();
  const { showModal } = useModal();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting'>('idle');

  const handleSubmit = () => {
    if (!title || !content) {
      showModal({
        type: 'alert',
        title: 'Missing Information',
        description: 'Please provide both a title and some content for your journal entry.',
      });
      return;
    }

    setStatus('submitting');

    // Simulate API call
    setTimeout(() => {
      setStatus('idle');
      showModal({
        type: 'alert',
        title: 'Success',
        description: 'Your journal entry has been saved!',
      });
      setTitle('');
      setContent('');
      router.push('/(app)/(tabs)');
    }, 1000);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <ScrollView flex={1} padding="$4">
        <YStack gap="$4">
          <H3 color="$color">New Journal Entry</H3>

          <Form onSubmit={handleSubmit} gap="$4">
            <YStack gap="$2">
              <Label color="$color" fontWeight="bold">Title</Label>
              <Input
                value={title}
                onChangeText={setTitle}
                placeholder="Enter entry title..."
                borderColor="$borderColor"
                backgroundColor="$background"
                focusStyle={{ borderColor: '$paper10' }}
              />
            </YStack>

            <YStack gap="$2">
              <Label color="$color" fontWeight="bold">Content</Label>
              <TextArea
                value={content}
                onChangeText={setContent}
                placeholder="How was your day?"
                minHeight={200}
                borderColor="$borderColor"
                backgroundColor="$background"
                focusStyle={{ borderColor: '$paper10' }}
              />
            </YStack>

            <Spacer size="$4" />

            <Form.Trigger asChild>
              <Button
                bg="#b97a57"
                color="white"
                borderColor="#b97a57"
                size="$4"
                disabled={status === 'submitting'}
                opacity={status === 'submitting' ? 0.5 : 1}
              >
                {status === 'submitting' ? 'Saving...' : 'Save Entry'}
              </Button>
            </Form.Trigger>
          </Form>
        </YStack>
      </ScrollView>
    </SafeAreaView>
  );
}

export default function NewEntryScreen() {
  return (
    <Theme name="paper">
      <NewEntryContent />
    </Theme>
  );
}
