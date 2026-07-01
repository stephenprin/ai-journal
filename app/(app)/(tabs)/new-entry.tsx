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
  Spacer,
} from "tamagui";

export default function NewEntryScreen() {
  const router = useRouter();
  const theme = useTheme();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = () => {
    // In a real app, we would save the entry here
    console.log("Saving entry:", { title, content });
    router.replace("/(app)/(tabs)");
  };

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <ScrollView>
          <YStack flex={1} padding="$4" gap="$4">
            <H2 color="$color">New Journal Entry</H2>

            <Form
              gap="$4"
              onSubmit={handleSubmit}
              borderWidth={0}
              backgroundColor="transparent"
            >
              <YStack gap="$2">
                <Label color="$color" fontSize="$5" fontWeight="bold">
                  Title
                </Label>
                <Input
                  size="$4"
                  value={title}
                  onChangeText={setTitle}
                  placeholder="Enter title..."
                  backgroundColor="$background"
                  borderColor="$borderColor"
                  focusStyle={{ borderColor: "$borderColorHover" }}
                />
              </YStack>

              <YStack gap="$2">
                <Label color="$color" fontSize="$5" fontWeight="bold">
                  How was your day?
                </Label>
                <TextArea
                  size="$4"
                  value={content}
                  onChangeText={setContent}
                  placeholder="Write your thoughts here..."
                  backgroundColor="$background"
                  borderColor="$borderColor"
                  focusStyle={{ borderColor: "$borderColorHover" }}
                  minHeight={200}
                />
              </YStack>

              <Spacer size="$4" />

              <Form.Trigger asChild>
                <Button
                  size="$5"
                  backgroundColor="#b97a57"
                  color="white"
                  pressStyle={{ opacity: 0.8 }}
                >
                  Save Entry
                </Button>
              </Form.Trigger>
            </Form>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
