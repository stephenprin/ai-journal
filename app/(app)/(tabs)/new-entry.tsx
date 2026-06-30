import { useRouter } from "expo-router";
import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Button,
  Form,
  H3,
  Input,
  Label,
  TextArea,
  Theme,
  YStack,
  useTheme,
} from "tamagui";

export default function NewEntryScreen() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const router = useRouter();
  const theme = useTheme();

  const handleSubmit = () => {
    // In a real app, we would save the entry here
    console.log("Saving entry:", { title, content });
    router.push("/(app)/(tabs)");
  };

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <YStack flex={1} p="$4" gap="$4">
          <H3>New Journal Entry</H3>
          <Form gap="$4" onSubmit={handleSubmit}>
            <YStack gap="$2">
              <Label>Title</Label>
              <Input
                placeholder="Enter title"
                value={title}
                onChangeText={setTitle}
                borderColor="$borderColor"
                focusStyle={{ borderColor: "$borderColorHover" }}
              />
            </YStack>

            <YStack gap="$2">
              <Label>Content</Label>
              <TextArea
                placeholder="Write your thoughts..."
                value={content}
                onChangeText={setContent}
                h={200}
                borderColor="$borderColor"
                focusStyle={{ borderColor: "$borderColorHover" }}
              />
            </YStack>

            <Form.Trigger asChild>
              <Button bg="$paper6" color="white">
                Save Entry
              </Button>
            </Form.Trigger>
          </Form>
        </YStack>
      </SafeAreaView>
    </Theme>
  );
}
