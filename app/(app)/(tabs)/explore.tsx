import { useState } from 'react';
import { Button, Form, H2, Input, TextArea, Theme, YStack, Text } from 'tamagui';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useModal } from '@/constants/ModalContext';

export default function NewEntryScreen() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const router = useRouter();
  const { showModal } = useModal();

  const handleSubmit = () => {
    if (!title || !content) {
      showModal({
        type: 'alert',
        title: 'Error',
        description: 'Please fill in both title and content.',
      });
      return;
    }

    // In a real app, we would save the entry here
    showModal({
      type: 'dialog',
      title: 'Success',
      description: 'Your journal entry has been saved!',
      onConfirm: () => {
        setTitle('');
        setContent('');
        router.push('/');
      },
      confirmText: 'Go to History',
    });
  };

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '$background' }}>
        <YStack f={1} p="$4" gap="$4" bg="$background">
          <H2 color="$color">New Journal Entry</H2>
          <Form gap="$4" onSubmit={handleSubmit}>
            <YStack gap="$2">
              <Text fontWeight="bold" color="$color">Title</Text>
              <Input
                placeholder="Enter title..."
                value={title}
                onChangeText={setTitle}
                backgroundColor="$background"
                color="$color"
                borderColor="$borderColor"
              />
            </YStack>

            <YStack gap="$2">
              <Text fontWeight="bold" color="$color">Content</Text>
              <TextArea
                placeholder="Write your thoughts here..."
                value={content}
                onChangeText={setContent}
                h={200}
                backgroundColor="$background"
                color="$color"
                borderColor="$borderColor"
              />
            </YStack>

            <Form.Trigger asChild>
              <Button backgroundColor="$paper10" color="white">
                Save Entry
              </Button>
            </Form.Trigger>
          </Form>
        </YStack>
      </SafeAreaView>
    </Theme>
  );
}
