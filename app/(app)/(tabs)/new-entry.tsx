import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Button,
  Form,
  H1,
  Input,
  Label,
  TextArea,
  Theme,
  YStack,
  useTheme,
} from "tamagui";

function NewEntryContent() {
  const theme = useTheme();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <YStack flex={1} p="$4" gap="$4">
        <H1 color="$color">New Entry</H1>

        <Form gap="$4" onSubmit={() => console.log("Submitted")}>
          <YStack gap="$2">
            <Label color="$color">Title</Label>
            <Input
              placeholder="Enter title..."
              borderColor="$borderColor"
              focusStyle={{ borderColor: "$paper10" }}
            />
          </YStack>

          <YStack gap="$2">
            <Label color="$color">Content</Label>
            <TextArea
              placeholder="Write your thoughts..."
              borderColor="$borderColor"
              focusStyle={{ borderColor: "$paper10" }}
              minHeight={200}
            />
          </YStack>

          <Form.Trigger asChild>
            <Button bg="#b97a57" color="white" mt="$4">
              Save Entry
            </Button>
          </Form.Trigger>
        </Form>
      </YStack>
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
