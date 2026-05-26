import { Fonts } from "@/constants/theme";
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
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting">("idle");
  const router = useRouter();

  const handleSubmit = async () => {
    if (!title || !content) return;
    setStatus("submitting");

    // In a real app, we would save to a database here
    console.log("Saving entry:", { title, content });

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setStatus("idle");
    router.replace("/");
  };

  const theme = useTheme();

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <ScrollView flex={1} contentContainerStyle={{ padding: 16 }}>
          <YStack gap="$4">
            <H2
              color="$color"
              style={{
                fontFamily: Fonts.rounded,
                marginBottom: 10,
              }}
            >
              New Journal Entry
            </H2>

            <Form onSubmit={handleSubmit} gap="$4">
              <YStack gap="$2">
                <Label color="$color" fontSize={16} fontWeight="600">
                  Title
                </Label>
                <Input
                  placeholder="Enter a title for your entry..."
                  value={title}
                  onChangeText={setTitle}
                  borderColor="$borderColor"
                  focusStyle={{ borderColor: "$paper10" }}
                  backgroundColor="$background"
                />
              </YStack>

              <YStack gap="$2">
                <Label color="$color" fontSize={16} fontWeight="600">
                  Content
                </Label>
                <TextArea
                  placeholder="Write your thoughts here..."
                  value={content}
                  onChangeText={setContent}
                  minHeight={200}
                  borderColor="$borderColor"
                  focusStyle={{ borderColor: "$paper10" }}
                  backgroundColor="$background"
                  style={{ fontFamily: Fonts.serif, fontSize: 16 }}
                />
              </YStack>

              <Form.Trigger asChild>
                <Button
                  size="$4"
                  bg="#b97a57"
                  color="white"
                  borderColor="#b97a57"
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
    </Theme>
  );
}
