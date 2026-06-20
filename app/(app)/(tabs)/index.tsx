import { IconSymbol } from "@/components/ui/icon-symbol";
import { MOCK_ENTRIES } from "@/constants/mockData";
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
  XStack,
  YStack,
  useTheme,
} from "tamagui";

const HistoryContent = () => {
  const theme = useTheme();
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <YStack flex={1} p="$4" gap="$4">
        <H2 color="$color">Journal History</H2>

        <FlatList
          data={MOCK_ENTRIES}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ gap: 16, paddingBottom: 20 }}
          renderItem={({ item }) => (
            <Card
              elevate
              p="$4"
              onPress={() => router.push(`/(app)/journal/${item.id}`)}
              backgroundColor="$background"
              borderColor="$borderColor"
              borderWidth={1}
              hoverStyle={{ scale: 0.98 }}
              pressStyle={{ scale: 0.95 }}
            >
              <YStack gap="$2">
                <XStack justifyContent="space-between" alignItems="center">
                  <H4 color="$color" numberOfLines={1} flex={1}>
                    {item.title}
                  </H4>
                  <IconSymbol name="chevron.right" size={20} color={theme.color.get()} />
                </XStack>
                <Paragraph color="$color" opacity={0.6} size="$2">
                  {item.date}
                </Paragraph>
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
};

export default function HistoryScreen() {
  return (
    <Theme name="paper">
      <HistoryContent />
    </Theme>
  );
}
