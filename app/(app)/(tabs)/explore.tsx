import { Fonts } from "@/constants/theme";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Button,
  H2,
  Input,
  Label,
  Paragraph,
  ScrollView,
  TextArea,
  Theme,
  YStack,
} from "tamagui";

export default function NewEntryScreen() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSave = () => {
    setIsSubmitting(true);
    // Simulate saving
    setTimeout(() => {
      setIsSubmitting(false);
      router.push("/(app)/(tabs)");
    }, 1000);
  };

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fdfaf6" }}>
        <ScrollView flex={1} bg="$background">
          <YStack p="$4" gap="$4">
            <YStack gap="$1" mb="$2">
              <H2
                color="$color"
                style={{ fontFamily: Fonts.rounded, fontWeight: "bold" }}
              >
                New Journal Entry
              </H2>
              <Paragraph color="$color" opacity={0.6}>
                Capture your thoughts and feelings
              </Paragraph>
            </YStack>

            <YStack gap="$4">
              <YStack gap="$2">
                <Label
                  color="$color"
                  fontWeight="bold"
                  style={{ fontFamily: Fonts.sans }}
                >
                  Title
                </Label>
                <Input
                  placeholder="Give your entry a title..."
                  value={title}
                  onChangeText={setTitle}
                  backgroundColor="$backgroundHover"
                  borderColor="$borderColor"
                  focusStyle={{ borderColor: "$paper10" }}
                  style={{ fontFamily: Fonts.serif }}
                />
              </YStack>

              <YStack gap="$2">
                <Label
                  color="$color"
                  fontWeight="bold"
                  style={{ fontFamily: Fonts.sans }}
                >
                  Content
                </Label>
                <TextArea
                  placeholder="Start writing here..."
                  value={content}
                  onChangeText={setContent}
                  minHeight={300}
                  backgroundColor="$backgroundHover"
                  borderColor="$borderColor"
                  focusStyle={{ borderColor: "$paper10" }}
                  style={{ fontFamily: Fonts.serif, fontSize: 16 }}
                />
              </YStack>

              <Button
                mt="$4"
                size="$5"
                backgroundColor="$paper6"
                color="white"
                onPress={handleSave}
                disabled={isSubmitting || !title || !content}
                opacity={isSubmitting || !title || !content ? 0.6 : 1}
                pressStyle={{ backgroundColor: "$paper7" }}
                style={{ fontFamily: Fonts.rounded, fontWeight: "bold" }}
              >
                {isSubmitting ? "Saving..." : "Save Entry"}
              </Button>
            </YStack>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
