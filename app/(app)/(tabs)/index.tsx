import { MOCK_ENTRIES } from "@/constants/mockData";
import { useRouter } from "expo-router";
import React from "react";
import { FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Card,
  H3,
  Paragraph,
  Theme,
  YStack,
  useTheme,
  XStack,
} from "tamagui";

function InnerHistory() {
  const router = useRouter();
  const theme = useTheme();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <YStack flex={1} p="$4" gap="$4">
        <H3>Journal History</H3>
        <FlatList
          data={MOCK_ENTRIES}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 20 }}
          renderItem={({ item }) => (
            <Card
              elevate
              p="$4"
              mb="$4"
              onPress={() => router.push(`/(app)/journal/${item.id}`)}
              hoverStyle={{ scale: 0.98 }}
              pressStyle={{ scale: 0.95 }}
            >
              <YStack gap="$2">
                <XStack justifyContent="space-between" alignItems="center">
                  <H3 size="$5" numberOfLines={1} flex={1}>
                    {item.title}
                  </H3>
                  <Paragraph size="$2" opacity={0.5}>
                    {item.date}
                  </Paragraph>
                </XStack>
                <Paragraph numberOfLines={2} opacity={0.7}>
                  {item.content}
                </Paragraph>
              </YStack>
            </Card>
          )}
        />
      </YStack>
    </SafeAreaView>
  );
}

export default function HistoryScreen() {
  return (
    <Theme name="paper">
      <InnerHistory />
    </Theme>
  );
}
