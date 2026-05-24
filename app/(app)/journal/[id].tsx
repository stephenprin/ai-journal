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
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <YStack p="$4" alignItems="center" justifyContent="center" flex={1}>
          <Text color="$color">Entry not found</Text>
          <Button onPress={() => router.back()}>Go Back</Button>
        </YStack>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <ScrollView flex={1} bg="$background">
        <YStack p="$4" gap="$4">
          <XStack alignItems="center" gap="$2">
            <Button
              icon={<IconSymbol name="chevron.left" color={theme.color.get()} />}
              circular
              onPress={() => router.back()}
              bg="transparent"
            />
            <H2 color="$color" flex={1}>
              {entry.title}
            </H2>
          </XStack>

          <XStack justifyContent="space-between" borderBottomWidth={1} borderColor="$borderColor" pb="$2">
            <Text color="$color" opacity={0.6}>
              {entry.date}
            </Text>
          </XStack>

          <Paragraph color="$color" fontSize="$5" lineHeight={24}>
            {entry.content}
          </Paragraph>
        </YStack>
      </ScrollView>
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
