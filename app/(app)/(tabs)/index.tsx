import { MOCK_JOURNAL_ENTRIES } from "@/constants/mockData";
import { useRouter } from "expo-router";
import React from "react";
import { FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Card, H2, Paragraph, Text, Theme, XStack, YStack, useTheme } from "tamagui";

export default function HistoryScreen() {
  const router = useRouter();
  const theme = useTheme();

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <YStack flex={1} p="$4" gap="$4">
          <H2 color="$color">Journal History</H2>

          <FlatList
            data={MOCK_JOURNAL_ENTRIES}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ gap: 16, paddingBottom: 20 }}
            renderItem={({ item }) => (
              <Card
                bordered
                elevate
                p="$4"
                onPress={() => router.push(`/(app)/journal/${item.id}`)}
                backgroundColor="$background"
                pressStyle={{ scale: 0.98, opacity: 0.9 }}
              >
                <YStack gap="$2">
                  <XStack justifyContent="space-between" alignItems="center">
                    <Text fontWeight="bold" fontSize="$6" color="$color">
                      {item.title}
                    </Text>
                    <Text fontSize="$3" color="$color" opacity={0.6}>
                      {new Date(item.date).toLocaleDateString()}
                    </Text>
                  </XStack>
                  <Paragraph numberOfLines={2} color="$color" opacity={0.8}>
                    {item.content}
                  </Paragraph>
                </YStack>
              </Card>
            )}
          />
        </YStack>
      </SafeAreaView>
    </Theme>
  );
}
