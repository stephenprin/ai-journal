import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Button,
  Form,
  H1,
  Input,
  Label,
  ScrollView,
  TextArea,
  Theme,
  YStack,
  useTheme,
} from 'tamagui';

import { Fonts } from '@/constants/theme';
import { useModal } from '@/constants/ModalContext';

export default function NewEntryScreen() {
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
        onCancel: () => {
          setTitle('');
          setContent('');
          router.push('/(app)/(tabs)/');
        }
      });
    }, 1000);
  };

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <ScrollView flex={1}>
          <YStack p="$4" gap="$4">
            <H1 fontFamily={Fonts.rounded} color="$color">
              New Entry
            </H1>

            <Form onSubmit={handleSubmit} gap="$4">
              <YStack gap="$2">
                <Label color="$color" fontSize="$4" fontWeight="bold">Title</Label>
                <Input
                  size="$4"
                  placeholder="Give your entry a title..."
                  value={title}
                  onChangeText={setTitle}
                  backgroundColor="$background"
                  borderColor="$borderColor"
                  focusStyle={{ borderColor: '$paper10' }}
                />
              </YStack>

              <YStack gap="$2">
                <Label color="$color" fontSize="$4" fontWeight="bold">Thoughts</Label>
                <TextArea
                  size="$4"
                  minHeight={200}
                  placeholder="What's on your mind today?"
                  value={content}
                  onChangeText={setContent}
                  backgroundColor="$background"
                  borderColor="$borderColor"
                  focusStyle={{ borderColor: '$paper10' }}
                />
              </YStack>

              <Button
                size="$5"
                backgroundColor="$paper6"
                color="white"
                onPress={handleSubmit}
                disabled={status === 'submitting'}
                opacity={status === 'submitting' ? 0.6 : 1}
              >
                {status === 'submitting' ? 'Saving...' : 'Save Entry'}
              </Button>
            </Form>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
