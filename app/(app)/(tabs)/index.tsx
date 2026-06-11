import { mockJournalEntries } from "@/constants/mockData";
import { useRouter } from "expo-router";
import React from "react";
import { FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Card,
  H2,
  Paragraph,
  Theme,
  YStack,
  XStack,
  useTheme,
  H3,
  Text,
} from "tamagui";
import { IconSymbol } from "@/components/ui/icon-symbol";

export default function HistoryScreen() {
  const router = useRouter();

  return (
    <Theme name="paper">
      <HistoryContent router={router} />
    </Theme>
  );
}

function HistoryContent({ router }: { router: any }) {
  const theme = useTheme();

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: theme.background.get() }}
      edges={["top"]}
    >
      <YStack flex={1} p="$4" gap="$4">
        <H2 color="$color" style={{ fontFamily: "serif" }}>
          Journal History
        </H2>

        <FlatList
          data={mockJournalEntries}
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
              pressStyle={{ scale: 0.96 }}
            >
              <YStack gap="$2">
                <XStack justifyContent="space-between" alignItems="center">
                  <H3
                    color="$color"
                    size="$5"
                    numberOfLines={1}
                    flex={1}
                    style={{ fontFamily: "serif" }}
                  >
                    {item.title}
                  </H3>
                  <IconSymbol name="chevron.right" size={20} color={theme.color.get()} />
                </XStack>
                <Text color="$color" opacity={0.6} size="$2">
                  {new Date(item.date).toLocaleDateString()}
                </Text>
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
}
