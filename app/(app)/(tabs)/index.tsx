import { IconSymbol } from "@/components/ui/icon-symbol";
import { mockEntries } from "@/constants/mockData";
import { useRouter } from "expo-router";
import React from "react";
import { FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Card, H2, Paragraph, Theme, XStack, YStack, useTheme } from "tamagui";

function HistoryContent() {
  const router = useRouter();
  const theme = useTheme();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <YStack flex={1} p="$4" gap="$4">
        <H2 color="$color" fontFamily="$rounded">
          History
        </H2>
        <FlatList
          data={mockEntries}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Card
              elevate
              bordered
              p="$4"
              mb="$4"
              onPress={() => router.push(`/(app)/journal/${item.id}`)}
              backgroundColor="$background"
              pressStyle={{ scale: 0.98 }}
            >
              <XStack justifyContent="space-between" alignItems="center">
                <YStack flex={1} gap="$1">
                  <Paragraph fontWeight="bold" color="$color" fontSize="$5">
                    {item.title}
                  </Paragraph>
                  <Paragraph color="$color" opacity={0.6} fontSize="$3">
                    {new Date(item.date).toLocaleDateString()}
                  </Paragraph>
                  <Paragraph
                    color="$color"
                    numberOfLines={2}
                    opacity={0.8}
                    mt="$2"
                  >
                    {item.content}
                  </Paragraph>
                </YStack>
                <IconSymbol
                  name="chevron.right"
                  size={24}
                  color={theme.color.get()}
                />
              </XStack>
            </Card>
          )}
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
