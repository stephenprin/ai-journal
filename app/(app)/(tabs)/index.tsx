import { mockEntries } from "@/constants/mockData";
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
  XStack,
  YStack,
  useTheme,
} from "tamagui";

function HistoryContent() {
  const router = useRouter();
  const theme = useTheme();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <YStack flex={1} p="$4" gap="$4">
        <H2 color="$color" style={{ marginBottom: 16 }}>
          History
        </H2>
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
                  <Text fontWeight="bold" fontSize="$6" color="$color">
                    {item.title}
                  </Text>
                  <Text fontSize="$3" color="$color" opacity={0.6}>
                    {item.date}
                  </Text>
                </XStack>
                <Paragraph color="$color" numberOfLines={2}>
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
