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
} from "tamagui";

export default function NewEntryScreen() {
  const theme = useTheme();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSave = () => {
    // Logic to save the entry would go here
    console.log("Saving entry:", { title, content });
    setTitle("");
    setContent("");
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <Theme name="paper">
        <ScrollView flex={1} bg="$background" p="$4">
          <YStack gap="$4">
            <H1
              color="$color"
              style={{
                fontFamily: Fonts.rounded,
              }}
            >
              New Entry
            </H1>

            <YStack gap="$2">
              <Label color="$color">Title</Label>
              <Input
                value={title}
                onChangeText={setTitle}
                placeholder="Entry title..."
                borderColor="$borderColor"
                focusStyle={{ borderColor: "$paper10" }}
              />
            </YStack>

            <YStack gap="$2">
              <Label color="$color">Content</Label>
              <TextArea
                value={content}
                onChangeText={setContent}
                placeholder="Write your thoughts..."
                borderColor="$borderColor"
                focusStyle={{ borderColor: "$paper10" }}
                minHeight={200}
              />
            </YStack>

            <Button
              bg="$paper6"
              color="white"
              onPress={handleSave}
              disabled={!title || !content}
              opacity={!title || !content ? 0.5 : 1}
            >
              Save Entry
            </Button>
          </YStack>
        </ScrollView>
      </Theme>
    </SafeAreaView>
  );
}
