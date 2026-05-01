import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Button,
  H2,
  Input,
  ScrollView,
  TextArea,
  Theme,
  YStack,
  Label,
} from "tamagui";

export default function NewEntryScreen() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSave = () => {
    // This would typically save to a database or state management
    alert("Entry saved (locally for now)");
    setTitle("");
    setContent("");
  };

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fdfaf6" }}>
        <ScrollView p="$4">
          <YStack gap="$4">
            <H2 color="$color">New Journal Entry</H2>

            <YStack gap="$2">
              <Label color="$color">Title</Label>
              <Input
                value={title}
                onChangeText={setTitle}
                placeholder="How was your day?"
                backgroundColor="white"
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
                backgroundColor="white"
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
      </SafeAreaView>
    </Theme>
  );
}
