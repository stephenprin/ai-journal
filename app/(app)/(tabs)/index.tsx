import { MOCK_JOURNAL_ENTRIES } from "@/constants/mockData";
import { useRouter } from "expo-router";
import React from "react";
import { FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Card,
  H2,
  Paragraph,
  Text,
  Theme,
  YStack,
  useTheme,
} from "tamagui";

function HistoryContent() {
  const router = useRouter();
  const theme = useTheme();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <YStack flex={1} p="$4" gap="$4">
        <H2 color="$color">Journal History</H2>
        <FlatList
          data={MOCK_JOURNAL_ENTRIES}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Card
              elevate
              bordered
              padding="$4"
              marginBottom="$4"
              onPress={() => router.push(`/journal/${item.id}`)}
              backgroundColor="$background"
              pressStyle={{ scale: 0.98 }}
            >
              <YStack gap="$2">
                <Text color="$color" fontWeight="bold" fontSize="$6">
                  {item.title}
                </Text>
                <Text color="$color" opacity={0.6} fontSize="$3">
                  {item.date}
                </Text>
                <Paragraph color="$color" numberOfLines={2} opacity={0.8}>
                  {item.content}
                </Paragraph>
              </YStack>
            </Card>
          )}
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
