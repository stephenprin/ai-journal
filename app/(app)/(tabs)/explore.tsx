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
} from "tamagui";

import { Fonts } from "@/constants/theme";

export default function NewEntryScreen() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = () => {
    // In a real app, we would save the entry here
    console.log("Saving entry:", { title, content });
    router.push("/");
  };

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fdfaf6" }}>
        <ScrollView flex={1} bg="$background">
          <YStack p="$4" gap="$4">
            <H2
              color="$color"
              style={{
                fontFamily: Fonts.rounded,
              }}
            >
              New Journal Entry
            </H2>

            <Form gap="$4" onSubmit={handleSubmit}>
              <YStack gap="$2">
                <Label color="$color">Title</Label>
                <Input
                  value={title}
                  onChangeText={setTitle}
                  placeholder="Enter title..."
                  borderColor="$borderColor"
                  focusStyle={{ borderColor: "$paper10" }}
                />
              </YStack>

              <YStack gap="$2">
                <Label color="$color">Content</Label>
                <TextArea
                  value={content}
                  onChangeText={setContent}
                  placeholder="Write your thoughts here..."
                  minHeight={200}
                  borderColor="$borderColor"
                  focusStyle={{ borderColor: "$paper10" }}
                />
              </YStack>

              <Button
                bg="$paper6"
                color="white"
                onPress={handleSubmit}
                disabled={!title || !content}
              >
                Save Entry
              </Button>
            </Form>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
