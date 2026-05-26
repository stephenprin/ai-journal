import { IconSymbol } from "@/components/ui/icon-symbol";
import { mockEntries } from "@/constants/mockData";
import { Fonts } from "@/constants/theme";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Button,
  H2,
  Paragraph,
  ScrollView,
  Text,
  Theme,
  XStack,
  YStack,
  useTheme,
} from "tamagui";

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const theme = useTheme();

  // Handle id being potentially an array from useLocalSearchParams
  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = mockEntries.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <Theme name="paper">
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
          <YStack flex={1} jc="center" ai="center" p="$4" gap="$4">
            <H2 color="$color">Entry not found</H2>
            <Button onPress={() => router.back()} bg="#b97a57" color="white">
              Go Back
            </Button>
          </YStack>
        </SafeAreaView>
      </Theme>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <ScrollView flex={1} contentContainerStyle={{ padding: 16 }}>
          <YStack gap="$6">
            <XStack ai="center" gap="$2">
              <Button
                circular
                icon={<IconSymbol name="chevron.left" color={theme.color.get()} />}
                onPress={() => router.back()}
                chromeless
              />
              <Text color="$color" fontSize={16} fontWeight="600">
                Back to History
              </Text>
            </XStack>

            <YStack gap="$2">
              <H2
                color="$color"
                style={{
                  fontFamily: Fonts.rounded,
                }}
              >
                {entry.title}
              </H2>
              <Text color="$color" opacity={0.6} fontSize={14}>
                {formatDate(entry.date)}
              </Text>
            </YStack>

            <Paragraph
              color="$color"
              fontSize={18}
              lineHeight={28}
              style={{
                fontFamily: Fonts.serif,
                textAlign: "justify",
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
