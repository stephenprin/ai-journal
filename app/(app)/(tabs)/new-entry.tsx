import { useRouter } from "expo-router";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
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
} from "tamagui";

export default function NewEntryScreen() {
  return (
    <Theme name="paper">
      <NewEntryContent />
    </Theme>
  );
}

function NewEntryContent() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const theme = useTheme();
  const router = useRouter();

  const handleSubmit = () => {
    if (!title || !content) return;
    // In a real app, you would save the entry here.
    // For now, we'll just go back to the history.
    console.log("Saving entry:", { title, content });
    router.replace("/(app)/(tabs)");
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <ScrollView flex={1}>
        <YStack p="$4" gap="$4">
          <H3 color="$color" style={{ textAlign: "center" }}>
            New Journal Entry
          </H3>

          <Form gap="$4" onSubmit={handleSubmit}>
            <YStack gap="$2">
              <Label color="$color" fontSize="$4">Title</Label>
              <Input
                placeholder="What's on your mind?"
                value={title}
                onChangeText={setTitle}
                borderColor="$borderColor"
                focusStyle={{ borderColor: "$paper10" }}
              />
            </YStack>

            <YStack gap="$2">
              <Label color="$color" fontSize="$4">Content</Label>
              <TextArea
                placeholder="Write your thoughts here..."
                value={content}
                onChangeText={setContent}
                h={300}
                borderColor="$borderColor"
                focusStyle={{ borderColor: "$paper10" }}
              />
            </YStack>

            <Form.Trigger asChild>
              <Button
                size="$4"
                bg="#b97a57"
                color="white"
                borderColor="#b97a57"
                mt="$4"
                disabled={!title || !content}
                opacity={!title || !content ? 0.5 : 1}
              >
                Save Entry
              </Button>
            </Form.Trigger>
          </Form>
        </YStack>
      </ScrollView>
    </SafeAreaView>
  );
}
