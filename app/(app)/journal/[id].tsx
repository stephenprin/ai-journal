import { IconSymbol } from "@/components/ui/icon-symbol";
import { mockJournalEntries } from "@/constants/mockData";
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
  useTheme,
  XStack,
  YStack,
} from "tamagui";

function JournalDetailContent() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const theme = useTheme();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = mockJournalEntries.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <SafeAreaView
        style={{
          flex: 1,
          backgroundColor: theme.background.get(),
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text color="$color">Entry not found</Text>
        <Button onPress={() => router.back()}>Go Back</Button>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <YStack flex={1} p="$4" gap="$4">
        <XStack alignItems="center" gap="$2">
          <Button
            circular
            icon={<IconSymbol name="chevron.left" color={theme.color.get()} />}
            onPress={() => router.back()}
            variant="ghost"
          />
          <H2 color="$color" f={1}>
            {entry.title}
          </H2>
        </XStack>

        <XStack justifyContent="space-between" px="$2">
          <Text color="$color" opacity={0.6}>
            {entry.date}
          </Text>
        </XStack>

        <ScrollView flex={1} mt="$2" px="$2">
          <Paragraph color="$color" fontSize="$5" lineHeight="$7">
            {entry.content}
          </Paragraph>
        </ScrollView>
      </YStack>
    </SafeAreaView>
  );
}

export default function JournalDetailScreen() {
  return (
    <Theme name="paper">
      <JournalDetailContent />
    </Theme>
  );
}
