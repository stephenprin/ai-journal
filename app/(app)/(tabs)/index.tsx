import { MOCK_JOURNAL_ENTRIES, JournalEntry } from "@/constants/mockData";
import { useRouter } from "expo-router";
import React from "react";
import { FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Card,
  H2,
  Paragraph,
  Theme,
  XStack,
  YStack,
  useTheme,
  Text,
} from "tamagui";
import { IconSymbol } from "@/components/ui/icon-symbol";

export default function HistoryScreen() {
  const router = useRouter();
  const theme = useTheme();

  const renderItem = ({ item }: { item: JournalEntry }) => (
    <Card
      elevate
      bordered
      animation="bouncy"
      size="$4"
      marginVertical="$2"
      onPress={() => router.push(`/(app)/journal/${item.id}`)}
      hoverStyle={{ scale: 0.98 }}
      pressStyle={{ scale: 0.95 }}
      backgroundColor="$background"
    >
      <Card.Header padded>
        <XStack justifyContent="space-between" alignItems="center">
          <YStack flex={1}>
            <Text color="$color" fontWeight="bold" fontSize="$6">
              {item.title}
            </Text>
            <Text color="$color" opacity={0.6} fontSize="$3">
              {new Date(item.date).toLocaleDateString()}
            </Text>
          </YStack>
          <IconSymbol name="chevron.right" size={24} color={theme.color.get()} />
        </XStack>
      </Card.Header>
      <Card.Footer padded>
        <Paragraph color="$color" numberOfLines={2} opacity={0.8}>
          {item.content}
        </Paragraph>
      </Card.Footer>
    </Card>
  );

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <YStack flex={1} padding="$4" gap="$4">
          <H2 color="$color">Journal History</H2>
          <FlatList
            data={MOCK_JOURNAL_ENTRIES}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingBottom: 20 }}
            showsVerticalScrollIndicator={false}
          />
        </YStack>
      </SafeAreaView>
    </Theme>
  );
}
