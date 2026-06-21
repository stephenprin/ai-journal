import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { Button, Form, H2, Input, TextArea, Theme, YStack, useTheme, Text } from 'tamagui';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

function NewEntryContent() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const router = useRouter();
  const theme = useTheme();

  const handleSubmit = () => {
    // In a real app, we would save the entry here
    console.log('Saving entry:', { title, content });
    router.push('/');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background.get() }]}>
      <YStack padding="$4" flex={1} space="$4">
        <H2>New Journal Entry</H2>

        <Form onSubmit={handleSubmit} space="$4">
          <YStack space="$2">
            <Text fontWeight="bold">Title</Text>
            <Input
              placeholder="Give your entry a title..."
              value={title}
              onChangeText={setTitle}
              size="$4"
            />
          </YStack>

          <YStack space="$2">
            <Text fontWeight="bold">Content</Text>
            <TextArea
              placeholder="What's on your mind?"
              value={content}
              onChangeText={setContent}
              size="$4"
              height={200}
            />
          </YStack>

          <Form.Trigger asChild>
            <Button themeInverse size="$4" backgroundColor="$paper6" color="white">
              Save Entry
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
