import { IconSymbol } from "@/components/ui/icon-symbol";
import { MOCK_JOURNAL_ENTRIES } from "@/constants/mockData";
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
  Text,
} from "tamagui";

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
          <YStack flex={1} alignItems="center" justifyContent="center" p="$4">
            <Text color="$color">Entry not found</Text>
            <Button mt="$4" onPress={() => router.back()}>
              Go Back
            </Button>
          </YStack>
        </SafeAreaView>
      </Theme>
    );
  }

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <ScrollView>
          <YStack padding="$4" gap="$4">
            <XStack alignItems="center" gap="$2">
              <Button
                circular
                size="$3"
                icon={<IconSymbol name="chevron.left" size={24} color={theme.color.get()} />}
                onPress={() => router.back()}
                backgroundColor="transparent"
                borderWidth={0}
              />
              <H2 color="$color" flex={1}>
                {entry.title}
              </H2>
            </XStack>

            <XStack gap="$2" alignItems="center" px="$2">
              <IconSymbol name="clock.fill" size={16} color={theme.color.get()} />
              <Text color="$color" opacity={0.6}>
                {new Date(entry.date).toLocaleDateString()} at{" "}
                {new Date(entry.date).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </Text>
            </XStack>

            <YStack
              backgroundColor="$background"
              p="$4"
              borderRadius="$4"
              borderWidth={1}
              borderColor="$borderColor"
              mt="$2"
            >
              <Paragraph color="$color" fontSize="$5" lineHeight="$7">
                {entry.content}
              </Paragraph>
            </YStack>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
