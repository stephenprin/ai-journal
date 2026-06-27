import { MOCK_JOURNAL_ENTRIES } from "@/constants/mockData";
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
  YStack,
  useTheme,
} from "tamagui";

function JournalDetailContent() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const theme = useTheme();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = MOCK_JOURNAL_ENTRIES.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <SafeAreaView
        style={{
          flex: 1,
          backgroundColor: theme.background.get(),
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text color="$color">Entry not found</Text>
        <Button onPress={() => router.back()}>Go Back</Button>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <ScrollView flex={1}>
        <YStack p="$4" gap="$4">
          <Button
            alignSelf="flex-start"
            variant="outlined"
            borderColor="#b97a57"
            color="#b97a57"
            onPress={() => router.back()}
          >
            Back
          </Button>

          <YStack gap="$2">
            <H2 color="$color">{entry.title}</H2>
            <Text color="$color" opacity={0.6}>
              {entry.date}
            </Text>
          </YStack>

          <Paragraph color="$color" fontSize="$5" lineHeight={28}>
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
