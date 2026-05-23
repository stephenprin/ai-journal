import { mockEntries } from "@/constants/mockData";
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
import { IconSymbol } from "@/components/ui/icon-symbol";

function JournalDetailContent() {
  const { id } = useLocalSearchParams();
  const theme = useTheme();
  const router = useRouter();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = mockEntries.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <SafeAreaView
        style={{ flex: 1, backgroundColor: theme.background.get() }}
        edges={["top"]}
      >
        <YStack flex={1} padding="$4" alignItems="center" justifyContent="center">
          <Text color="$color">Entry not found</Text>
          <Button onPress={() => router.back()}>Go Back</Button>
        </YStack>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: theme.background.get() }}
      edges={["top"]}
    >
      <YStack padding="$4" gap="$4">
        <XStack alignItems="center" gap="$2">
          <Button
            circular
            icon={<IconSymbol name="chevron.left" color={theme.color.get()} />}
            onPress={() => router.back()}
            variant="ghost"
          />
          <H2 color="$color" flex={1}>
            {entry.title}
          </H2>
        </XStack>

        <Text fontSize="$3" color="$color" opacity={0.5} paddingLeft="$10">
          {new Date(entry.date).toLocaleDateString()} at{" "}
          {new Date(entry.date).toLocaleTimeString()}
        </Text>

        <ScrollView paddingHorizontal="$4" marginTop="$4">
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
