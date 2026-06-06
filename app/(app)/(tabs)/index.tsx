import { IconSymbol } from "@/components/ui/icon-symbol";
import { mockEntries } from "@/constants/mockData";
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
  XStack,
  YStack,
  useTheme,
} from "tamagui";

function HistoryContent() {
  const router = useRouter();
  const theme = useTheme();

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
          contentContainerStyle={{ gap: 16, paddingBottom: 20 }}
          renderItem={({ item }) => (
            <Card
              elevate
              bordered
              padding="$4"
              onPress={() => router.push(`/(app)/journal/${item.id}`)}
              hoverStyle={{ scale: 0.98 }}
              pressStyle={{ scale: 0.95 }}
            >
              <YStack gap="$2">
                <XStack justifyContent="space-between" alignItems="center">
                  <H3 color="$color" size="$5" numberOfLines={1} flex={1}>
                    {item.title}
                  </H3>
                  <Text color="$color" opacity={0.5} size="$2">
                    {item.date}
                  </Text>
                </XStack>
                <Paragraph color="$color" numberOfLines={2} opacity={0.8}>
                  {item.content}
                </Paragraph>
                <XStack justifyContent="flex-end">
                  <IconSymbol name="chevron.right" size={20} color={theme.color.get()} />
                </XStack>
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
