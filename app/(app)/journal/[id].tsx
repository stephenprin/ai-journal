import { IconSymbol } from "@/components/ui/icon-symbol";
import { mockEntries } from "@/constants/mockData";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button, H1, Paragraph, ScrollView, Theme, XStack, YStack } from "tamagui";

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  // Handle both string and array types for id
  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = mockEntries.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <Theme name="paper">
        <SafeAreaView style={{ flex: 1, backgroundColor: "#fdfaf6" }}>
          <YStack flex={1} alignItems="center" justifyContent="center" p="$4">
            <Paragraph color="$color">Entry not found</Paragraph>
            <Button onPress={() => router.back()} mt="$4">
              Go Back
            </Button>
          </YStack>
        </SafeAreaView>
      </Theme>
    );
  }

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fdfaf6" }}>
        <ScrollView flex={1} bg="$background">
          <YStack p="$4" gap="$6">
            <XStack alignItems="center" gap="$2">
              <Button
                circular
                icon={<IconSymbol name="chevron.left" color="#3b3b3b" />}
                onPress={() => router.back()}
                backgroundColor="transparent"
              />
              <Paragraph color="$color" opacity={0.6}>
                Back to History
              </Paragraph>
            </XStack>

            <YStack gap="$2">
              <H1 color="$color" size="$9">
                {entry.title}
              </H1>
              <Paragraph color="$color" opacity={0.6} size="$4">
                {entry.date}
              </Paragraph>
            </YStack>

            <Paragraph color="$color" size="$5" lineHeight={28} opacity={0.9}>
              {entry.content}
            </Paragraph>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
