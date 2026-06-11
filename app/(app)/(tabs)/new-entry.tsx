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
  YStack,
  useTheme,
  ScrollView,
} from "tamagui";

export default function NewEntryScreen() {
  return (
    <Theme name="paper">
      <NewEntryContent />
    </Theme>
  );
}

function NewEntryContent() {
  const router = useRouter();
  const theme = useTheme();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = () => {
    // In a real app, we would save the entry here
    console.log("Saving entry:", { title, content });
    router.push("/(tabs)");
  };

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: theme.background.get() }}
      edges={["top"]}
    >
      <ScrollView flex={1}>
        <YStack p="$4" gap="$4">
          <H2 color="$color" style={{ fontFamily: "serif" }}>
            New Journal Entry
          </H2>

          <Form onSubmit={handleSubmit} gap="$4">
            <YStack gap="$2">
              <Label color="$color" size="$4">
                Title
              </Label>
              <Input
                value={title}
                onChangeText={setTitle}
                placeholder="Enter a title..."
                borderColor="$borderColor"
                backgroundColor="$background"
                focusStyle={{ borderColor: "$borderColorHover" }}
              />
            </YStack>

            <YStack gap="$2">
              <Label color="$color" size="$4">
                Content
              </Label>
              <TextArea
                value={content}
                onChangeText={setContent}
                placeholder="Write your thoughts here..."
                minHeight={200}
                borderColor="$borderColor"
                backgroundColor="$background"
                focusStyle={{ borderColor: "$borderColorHover" }}
              />
            </YStack>

            <Form.Trigger asChild>
              <Button
                backgroundColor="$paper6"
                color="white"
                size="$4"
                fontWeight="bold"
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
