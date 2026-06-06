import { IconSymbol } from "@/components/ui/icon-symbol";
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
  XStack,
  YStack,
  useTheme,
} from "tamagui";

function JournalDetailContent() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const theme = useTheme();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = mockEntries.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <SafeAreaView
        style={{ flex: 1, backgroundColor: theme.background.get() }}
        edges={["top"]}
      >
        <YStack flex={1} alignItems="center" justifyContent="center" padding="$4">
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
            icon={<IconSymbol name="chevron.left" size={24} color={theme.color.get()} />}
            onPress={() => router.back()}
            bg="transparent"
          />
          <H2 color="$color" flex={1}>
            {entry.title}
          </H2>
        </XStack>

        <Text color="$color" opacity={0.6}>
          {entry.date}
        </Text>

        <ScrollView>
          <Paragraph color="$color" size="$5" lineHeight="$7">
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
