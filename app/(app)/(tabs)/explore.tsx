import React, { useState } from "react";
import {
  Button,
  H2,
  Input,
  TextArea,
  Theme,
  YStack,
  Text,
  KeyboardAvoidingView
} from "tamagui";
import { Platform, ScrollView } from "react-native";
import { Fonts } from "@/constants/theme";
import { useRouter } from "expo-router";

export default function NewEntryScreen() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const router = useRouter();

  const handleSave = () => {
    // In a real app, we would save the entry here.
    // For now, we'll just go back to history.
    console.log("Saving entry:", { title, content });
    router.push("/");
  };

  return (
    <Theme name="paper">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <YStack f={1} backgroundColor="$background" padding="$4">
          <ScrollView showsVerticalScrollIndicator={false}>
            <YStack gap="$4" marginTop="$8">
              <H2
                color="$color"
                style={{ fontFamily: Fonts.rounded }}
              >
                New Journal Entry
              </H2>

              <YStack gap="$2">
                <Text color="$color" fontWeight="bold">Title</Text>
                <Input
                  placeholder="Give your entry a title..."
                  value={title}
                  onChangeText={setTitle}
                  backgroundColor="$backgroundHover"
                  borderColor="$borderColor"
                  focusStyle={{ borderColor: "$borderColorFocus" }}
                />
              </YStack>

              <YStack gap="$2">
                <Text color="$color" fontWeight="bold">Content</Text>
                <TextArea
                  placeholder="How was your day?"
                  value={content}
                  onChangeText={setContent}
                  minHeight={300}
                  backgroundColor="$backgroundHover"
                  borderColor="$borderColor"
                  focusStyle={{ borderColor: "$borderColorFocus" }}
                  style={{ fontFamily: Fonts.serif, fontSize: 16 }}
                />
              </YStack>

              <Button
                onPress={handleSave}
                backgroundColor="$borderColor"
                color="white"
                pressStyle={{ opacity: 0.8 }}
                marginTop="$4"
              >
                Save Entry
              </Button>
            </YStack>
          </ScrollView>
        </YStack>
      </KeyboardAvoidingView>
    </Theme>
  );
}
