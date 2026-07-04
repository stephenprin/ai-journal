import { MOCK_ENTRIES } from "@/constants/mockData";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Button,
  H3,
  Paragraph,
  ScrollView,
  Theme,
  XStack,
  YStack,
  useTheme,
} from "tamagui";
import { IconSymbol } from "@/components/ui/icon-symbol";

function InnerJournalDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const theme = useTheme();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = MOCK_ENTRIES.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <YStack flex={1} alignItems="center" justifyContent="center" p="$4">
          <Paragraph>Entry not found</Paragraph>
          <Button onPress={() => router.back()}>Go Back</Button>
        </YStack>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <ScrollView flex={1}>
        <YStack p="$4" gap="$4">
          <XStack alignItems="center" gap="$2">
            <Button
              circular
              icon={<IconSymbol name="chevron.left" color={theme.color.get()} />}
              onPress={() => router.back()}
              chromeless
            />
            <H3 flex={1}>{entry.title}</H3>
          </XStack>

          <Paragraph opacity={0.5}>{entry.date}</Paragraph>

          <YStack
            backgroundColor="$background"
            p="$4"
            borderRadius="$4"
            borderWidth={1}
            borderColor="$borderColor"
          >
            <Paragraph fontSize={16} lineHeight={24}>
              {entry.content}
            </Paragraph>
          </YStack>
        </YStack>
      </ScrollView>
    </SafeAreaView>
  );
}

export default function JournalDetailScreen() {
  return (
    <Theme name="paper">
      <InnerJournalDetail />
    </Theme>
  );
}
