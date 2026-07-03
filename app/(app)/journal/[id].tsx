import { MOCK_JOURNAL_ENTRIES } from "@/constants/mockData";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button, H2, Paragraph, ScrollView, Text, Theme, XStack, YStack, useTheme } from "tamagui";
import { IconSymbol } from "@/components/ui/icon-symbol";

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const theme = useTheme();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = MOCK_JOURNAL_ENTRIES.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <Theme name="paper">
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
          <YStack flex={1} alignItems="center" justifyContent="center" p="$4" gap="$4">
            <Text fontSize="$6">Entry not found</Text>
            <Button onPress={() => router.back()}>Go Back</Button>
          </YStack>
        </SafeAreaView>
      </Theme>
    );
  }

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <ScrollView flex={1}>
          <YStack p="$4" gap="$4">
            <XStack alignItems="center" gap="$2">
              <Button
                circular
                icon={<IconSymbol name="chevron.left" color={theme.color.get()} size={24} />}
                onPress={() => router.back()}
                variant="outlined"
                borderColor="$borderColor"
              />
              <H2 color="$color" flex={1}>{entry.title}</H2>
            </XStack>

            <XStack justifyContent="space-between" borderBottomWidth={1} borderBottomColor="$borderColor" pb="$2">
              <Text color="$color" opacity={0.6}>
                {new Date(entry.date).toLocaleDateString()} at {new Date(entry.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </Text>
            </XStack>

            <Paragraph fontSize="$5" lineHeight={28} color="$color">
              {entry.content}
            </Paragraph>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
