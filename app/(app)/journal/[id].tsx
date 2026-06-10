import { MOCK_ENTRIES } from "@/constants/mockData";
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
import { IconSymbol } from "@/components/ui/icon-symbol";

const JournalDetailContent = () => {
  const { id } = useLocalSearchParams();
  const theme = useTheme();
  const router = useRouter();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = MOCK_ENTRIES.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <YStack flex={1} jc="center" ai="center" p="$4">
          <Text color="$color">Entry not found</Text>
          <Button mt="$4" onPress={() => router.back()}>
            Go Back
          </Button>
        </YStack>
      </SafeAreaView>
    );
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <ScrollView flex={1}>
        <YStack p="$4" gap="$4">
          <XStack ai="center" gap="$2">
            <Button
              circular
              icon={<IconSymbol name="chevron.left" color={theme.color.get()} />}
              onPress={() => router.back()}
              bg="transparent"
            />
            <Text color="$color" opacity={0.6}>
              Back to History
            </Text>
          </XStack>

          <YStack gap="$2">
            <H2 color="$color">{entry.title}</H2>
            <Text color="$color" opacity={0.6}>
              {formatDate(entry.date)}
            </Text>
          </YStack>

          <Paragraph color="$color" size="$5" lineHeight={30}>
            {entry.content}
          </Paragraph>
        </YStack>
      </ScrollView>
    </SafeAreaView>
  );
};

export default function JournalDetailScreen() {
  return (
    <Theme name="paper">
      <JournalDetailContent />
    </Theme>
  );
}
