import { MOCK_ENTRIES } from "@/constants/mockData";
import { useRouter } from "expo-router";
import React from "react";
import { FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Card,
  H2,
  H3,
  Paragraph,
  Text,
  Theme,
  YStack,
  useTheme,
} from "tamagui";

const JournalHistoryContent = () => {
  const theme = useTheme();
  const router = useRouter();

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <YStack flex={1} p="$4" gap="$4">
        <H2 color="$color">Journal History</H2>
        <FlatList
          data={MOCK_ENTRIES}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Card
              elevate
              p="$4"
              mb="$4"
              backgroundColor="$background"
              onPress={() => router.push(`/(app)/journal/${item.id}`)}
              pressStyle={{ scale: 0.98 }}
            >
              <YStack gap="$2">
                <H3 color="$color" size="$5">
                  {item.title}
                </H3>
                <Text color="$color" opacity={0.6} size="$2">
                  {formatDate(item.date)}
                </Text>
                <Paragraph color="$color" numberOfLines={2} opacity={0.8}>
                  {item.content}
                </Paragraph>
              </YStack>
            </Card>
          )}
          contentContainerStyle={{ paddingBottom: 20 }}
          showsVerticalScrollIndicator={false}
        />
      </YStack>
    </SafeAreaView>
  );
};

export default function JournalHistoryScreen() {
  return (
    <Theme name="paper">
      <JournalHistoryContent />
    </Theme>
  );
}
