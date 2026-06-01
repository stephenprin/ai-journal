import { mockEntries } from "@/constants/mockData";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Button,
  H1,
  Paragraph,
  ScrollView,
  Theme,
  YStack,
  useTheme,
} from "tamagui";
import { IconSymbol } from "@/components/ui/icon-symbol";

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = mockEntries.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <Theme name="paper">
        <SafeAreaView style={{ flex: 1 }}>
          <YStack flex={1} jc="center" ai="center" p="$4">
            <Paragraph>Entry not found</Paragraph>
          </YStack>
        </SafeAreaView>
      </Theme>
    );
  }

  return (
    <Theme name="paper">
      <JournalDetailContent entry={entry} />
    </Theme>
  );
}

function JournalDetailContent({ entry }: { entry: (typeof mockEntries)[0] }) {
  const theme = useTheme();
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <ScrollView flex={1}>
        <YStack p="$4" gap="$4">
          <Button
            alignSelf="flex-start"
            icon={<IconSymbol name="chevron.left" size={20} color={theme.color.get()} />}
            variant="ghost"
            onPress={() => router.back()}
            paddingLeft={0}
          >
            Back
          </Button>

          <YStack gap="$2">
            <H1 color="$color">{entry.title}</H1>
            <Paragraph color="$color" opacity={0.6}>
              {entry.date}
            </Paragraph>
          </YStack>

          <Paragraph color="$color" size="$5" lineHeight={28}>
            {entry.content}
          </Paragraph>
        </YStack>
      </ScrollView>
    </SafeAreaView>
  );
}
