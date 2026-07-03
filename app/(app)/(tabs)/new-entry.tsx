import { useModal } from "@/constants/ModalContext";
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
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const theme = useTheme();
  const { showModal } = useModal();

  const handleSubmit = async () => {
    if (!title || !content) {
      showModal({
        type: "alert",
        title: "Missing Information",
        description: "Please provide both a title and content for your entry.",
      });
      return;
    }

    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      showModal({
        type: "dialog",
        title: "Success",
        description: "Your journal entry has been saved.",
        onConfirm: () => {
          setTitle("");
          setContent("");
          router.push("/");
        },
      });
    }, 1000);
  };

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <ScrollView flex={1}>
          <YStack p="$4" gap="$4">
            <H2 color="$color">New Entry</H2>

            <Form onSubmit={handleSubmit} gap="$4">
              <YStack gap="$2">
                <Label color="$color" fontSize="$5">
                  Title
                </Label>
                <Input
                  placeholder="Entry title..."
                  value={title}
                  onChangeText={setTitle}
                  borderColor="$borderColor"
                  focusStyle={{ borderColor: "$borderColorHover" }}
                />
              </YStack>

              <YStack gap="$2">
                <Label color="$color" fontSize="$5">
                  Content
                </Label>
                <TextArea
                  placeholder="Write your thoughts here..."
                  value={content}
                  onChangeText={setContent}
                  minHeight={200}
                  borderColor="$borderColor"
                  focusStyle={{ borderColor: "$borderColorHover" }}
                />
              </YStack>

              <Form.Trigger asChild>
                <Button
                  bg="#b97a57"
                  color="white"
                  size="$5"
                  disabled={isLoading}
                  opacity={isLoading ? 0.7 : 1}
                >
                  {isLoading ? "Saving..." : "Save Entry"}
                </Button>
              </Form.Trigger>
            </Form>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
