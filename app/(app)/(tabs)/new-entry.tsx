import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Button,
  Form,
  H2,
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

  const handleSubmit = () => {
    // In a real app, we would save the entry here
    console.log("Submitting entry:", { title, content });
    alert("Entry saved! (Mock)");
    setTitle("");
    setContent("");
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <ScrollView flex={1}>
        <YStack p="$4" gap="$4">
          <H2 color="$color">New Journal Entry</H2>

          <Form onSubmit={handleSubmit} gap="$4">
            <YStack gap="$2">
              <Label color="$color" fontSize="$5">Title</Label>
              <Input
                value={title}
                onChangeText={setTitle}
                placeholder="Entry title..."
                borderColor="$borderColor"
                focusStyle={{ borderColor: "$paper10" }}
              />
            </YStack>

            <YStack gap="$2">
              <Label color="$color" fontSize="$5">Content</Label>
              <TextArea
                value={content}
                onChangeText={setContent}
                placeholder="Write your thoughts..."
                minHeight={200}
                borderColor="$borderColor"
                focusStyle={{ borderColor: "$paper10" }}
              />
            </YStack>

            <Form.Trigger asChild>
              <Button
                bg="$paper6"
                color="white"
                size="$4"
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
