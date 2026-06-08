import { JournalEntry, MOCK_JOURNAL_ENTRIES } from "@/constants/mockData";
import { useRouter } from "expo-router";
import React from "react";
import { FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Card,
  H3,
  Paragraph,
  Text,
  Theme,
  YStack,
  useTheme,
} from "tamagui";

export default function HistoryScreen() {
  return (
    <Theme name="paper">
      <HistoryContent />
    </Theme>
  );
}

function HistoryContent() {
  const theme = useTheme();
  const router = useRouter();

  const renderItem = ({ item }: { item: JournalEntry }) => (
    <Card
      elevate
      p="$4"
      mb="$4"
      onPress={() => router.push(`/(app)/journal/${item.id}`)}
      backgroundColor="$background"
    >
      <YStack gap="$1">
        <Text fontSize="$2" color="$color" opacity={0.6}>
          {new Date(item.date).toLocaleDateString()}
        </Text>
        <H3 color="$color">{item.title}</H3>
        <Paragraph color="$color" numberOfLines={2} opacity={0.8}>
          {item.content}
        </Paragraph>
      </YStack>
    </Card>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <YStack flex={1} p="$4" gap="$4">
        <H3 color="$color" style={{ textAlign: "center" }}>
          Journal History
        </H3>
        <FlatList
          data={MOCK_JOURNAL_ENTRIES}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </YStack>
    </SafeAreaView>
  );
}
