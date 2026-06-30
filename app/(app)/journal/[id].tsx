import { mockJournalEntries } from "@/constants/mockData";
import { useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { H3, Paragraph, ScrollView, Text, Theme, YStack, useTheme } from "tamagui";

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const theme = useTheme();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = mockJournalEntries.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <Theme name="paper">
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
          <YStack p="$4">
            <Text>Entry not found</Text>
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
            <YStack>
              <H3>{entry.title}</H3>
              <Text color="$color" opacity={0.5}>
                {entry.date}
              </Text>
            </YStack>
            <Paragraph fontSize="$5" lineHeight={24}>
              {entry.content}
            </Paragraph>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
