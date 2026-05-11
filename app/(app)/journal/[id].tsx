import { MOCK_ENTRIES } from "@/constants/mockData";
import { Fonts } from "@/constants/theme";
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
  YStack,
  XStack,
  Spacer,
} from "tamagui";
import { IconSymbol } from "@/components/ui/icon-symbol";

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const theme = useTheme();
  const router = useRouter();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = MOCK_ENTRIES.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <Theme name="paper">
        <SafeAreaView
          style={{ flex: 1, backgroundColor: theme.background.get() }}
        >
          <YStack flex={1} jc="center" ai="center" p="$4">
            <Paragraph>Entry not found.</Paragraph>
            <Button onPress={() => router.back()}>Go Back</Button>
          </YStack>
        </SafeAreaView>
      </Theme>
    );
  }

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <ScrollView flex={1} bg="$background">
          <YStack p="$4" gap="$4">
            <XStack ai="center" gap="$2">
              <Button
                circular
                icon={<IconSymbol name="chevron.left" size={24} color={theme.color.get()} />}
                onPress={() => router.back()}
                bg="transparent"
                pressStyle={{ bg: "$backgroundHover" }}
              />
              <Paragraph color="$paper6" fontSize="$3">
                Back to History
              </Paragraph>
            </XStack>

            <YStack gap="$2">
              <Paragraph color="$paper6" fontSize="$2" fontWeight="bold">
                {entry.date}
              </Paragraph>
              <H1
                style={{
                  fontFamily: Fonts.rounded,
                  fontSize: 32,
                }}
              >
                {entry.title}
              </H1>
            </YStack>

            <Spacer size="$2" />

            <Paragraph
              fontSize="$5"
              lineHeight={28}
              color="$color"
              style={{ fontFamily: Fonts.serif }}
            >
              {entry.content}
            </Paragraph>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
