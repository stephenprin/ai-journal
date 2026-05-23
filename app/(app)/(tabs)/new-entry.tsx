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
  useTheme,
  YStack,
} from "tamagui";

function NewEntryContent() {
  const theme = useTheme();
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = () => {
    // In a real app, this would save the entry.
    // For now, we'll just redirect to history.
    console.log("New entry submitted:", { title, content });
    router.replace("/(app)/(tabs)");
  };

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: theme.background.get() }}
      edges={["top"]}
    >
      <ScrollView flex={1}>
        <YStack padding="$4" gap="$4">
          <H2 color="$color">New Journal Entry</H2>
          <Form onSubmit={handleSubmit} gap="$4">
            <YStack gap="$2">
              <Label color="$color" fontSize="$5">
                Title
              </Label>
              <Input
                placeholder="Enter title..."
                value={title}
                onChangeText={setTitle}
                backgroundColor="$background"
                borderColor="$borderColor"
                focusStyle={{ borderColor: "$paper10" }}
              />
            </YStack>

            <YStack gap="$2">
              <Label color="$color" fontSize="$5">
                Content
              </Label>
              <TextArea
                placeholder="Write your thoughts..."
                value={content}
                onChangeText={setContent}
                height={300}
                backgroundColor="$background"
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
                marginTop="$4"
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

export default function NewEntryScreen() {
  return (
    <Theme name="paper">
      <NewEntryContent />
    </Theme>
  );
}
