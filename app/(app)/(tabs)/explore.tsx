import { Fonts } from "@/constants/theme";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Button,
  H1,
  Input,
  Label,
  ScrollView,
  TextArea,
  Theme,
  useTheme,
  YStack,
  Spacer,
} from "tamagui";
import { useModal } from "@/constants/ModalContext";
import { useRouter } from "expo-router";

export default function NewEntryScreen() {
  const theme = useTheme();
  const { showModal } = useModal();
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSave = () => {
    if (!title || !content) {
      showModal({
        type: "alert",
        title: "Missing Information",
        description: "Please provide both a title and content for your entry.",
      });
      return;
    }

    // In a real app, we would save the entry here.
    // For now, we'll just show a success message and go back.
    showModal({
      type: "alert",
      title: "Saved",
      description: "Your journal entry has been saved successfully!",
    });

    setTitle("");
    setContent("");
    router.push("/(app)/(tabs)");
  };

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <ScrollView flex={1} bg="$background">
          <YStack p="$4" gap="$4">
            <H1
              style={{
                fontFamily: Fonts.rounded,
                fontSize: 32,
              }}
            >
              New Entry
            </H1>

            <YStack gap="$2">
              <Label style={{ fontFamily: Fonts.rounded }}>Title</Label>
              <Input
                value={title}
                onChangeText={setTitle}
                placeholder="What's on your mind?"
                borderColor="$borderColor"
                focusStyle={{ borderColor: "$paper10" }}
                backgroundColor="$background"
              />
            </YStack>

            <YStack gap="$2" flex={1}>
              <Label style={{ fontFamily: Fonts.rounded }}>Thoughts</Label>
              <TextArea
                value={content}
                onChangeText={setContent}
                placeholder="Write your thoughts here..."
                borderColor="$borderColor"
                focusStyle={{ borderColor: "$paper10" }}
                backgroundColor="$background"
                minHeight={200}
                style={{ textAlignVertical: "top" }}
              />
            </YStack>

            <Spacer size="$4" />

            <Button
              bg="#b97a57"
              color="white"
              onPress={handleSave}
              style={{ fontFamily: Fonts.rounded }}
            >
              Save Entry
            </Button>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
