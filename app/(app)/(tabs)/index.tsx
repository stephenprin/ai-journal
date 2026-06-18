import { MOCK_ENTRIES } from "@/constants/mockData";
import { useRouter } from "expo-router";
import React from "react";
import { FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Card,
  H1,
  H3,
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
        <H1 color="$color">Journal History</H1>

        <FlatList
          data={MOCK_ENTRIES}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Card
              elevate
              p="$4"
              mb="$4"
              onPress={() => router.push(`/journal/${item.id}`)}
              backgroundColor="$background"
              borderColor="$borderColor"
              borderWidth={1}
            >
              <YStack gap="$2">
                <XStack justifyContent="space-between" alignItems="center">
                  <H3 color="$color" numberOfLines={1} flex={1}>
                    {item.title}
                  </H3>
                  <Text color="$color" opacity={0.5} fontSize="$2">
                    {new Date(item.date).toLocaleDateString()}
                  </Text>
                </XStack>
                <Paragraph color="$color" opacity={0.7} numberOfLines={2}>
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
      <HistoryContent />
    </Theme>
  );
}
