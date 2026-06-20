import { IconSymbol } from "@/components/ui/icon-symbol";
import { MOCK_ENTRIES } from "@/constants/mockData";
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

const JournalDetailContent = () => {
  const { id } = useLocalSearchParams();
  const theme = useTheme();
  const router = useRouter();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = MOCK_ENTRIES.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <YStack flex={1} alignItems="center" justifyContent="center" p="$4">
          <Paragraph color="$color">Entry not found</Paragraph>
          <Button onPress={() => router.back()}>Go Back</Button>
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
            pressStyle={{ backgroundColor: "$backgroundHover" }}
          />
          <H2 color="$color" numberOfLines={1} flex={1}>
            {entry.title}
          </H2>
        </XStack>

        <ScrollView flex={1}>
          <YStack p="$4" gap="$4">
            <Paragraph color="$color" opacity={0.6} size="$3">
              {entry.date}
            </Paragraph>
            <Paragraph color="$color" fontSize="$5" lineHeight={28}>
              {entry.content}
            </Paragraph>
          </YStack>
        </ScrollView>
      </YStack>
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
