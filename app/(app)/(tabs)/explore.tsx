import { useState } from 'react';
import { useRouter } from 'expo-router';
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
  Paragraph
} from 'tamagui';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Fonts } from '@/constants/theme';
import { useModal } from '@/constants/ModalContext';

export default function NewEntryScreen() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const router = useRouter();
  const theme = useTheme();
  const { showModal } = useModal();

  const handleSubmit = async () => {
    if (!title || !content) {
      showModal({
        type: 'dialog',
        title: 'Missing Fields',
        description: 'Please provide both a title and some content for your journal entry.',
      });
      return;
    }

    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    showModal({
      type: 'dialog',
      title: 'Success!',
      description: 'Your journal entry has been saved.',
      onConfirm: () => {
        setTitle('');
        setContent('');
        setIsSubmitting(false);
        router.push('/(app)/(tabs)/');
      }
    });
  };

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background?.get() || '#fdfaf6' }}>
        <YStack flex={1} padding="$4" gap="$4">
          <H2 color="$color" style={{ fontFamily: Fonts?.rounded }}>
            New Journal Entry
          </H2>

          <Paragraph color="$color" opacity={0.7}>
            Capture your thoughts and memories.
          </Paragraph>

          <Form gap="$4" onSubmit={handleSubmit}>
            <YStack gap="$2">
              <Label color="$color" htmlFor="title">Title</Label>
              <Input
                id="title"
                value={title}
                onChangeText={setTitle}
                placeholder="Give your entry a title..."
                borderColor="$borderColor"
                focusStyle={{ borderColor: '$paper10' }}
                backgroundColor="$background"
              />
            </YStack>

            <YStack gap="$2">
              <Label color="$color" htmlFor="content">Content</Label>
              <TextArea
                id="content"
                value={content}
                onChangeText={setContent}
                placeholder="What's on your mind?"
                numberOfLines={10}
                borderColor="$borderColor"
                focusStyle={{ borderColor: '$paper10' }}
                backgroundColor="$background"
                minHeight={200}
              />
            </YStack>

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
    </Theme>
  );
}
