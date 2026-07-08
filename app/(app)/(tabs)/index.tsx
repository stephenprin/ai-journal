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
  Theme,
  YStack,
  useTheme,
} from "tamagui";

export default function HistoryScreen() {
  const router = useRouter();

  return (
    <Theme name="paper">
      <InnerHistoryScreen router={router} />
    </Theme>
  );
}

function InnerHistoryScreen({ router }: { router: any }) {
  const theme = useTheme();

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: theme.background.get() }}
      edges={["top"]}
    >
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
              pressStyle={{ opacity: 0.8, scale: 0.98 }}
            >
              <YStack gap="$2">
                <H3 color="$color" size="$5">
                  {item.title}
                </H3>
                <Paragraph color="$color" opacity={0.6} size="$2">
                  {item.date}
                </Paragraph>
                <Paragraph color="$color" numberOfLines={2}>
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
