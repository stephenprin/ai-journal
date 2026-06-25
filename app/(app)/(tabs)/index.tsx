import { mockJournalEntries } from "@/constants/mockData";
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
  useTheme,
  XStack,
  YStack,
} from "tamagui";

function HistoryScreenContent() {
  const router = useRouter();
  const theme = useTheme();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <YStack p="$4" gap="$4" flex={1}>
        <H2 color="$color">Journal History</H2>
        <FlatList
          data={mockJournalEntries}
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
                <XStack justifyContent="space-between" alignItems="center">
                  <Text fontWeight="bold" fontSize="$5" color="$color">
                    {item.title}
                  </Text>
                  <Text fontSize="$3" color="$color" opacity={0.6}>
                    {item.date}
                  </Text>
                </XStack>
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
}

export default function HistoryScreen() {
  return (
    <Theme name="paper">
      <HistoryScreenContent />
    </Theme>
  );
}
