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

export default function NewEntryScreen() {
  return (
    <Theme name="paper">
      <InnerNewEntryScreen />
    </Theme>
  );
}

function InnerNewEntryScreen() {
  const router = useRouter();
  const theme = useTheme();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = () => {
    // In a real app, we would save the entry here.
    // For now, we just redirect back to the history.
    console.log("Saving entry:", { title, content });
    router.replace("/(app)/(tabs)");
  };

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: theme.background.get() }}
      edges={["top"]}
    >
      <ScrollView flex={1}>
        <YStack p="$4" gap="$4">
          <H2 color="$color">New Entry</H2>

          <Form gap="$4" onSubmit={handleSubmit}>
            <YStack gap="$2">
              <Label color="$color" fontWeight="bold">
                Title
              </Label>
              <Input
                placeholder="What's on your mind?"
                value={title}
                onChangeText={setTitle}
                borderColor="$borderColor"
                focusStyle={{ borderColor: "$paper10" }}
              />
            </YStack>

            <YStack gap="$2">
              <Label color="$color" fontWeight="bold">
                Content
              </Label>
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
