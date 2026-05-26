import { mockEntries } from "@/constants/mockData";
import { Fonts } from "@/constants/theme";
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
  YStack,
  useTheme,
} from "tamagui";

export default function HistoryScreen() {
  const router = useRouter();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const theme = useTheme();

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <YStack flex={1} p="$4" gap="$4">
          <H2
            color="$color"
            style={{
              fontFamily: Fonts.rounded,
              marginBottom: 10,
            }}
          >
            Journal History
          </H2>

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
                bordered
                borderColor="$borderColor"
                hoverStyle={{ scale: 0.98 }}
                pressStyle={{ scale: 0.95 }}
              >
                <YStack gap="$2">
                  <H4 color="$color" style={{ fontFamily: Fonts.rounded }}>
                    {item.title}
                  </H4>
                  <Text color="$color" opacity={0.6} fontSize={12}>
                    {formatDate(item.date)}
                  </Text>
                  <Paragraph
                    color="$color"
                    numberOfLines={2}
                    opacity={0.8}
                    style={{ fontFamily: Fonts.serif }}
                  >
                    {item.content}
                  </Paragraph>
                </YStack>
              </Card>
            )}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        </YStack>
      </SafeAreaView>
    </Theme>
  );
}
