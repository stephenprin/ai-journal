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
      >
        <YStack flex={1} justifyContent="center" alignItems="center" p="$4">
          <Paragraph color="$color">Entry not found.</Paragraph>
          <Button mt="$4" onPress={() => router.back()}>
            Go Back
          </Button>
        </YStack>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <YStack flex={1}>
        <XStack p="$4" alignItems="center" gap="$2">
          <Button
            circular
            icon={<IconSymbol name="chevron.left" size={24} color={theme.color.get()} />}
            onPress={() => router.back()}
            backgroundColor="transparent"
          />
          <H2 color="$color" fontFamily="$rounded" flex={1}>
            Detail
          </H2>
        </XStack>

        <ScrollView flex={1} p="$4">
          <YStack gap="$2" mb="$6">
            <H2 color="$color" fontFamily="$serif">
              {entry.title}
            </H2>
            <Paragraph color="$color" opacity={0.6}>
              {new Date(entry.date).toLocaleDateString(undefined, {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </Paragraph>
          </YStack>

          <Paragraph color="$color" fontSize="$5" lineHeight={24}>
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
