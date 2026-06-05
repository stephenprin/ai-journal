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
      <ScrollView flex={1} bg="$background">
        <YStack p="$4" gap="$4">
          <H2 color="$color">New Entry</H2>

          <Form gap="$4" onSubmit={handleSubmit}>
            <YStack gap="$2">
              <Label color="$color" fontSize="$4" fontWeight="600">
                Title
              </Label>
              <Input
                value={title}
                onChangeText={setTitle}
                placeholder="What's on your mind?"
                backgroundColor="$background"
                borderColor="$borderColor"
                focusStyle={{ borderColor: "$paper10" }}
              />
            </YStack>

            <YStack gap="$2">
              <Label color="$color" fontSize="$4" fontWeight="600">
                Content
              </Label>
              <TextArea
                value={content}
                onChangeText={setContent}
                placeholder="Write your thoughts here..."
                backgroundColor="$background"
                borderColor="$borderColor"
                focusStyle={{ borderColor: "$paper10" }}
                minHeight={200}
                textAlignVertical="top"
              />
            </YStack>

            <Form.Trigger asChild>
              <Button
                bg="$paper6"
                color="white"
                size="$4"
                fontWeight="600"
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
