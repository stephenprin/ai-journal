import { Fonts } from '@/constants/theme';
import { useRouter } from 'expo-router';
import { useState } from 'react';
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

export default function NewEntryScreen() {
  const theme = useTheme();
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = () => {
    setStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      // In a real app, we would save the entry here
      console.log('New entry submitted:', { title, content });
      router.push('/(tabs)');
    }, 1000);
  };

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <ScrollView flex={1} bg="$background">
          <YStack p="$4" gap="$4">
            <H1
              color="$color"
              style={{
                fontFamily: Fonts.rounded,
              }}
            >
              New Entry
            </H1>

            <Form gap="$4" onSubmit={handleSubmit}>
              <YStack gap="$2">
                <Label color="$color" style={{ fontFamily: Fonts.rounded }}>Title</Label>
                <Input
                  value={title}
                  onChangeText={setTitle}
                  placeholder="Give your entry a title..."
                  borderColor="$borderColor"
                  backgroundColor="$background"
                  focusStyle={{ borderColor: '$paper10' }}
                />
              </YStack>

              <YStack gap="$2">
                <Label color="$color" style={{ fontFamily: Fonts.rounded }}>Content</Label>
                <TextArea
                  value={content}
                  onChangeText={setContent}
                  placeholder="What's on your mind?"
                  borderColor="$borderColor"
                  backgroundColor="$background"
                  focusStyle={{ borderColor: '$paper10' }}
                  minHeight={200}
                />
              </YStack>

              <Form.Trigger asChild>
                <Button
                  bg="$paper6"
                  color="white"
                  borderColor="$paper6"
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
    </Theme>
  );
}
