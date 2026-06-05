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
  Text,
  Theme,
  XStack,
  YStack,
  useTheme,
} from "tamagui";

const HistoryContent = () => {
  const router = useRouter();
  const theme = useTheme();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <YStack flex={1} p="$4" gap="$4">
        <H2 color="$color">History</H2>
        <FlatList
          data={mockEntries}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ gap: 16, paddingBottom: 20 }}
          renderItem={({ item }) => (
            <Card
              elevate
              padding="$4"
              onPress={() => router.push(`/journal/${item.id}`)}
              backgroundColor="$background"
              bordered
              borderColor="$borderColor"
              hoverStyle={{ scale: 0.98 }}
              pressStyle={{ scale: 0.95 }}
            >
              <YStack gap="$2">
                <XStack justifyContent="space-between" alignItems="center">
                  <H4 color="$color" numberOfLines={1} flex={1}>
                    {item.title}
                  </H4>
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
          ListEmptyComponent={
            <YStack ai="center" jc="center" p="$8" gap="$2">
              <Paragraph opacity={0.5}>No entries yet.</Paragraph>
            </YStack>
          }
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
