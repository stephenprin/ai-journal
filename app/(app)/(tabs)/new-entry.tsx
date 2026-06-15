import { Button, Form, H2, Input, TextArea, Theme, YStack } from 'tamagui';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

export default function NewEntryScreen() {
  const router = useRouter();

  const handleSubmit = () => {
    // In a real app, we would save the entry here
    alert('Entry saved!');
    router.push('/');
  };

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
        <YStack flex={1} padding="$4" gap="$4">
          <H2 color="$paper10">New Journal Entry</H2>
          <Form onSubmit={handleSubmit} gap="$4">
            <YStack gap="$2">
              <Input
                placeholder="Title"
                size="$4"
                backgroundColor="white"
                borderColor="$paper5"
                focusStyle={{ borderColor: '$paper6' }}
              />
            </YStack>
            <YStack gap="$2">
              <TextArea
                placeholder="How was your day?"
                size="$4"
                minHeight={200}
                backgroundColor="white"
                borderColor="$paper5"
                focusStyle={{ borderColor: '$paper6' }}
              />
            </YStack>
            <Form.Trigger asChild>
              <Button backgroundColor="$paper6" color="white" size="$5">
                Save Entry
              </Button>
            </Form.Trigger>
          </Form>
        </YStack>
      </SafeAreaView>
    </Theme>
  );
}
