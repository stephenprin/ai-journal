import React, { useState } from 'react';
import {
  Button,
  Form,
  H2,
  Input,
  Label,
  TextArea,
  Theme,
  YStack,
  useTheme,
  Spacer
} from 'tamagui';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useModal } from '@/constants/ModalContext';

function NewEntryContent() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const theme = useTheme();
  const router = useRouter();
  const { showModal } = useModal();

  const handleSubmit = async () => {
    if (!title || !content) {
      showModal({
        type: 'alert',
        title: 'Missing Information',
        description: 'Please provide both a title and content for your journal entry.',
      });
      return;
    }

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      showModal({
        type: 'alert',
        title: 'Success',
        description: 'Your journal entry has been saved!',
        onCancel: () => {
          setTitle('');
          setContent('');
          router.push('/');
        }
      });
    }, 1000);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <YStack flex={1} p="$4" gap="$4">
        <H2 color="$color">New Entry</H2>

        <Form onSubmit={handleSubmit} gap="$4">
          <YStack gap="$2">
            <Label color="$color" fontSize="$4">Title</Label>
            <Input
              value={title}
              onChangeText={setTitle}
              placeholder="Give your entry a title..."
              borderColor="$borderColor"
              focusStyle={{ borderColor: '$paper10' }}
            />
          </YStack>

          <YStack gap="$2">
            <Label color="$color" fontSize="$4">How was your day?</Label>
            <TextArea
              value={content}
              onChangeText={setContent}
              placeholder="Start writing..."
              minHeight={200}
              borderColor="$borderColor"
              focusStyle={{ borderColor: '$paper10' }}
            />
          </YStack>

          <Spacer />

          <Form.Trigger asChild>
            <Button
              size="$4"
              backgroundColor="#b97a57"
              color="white"
              disabled={isSubmitting}
              opacity={isSubmitting ? 0.5 : 1}
            >
              {isSubmitting ? 'Saving...' : 'Save Entry'}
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
      <NewEntryContent />
    </Theme>
  );
}
