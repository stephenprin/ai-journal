import { mockJournalEntries } from "@/constants/mockData";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Button,
  H2,
  Paragraph,
  Theme,
  YStack,
  XStack,
  useTheme,
  ScrollView,
  Text,
  Spacer,
} from "tamagui";
import { IconSymbol } from "@/components/ui/icon-symbol";

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = mockJournalEntries.find((e) => e.id === entryId);

  return (
    <Theme name="paper">
      <JournalDetailContent entry={entry} />
    </Theme>
  );
}

function JournalDetailContent({ entry }: { entry: any }) {
  const router = useRouter();
  const theme = useTheme();

  if (!entry) {
    return (
      <SafeAreaView
        style={{ flex: 1, backgroundColor: theme.background.get() }}
        edges={["top"]}
      >
        <YStack p="$4" alignItems="center" justifyContent="center" flex={1}>
          <Text>Entry not found</Text>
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
      <ScrollView flex={1}>
        <YStack p="$4" gap="$4">
          <XStack alignItems="center" gap="$2">
            <Button
              circular
              icon={<IconSymbol name="chevron.left" size={24} color={theme.color.get()} />}
              onPress={() => router.back()}
              backgroundColor="transparent"
            />
            <H2
              color="$color"
              style={{ fontFamily: "serif" }}
              numberOfLines={1}
              flex={1}
            >
              {entry.title}
            </H2>
          </XStack>

          <Text color="$color" opacity={0.6}>
            {new Date(entry.date).toLocaleDateString(undefined, {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </Text>

          <Spacer size="$2" />

          <Paragraph
            color="$color"
            size="$5"
            lineHeight={28}
            style={{ fontFamily: "serif" }}
          >
            {entry.content}
          </Paragraph>
        </YStack>
      </ScrollView>
    </SafeAreaView>
  );
}
