import { mockEntries } from "@/constants/mockData";
import { useRouter } from "expo-router";
import React from "react";
import { FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Card,
  H1,
  H3,
  Paragraph,
  Theme,
  YStack,
  useTheme,
} from "tamagui";

export default function HistoryScreen() {
  return (
    <Theme name="paper">
      <HistoryContent />
    </Theme>
  );
}

function HistoryContent() {
  const theme = useTheme();
  const router = useRouter();

  const renderItem = ({ item }: { item: (typeof mockEntries)[0] }) => (
    <Card
      elevate
      padding="$4"
      marginBottom="$3"
      onPress={() => router.push(`/(app)/journal/${item.id}`)}
      backgroundColor="$background"
      borderColor="$borderColor"
      borderWidth={1}
    >
      <YStack gap="$1">
        <H3 color="$color">{item.title}</H3>
        <Paragraph color="$color" opacity={0.6} size="$2">
          {item.date}
        </Paragraph>
        <Paragraph color="$color" numberOfLines={2} marginTop="$2">
          {item.content}
        </Paragraph>
      </YStack>
    </Card>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <YStack flex={1} padding="$4">
        <H1 color="$color" marginBottom="$4">
          Journal History
        </H1>
        <FlatList
          data={mockEntries}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </YStack>
    </SafeAreaView>
  );
}
