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
  useTheme,
  XStack,
  YStack,
} from "tamagui";

function HistoryContent() {
  const theme = useTheme();
  const router = useRouter();

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: theme.background.get() }}
      edges={["top"]}
    >
      <YStack flex={1} padding="$4" gap="$4">
        <H2 color="$color">Journal History</H2>
        <FlatList
          data={mockEntries}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Card
              elevate
              marginVertical="$2"
              padding="$4"
              onPress={() => router.push(`/(app)/journal/${item.id}`)}
              backgroundColor="$background"
              borderColor="$borderColor"
              borderWidth={1}
            >
              <YStack gap="$1">
                <XStack justifyContent="space-between" alignItems="center">
                  <Text fontWeight="bold" fontSize="$6" color="$color">
                    {item.title}
                  </Text>
                  <Text fontSize="$3" color="$color" opacity={0.5}>
                    {new Date(item.date).toLocaleDateString()}
                  </Text>
                </XStack>
                <Paragraph numberOfLines={2} color="$color" opacity={0.8}>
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
