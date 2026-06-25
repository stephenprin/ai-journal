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
  useTheme,
  YStack,
} from "tamagui";

function NewEntryScreenContent() {
  const theme = useTheme();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = () => {
    // Logic to save the entry would go here
    console.log("Saving entry:", { title, content });
    setTitle("");
    setContent("");
    alert("Entry saved! (Mock)");
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <ScrollView flex={1}>
        <YStack p="$4" gap="$4">
          <H2 color="$color">New Journal Entry</H2>
          <Form onSubmit={handleSubmit} gap="$4">
            <YStack gap="$2">
              <Label color="$color">Title</Label>
              <Input
                value={title}
                onChangeText={setTitle}
                placeholder="Enter a title..."
                borderColor="$borderColor"
                focusStyle={{ borderColor: "$paper10" }}
              />
            </YStack>

            <YStack gap="$2">
              <Label color="$color">Content</Label>
              <TextArea
                value={content}
                onChangeText={setContent}
                placeholder="Write your thoughts here..."
                h={300}
                borderColor="$borderColor"
                focusStyle={{ borderColor: "$paper10" }}
              />
            </YStack>

            <Form.Trigger asChild>
              <Button
                bg="#b97a57"
                color="white"
                borderColor="#b97a57"
                size="$4"
                disabled={!title || !content}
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

export default function NewEntryScreen() {
  return (
    <Theme name="paper">
      <NewEntryScreenContent />
    </Theme>
  );
}
