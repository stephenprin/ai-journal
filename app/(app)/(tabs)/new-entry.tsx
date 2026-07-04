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

function InnerNewEntry() {
  const router = useRouter();
  const theme = useTheme();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = () => {
    // In a real app, we would save the entry here
    console.log("Submitting:", { title, content });
    router.replace("/");
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <ScrollView flex={1}>
        <YStack p="$4" gap="$4">
          <H3>New Journal Entry</H3>
          <Form onSubmit={handleSubmit} gap="$4">
            <YStack gap="$2">
              <Label>Title</Label>
              <Input
                placeholder="Entry title..."
                value={title}
                onChangeText={setTitle}
                borderColor="$borderColor"
                focusStyle={{ borderColor: "$paper10" }}
              />
            </YStack>

            <YStack gap="$2">
              <Label>Content</Label>
              <TextArea
                placeholder="Write your thoughts here..."
                value={content}
                onChangeText={setContent}
                minHeight={200}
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
      <InnerNewEntry />
    </Theme>
  );
}
