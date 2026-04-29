import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button, H2, Paragraph, ScrollView, Theme, YStack } from "tamagui";

import { mockEntries } from "@/constants/mockData";
import { Fonts } from "@/constants/theme";

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = mockEntries.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <Theme name="paper">
        <SafeAreaView style={{ flex: 1, backgroundColor: "#fdfaf6" }}>
          <YStack p="$4" gap="$4" alignItems="center" justifyContent="center">
            <Paragraph color="$color">Entry not found</Paragraph>
            <Button onPress={() => router.back()}>Go Back</Button>
          </YStack>
        </SafeAreaView>
      </Theme>
    );
  }

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fdfaf6" }}>
        <ScrollView flex={1} bg="$background">
          <YStack p="$4" gap="$4">
            <Button
              alignSelf="flex-start"
              variant="outlined"
              onPress={() => router.back()}
              borderColor="$paper6"
              color="$paper6"
            >
              Back
            </Button>

            <YStack gap="$2">
              <H2
                color="$paper10"
                style={{
                  fontFamily: Fonts.serif,
                }}
              >
                {entry.title}
              </H2>
              <Paragraph color="$color" opacity={0.6}>
                {entry.date}
              </Paragraph>
            </YStack>

            <Paragraph
              color="$color"
              size="$4"
              lineHeight={24}
              style={{
                fontFamily: Fonts.sans,
              }}
            >
              {entry.content}
            </Paragraph>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
