import { useRouter } from "expo-router";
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

function NewEntryContent() {
  const router = useRouter();
  const theme = useTheme();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = () => {
    // In a real app, we would save the entry here
    console.log("Submitting entry:", { title, content });
    router.replace("/(app)/(tabs)");
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <ScrollView p="$4">
        <YStack gap="$4">
          <H2 color="$color">New Journal Entry</H2>
          <Form onSubmit={handleSubmit} gap="$4">
            <YStack gap="$2">
              <Label color="$color">Title</Label>
              <Input
                value={title}
                onChangeText={setTitle}
                placeholder="Entry title"
                borderColor="$borderColor"
                focusStyle={{ borderColor: "$paper10" }}
              />
            </YStack>

            <YStack gap="$2">
              <Label color="$color">Content</Label>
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
      <NewEntryContent />
    </Theme>
  );
}
