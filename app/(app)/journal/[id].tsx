import { mockEntries } from "@/constants/mockData";
import { Fonts } from "@/constants/theme";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Button,
  H1,
  Paragraph,
  ScrollView,
  Theme,
  useTheme,
  XStack,
  YStack,
} from "tamagui";

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const theme = useTheme();
  const router = useRouter();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = mockEntries.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <Theme name="paper">
          <YStack flex={1} ai="center" jc="center" p="$4" bg="$background">
            <Paragraph color="$color">Entry not found</Paragraph>
            <Button onPress={() => router.back()}>Go Back</Button>
          </YStack>
        </Theme>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <Theme name="paper">
        <ScrollView flex={1} bg="$background" p="$4">
          <YStack gap="$4">
            <XStack ai="center" gap="$2">
              <Button
                icon={<IconSymbol name="chevron.left" size={24} color={theme.color.get()} />}
                circular
                chromeless
                onPress={() => router.back()}
              />
              <Paragraph color="$color" opacity={0.5}>
                {entry.date}
              </Paragraph>
            </XStack>

            <H1
              color="$color"
              style={{
                fontFamily: Fonts.rounded,
              }}
            >
              {entry.title}
            </H1>

            <Paragraph
              color="$color"
              style={{
                fontFamily: Fonts.serif,
                fontSize: 18,
                lineHeight: 28,
              }}
            >
              {entry.content}
            </Paragraph>
          </YStack>
        </ScrollView>
      </Theme>
    </SafeAreaView>
  );
}
