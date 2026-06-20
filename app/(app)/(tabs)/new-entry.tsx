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
    // In a real app, we would save the entry here
    console.log("Submitting:", { title, content });
    router.push("/(app)/(tabs)");
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <ScrollView flex={1}>
        <YStack p="$4" gap="$4">
          <H2 color="$color">New Journal Entry</H2>

          <Form onSubmit={handleSubmit} gap="$4">
            <YStack gap="$2">
              <Label color="$color" fontSize="$4" fontWeight="bold">
                Title
              </Label>
              <Input
                value={title}
                onChangeText={setTitle}
                placeholder="Entry title..."
                backgroundColor="$background"
                borderColor="$borderColor"
                focusStyle={{ borderColor: "$paper10" }}
              />
            </YStack>

            <YStack gap="$2">
              <Label color="$color" fontSize="$4" fontWeight="bold">
                Content
              </Label>
              <TextArea
                value={content}
                onChangeText={setContent}
                placeholder="Write your thoughts here..."
                minHeight={200}
                backgroundColor="$background"
                borderColor="$borderColor"
                focusStyle={{ borderColor: "$paper10" }}
              />
            </YStack>

            <Form.Trigger asChild>
              <Button
                size="$5"
                backgroundColor="#b97a57"
                color="white"
                fontWeight="bold"
                pressStyle={{ opacity: 0.8 }}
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
