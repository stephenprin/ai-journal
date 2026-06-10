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

const NewEntryContent = () => {
  const theme = useTheme();
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = () => {
    // In a real app, we would save the entry here.
    // For now, we'll just redirect back to the history.
    router.replace("/(app)/(tabs)");
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <ScrollView flex={1}>
        <YStack p="$4" gap="$4">
          <H2 color="$color">New Journal Entry</H2>
          <Form onSubmit={handleSubmit} gap="$4">
            <YStack gap="$2">
              <Label color="$color" htmlFor="title">
                Title
              </Label>
              <Input
                id="title"
                value={title}
                onChangeText={setTitle}
                placeholder="What's on your mind?"
                borderColor="$borderColor"
                focusStyle={{ borderColor: "$paper10" }}
              />
            </YStack>

            <YStack gap="$2">
              <Label color="$color" htmlFor="content">
                Entry
              </Label>
              <TextArea
                id="content"
                value={content}
                onChangeText={setContent}
                placeholder="Write your thoughts here..."
                borderColor="$borderColor"
                focusStyle={{ borderColor: "$paper10" }}
                minHeight={200}
              />
            </YStack>

            <Form.Trigger asChild>
              <Button
                bg="$paper6"
                color="white"
                borderColor="$paper6"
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
};

export default function NewEntryScreen() {
  return (
    <Theme name="paper">
      <NewEntryContent />
    </Theme>
  );
}
