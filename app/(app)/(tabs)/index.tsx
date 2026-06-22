import { MOCK_ENTRIES, JournalEntry } from "@/constants/mockData";
import { useRouter } from "expo-router";
import React from "react";
import { FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Card,
  H2,
  H3,
  Paragraph,
  Theme,
  YStack,
  useTheme,
  XStack,
} from "tamagui";
import { IconSymbol } from "@/components/ui/icon-symbol";

function HistoryContent() {
  const router = useRouter();
  const theme = useTheme();

  const renderItem = ({ item }: { item: JournalEntry }) => (
    <Card
      elevate
      padding="$4"
      marginBottom="$4"
      onPress={() => router.push(`/(app)/journal/${item.id}`)}
      backgroundColor="$background"
      bordered
      borderColor="$borderColor"
      hoverStyle={{ scale: 0.98 }}
      pressStyle={{ scale: 0.96 }}
    >
      <YStack gap="$2">
        <XStack justifyContent="space-between" alignItems="center">
          <H3 color="$color" fontFamily="$serif">
            {item.title}
          </H3>
          <IconSymbol name="chevron.right" size={20} color={theme.paper10?.get() || "#3b3b3b"} />
        </XStack>
        <Paragraph color="$color" opacity={0.6} size="$2">
          {item.date}
        </Paragraph>
        <Paragraph color="$color" numberOfLines={2} opacity={0.8}>
          {item.content}
        </Paragraph>
      </YStack>
    </Card>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <YStack flex={1} padding="$4" gap="$4">
        <H2 color="$color" fontFamily="$serif" marginBottom="$2">
          Your History
        </H2>
        <FlatList
          data={MOCK_ENTRIES}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </YStack>
    </SafeAreaView>
  );
}

export default function HistoryScreen() {
  return (
    <Theme name="paper">
      <HistoryContent />
    </Theme>
  );
}
