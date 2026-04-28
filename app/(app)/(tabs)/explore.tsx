import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Button,
  H1,
  Input,
  Label,
  Paragraph,
  ScrollView,
  TextArea,
  Theme,
  YStack,
} from "tamagui";

export default function NewEntryScreen() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSave = () => {
    // This would normally save the entry to a database or state
    console.log("Saving entry:", { title, content, date: new Date().toISOString() });
    alert("Entry saved! (Mock)");
    setTitle("");
    setContent("");
  };

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fdfaf6" }}>
        <ScrollView flex={1} bg="$background">
          <YStack p="$4" gap="$6">
            <YStack gap="$2">
              <H1 color="$color">New Entry</H1>
              <Paragraph color="$color" opacity={0.7}>
                What&apos;s on your mind today?
              </Paragraph>
            </YStack>

            <YStack gap="$4">
              <YStack gap="$2">
                <Label color="$color" size="$4">
                  Title
                </Label>
                <Input
                  size="$4"
                  value={title}
                  onChangeText={setTitle}
                  placeholder="Enter a title..."
                  backgroundColor="transparent"
                  borderColor="$borderColor"
                  focusStyle={{ borderColor: "$paper10" }}
                />
              </YStack>

              <YStack gap="$2">
                <Label color="$color" size="$4">
                  Content
                </Label>
                <TextArea
                  size="$4"
                  value={content}
                  onChangeText={setContent}
                  placeholder="Start writing..."
                  minHeight={200}
                  backgroundColor="transparent"
                  borderColor="$borderColor"
                  focusStyle={{ borderColor: "$paper10" }}
                />
              </YStack>

              <Button
                size="$4"
                bg="#b97a57"
                color="white"
                onPress={handleSave}
                disabled={!title || !content}
                opacity={!title || !content ? 0.5 : 1}
              >
                Save Entry
              </Button>
            </YStack>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
