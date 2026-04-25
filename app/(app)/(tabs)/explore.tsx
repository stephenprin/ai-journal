import { Fonts } from "@/constants/theme";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Button,
  H2,
  Input,
  Label,
  ScrollView,
  TextArea,
  Theme,
  XStack,
  YStack,
} from "tamagui";

export default function NewEntryScreen() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [mood, setMood] = useState("");

  const handleSave = () => {
    // Logic to save entry would go here
    console.log("Saving entry:", { title, content, mood });
    alert("Entry saved! (Mock)");
    setTitle("");
    setContent("");
    setMood("");
  };

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fdfaf6" }}>
        <ScrollView p="$4" bg="$background">
          <YStack gap="$4" pb="$8">
            <H2
              color="$color"
              style={{ fontFamily: Fonts?.rounded, marginBottom: 10 }}
            >
              New Journal Entry
            </H2>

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
                backgroundColor="white"
              />
            </YStack>

            <YStack gap="$2">
              <Label color="$color" fontWeight="bold">
                How are you feeling?
              </Label>
              <Input
                placeholder="Mood (e.g. Happy, Calm, Inspired)"
                value={mood}
                onChangeText={setMood}
                borderColor="$borderColor"
                focusStyle={{ borderColor: "$paper10" }}
                backgroundColor="white"
              />
            </YStack>

            <YStack gap="$2">
              <Label color="$color" fontWeight="bold">
                Entry
              </Label>
              <TextArea
                placeholder="Start writing..."
                value={content}
                onChangeText={setContent}
                borderColor="$borderColor"
                focusStyle={{ borderColor: "$paper10" }}
                backgroundColor="white"
                minHeight={200}
                textAlignVertical="top"
              />
            </YStack>

            <XStack mt="$4">
              <Button
                flex={1}
                size="$5"
                bg="#b97a57"
                color="white"
                onPress={handleSave}
                disabled={!title || !content}
                opacity={!title || !content ? 0.5 : 1}
              >
                Save Entry
              </Button>
            </XStack>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
