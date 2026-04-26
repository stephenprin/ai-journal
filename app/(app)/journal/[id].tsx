import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { ScrollView } from "react-native";
import {
  Button,
  H2,
  Text,
  Theme,
  YStack,
  XStack,
  Paragraph
} from "tamagui";
import { mockEntries } from "@/constants/mockData";
import { Fonts } from "@/constants/theme";
import { IconSymbol } from "@/components/ui/icon-symbol";

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  // Handle id as string or array
  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = mockEntries.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <Theme name="paper">
        <YStack f={1} backgroundColor="$background" jc="center" ai="center" padding="$4">
          <Text color="$color">Entry not found</Text>
          <Button onPress={() => router.back()} marginTop="$4">Go Back</Button>
        </YStack>
      </Theme>
    );
  }

  return (
    <Theme name="paper">
      <YStack f={1} backgroundColor="$background">
        <XStack
          paddingHorizontal="$4"
          paddingTop="$12"
          paddingBottom="$4"
          ai="center"
          gap="$4"
        >
          <Button
            circular
            icon={<IconSymbol name="chevron.left" size={24} color="$color" />}
            onPress={() => router.back()}
            backgroundColor="transparent"
            pressStyle={{ backgroundColor: "$backgroundHover" }}
          />
          <Text fontSize="$4" color="$colorPress">{entry.date}</Text>
        </XStack>

        <ScrollView showsVerticalScrollIndicator={false}>
          <YStack padding="$4" gap="$4">
            <H2
              color="$color"
              style={{ fontFamily: Fonts.rounded }}
            >
              {entry.title}
            </H2>

            <Paragraph
              fontSize="$6"
              lineHeight={28}
              color="$color"
              style={{ fontFamily: Fonts.serif }}
            >
              {entry.content}
            </Paragraph>
          </YStack>
        </ScrollView>
      </YStack>
    </Theme>
  );
}
