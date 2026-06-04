import { mockEntries } from "@/constants/mockData";
import { useRouter } from "expo-router";
import React from "react";
import { FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Card, H2, Paragraph, Theme, XStack, YStack, useTheme } from "tamagui";
import { IconSymbol } from "@/components/ui/icon-symbol";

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
              onPress={() => router.push(`/(app)/journal/${item.id}`)}
              backgroundColor="$background"
            >
              <YStack gap="$2">
                <XStack justifyContent="space-between" alignItems="center">
                  <H2 size="$5" color="$color">
                    {item.title}
                  </H2>
                  <Paragraph size="$2" color="$color" opacity={0.6}>
                    {item.date}
                  </Paragraph>
                </XStack>
                <Paragraph numberOfLines={2} color="$color" opacity={0.8}>
                  {item.content}
                </Paragraph>
                <XStack justifyContent="flex-end">
                  <IconSymbol name="chevron.right" size={20} color={theme.borderColor.get()} />
                </XStack>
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
