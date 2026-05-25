import { useRouter } from "expo-router";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Button,
  Form,
  H2,
  Input,
  Label,
  TextArea,
  Theme,
  useTheme,
  YStack,
} from "tamagui";

function NewEntryContent() {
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
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <YStack flex={1} p="$4" gap="$4">
        <H2 color="$color">New Journal Entry</H2>
        <Form gap="$4" onSubmit={handleSubmit}>
          <YStack gap="$2">
            <Label color="$color">Title</Label>
            <Input
              value={title}
              onChangeText={setTitle}
              placeholder="Give your entry a title..."
              borderColor="$borderColor"
              focusStyle={{ borderColor: "$paper10" }}
            />
          </YStack>

          <YStack gap="$2">
            <Label color="$color">Content</Label>
            <TextArea
              value={content}
              onChangeText={setContent}
              placeholder="What's on your mind?"
              minHeight={200}
              borderColor="$borderColor"
              focusStyle={{ borderColor: "$paper10" }}
            />
          </YStack>

          <Form.Trigger asChild>
            <Button backgroundColor="$paper6" color="white">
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
