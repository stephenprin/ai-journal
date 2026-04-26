import { Link } from "expo-router";
import React from "react";
import { FlatList } from "react-native";
import { Theme, YStack, Text, Card, H2, Paragraph, XStack } from "tamagui";
import { mockEntries } from "@/constants/mockData";
import { Fonts } from "@/constants/theme";

export default function HistoryScreen() {
  return (
    <Theme name="paper">
      <YStack f={1} backgroundColor="$background" padding="$4" gap="$4">
        <H2
          marginTop="$8"
          color="$color"
          style={{ fontFamily: Fonts.rounded }}
        >
          Journal History
        </H2>

        <FlatList
          data={mockEntries}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Link href={`/journal/${item.id}`} asChild>
              <Card
                bordered
                padding="$4"
                marginBottom="$4"
                pressStyle={{ scale: 0.98, backgroundColor: "$backgroundHover" }}
                animation="quick"
              >
                <YStack gap="$1">
                  <XStack justifyContent="space-between" alignItems="center">
                    <Text
                      fontWeight="bold"
                      fontSize="$6"
                      color="$color"
                      style={{ fontFamily: Fonts.serif }}
                    >
                      {item.title}
                    </Text>
                    <Text fontSize="$3" color="$colorPress">
                      {item.date}
                    </Text>
                  </XStack>
                  <Paragraph numberOfLines={2} color="$color" opacity={0.8}>
                    {item.content}
                  </Paragraph>
                </YStack>
              </Card>
            </Link>
          )}
          contentContainerStyle={{ paddingBottom: 20 }}
          showsVerticalScrollIndicator={false}
        />
      </YStack>
    </Theme>
  );
}
