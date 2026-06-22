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
  const [status, setStatus] = useState<"idle" | "submitting">("idle");

  const handleSubmit = () => {
    setStatus("submitting");
    // In a real app, we would save the entry here
    setTimeout(() => {
      setStatus("idle");
      router.push("/");
    }, 1000);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <ScrollView padding="$4">
        <YStack gap="$4">
          <H2 color="$color" fontFamily="$serif">
            New Entry
          </H2>

          <Form onSubmit={handleSubmit} gap="$4">
            <YStack gap="$2">
              <Label color="$color" fontWeight="bold">
                Title
              </Label>
              <Input
                value={title}
                onChangeText={setTitle}
                placeholder="Entry Title"
                backgroundColor="$background"
                borderColor="$borderColor"
                focusStyle={{ borderColor: "$paper10" }}
              />
            </YStack>

            <YStack gap="$2">
              <Label color="$color" fontWeight="bold">
                Thoughts
              </Label>
              <TextArea
                value={content}
                onChangeText={setContent}
                placeholder="What's on your mind?"
                minHeight={200}
                backgroundColor="$background"
                borderColor="$borderColor"
                focusStyle={{ borderColor: "$paper10" }}
              />
            </YStack>

            <Form.Trigger asChild>
              <Button
                bg="#b97a57"
                color="white"
                size="$4"
                disabled={status === "submitting" || !title || !content}
                opacity={status === "submitting" || !title || !content ? 0.5 : 1}
              >
                {status === "submitting" ? "Saving..." : "Save Entry"}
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
