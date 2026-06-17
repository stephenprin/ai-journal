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
  Text,
} from "tamagui";

function HistoryContent() {
  const router = useRouter();
  const theme = useTheme();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <YStack flex={1} p="$4" gap="$4">
        <H3 color="$color">Journal History</H3>
        <FlatList
          data={MOCK_ENTRIES}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ gap: 12, paddingBottom: 20 }}
          renderItem={({ item }) => (
            <Card
              elevate
              padded
              onPress={() => router.push(`/(app)/journal/${item.id}`)}
              backgroundColor="$background"
              borderColor="$borderColor"
              borderWidth={1}
            >
              <YStack gap="$1">
                <XStack justifyContent="space-between" alignItems="center">
                  <Text fontSize="$3" color="$color" opacity={0.5}>
                    {new Date(item.date).toLocaleDateString()}
                  </Text>
                </XStack>
                <H3 fontSize="$5" color="$color">
                  {item.title}
                </H3>
                <Paragraph color="$color" numberOfLines={2} opacity={0.8}>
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
      <HistoryContent />
    </Theme>
  );
}
