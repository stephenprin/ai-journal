import { mockEntries } from "@/constants/mockData";
import { useRouter } from "expo-router";
import React from "react";
import { FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Card,
  H2,
  H4,
  Paragraph,
  Theme,
  useTheme,
  XStack,
  YStack,
} from "tamagui";

function HistoryContent() {
  const router = useRouter();
  const theme = useTheme();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <YStack flex={1} p="$4" gap="$4">
        <H2 color="$color">Journal History</H2>
        <FlatList
          data={mockEntries}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Card
              elevate
              p="$4"
              mb="$4"
              backgroundColor="$background"
              onPress={() => router.push(`/(app)/journal/${item.id}`)}
            >
              <YStack gap="$2">
                <XStack justifyContent="space-between" alignItems="center">
                  <H4 color="$color">{item.title}</H4>
                  <Paragraph color="$color" opacity={0.5} size="$2">
                    {item.date}
                  </Paragraph>
                </XStack>
                <Paragraph color="$color" numberOfLines={2} opacity={0.7}>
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
