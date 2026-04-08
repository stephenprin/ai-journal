import { MOCK_JOURNAL_ENTRIES } from "@/constants/mockData";
import { Plus } from "@tamagui/lucide-icons";
import { useRouter } from "expo-router";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Button,
  Card,
  H2,
  H4,
  Paragraph,
  ScrollView,
  XStack,
  YStack,
  Text,
} from "tamagui";

export default function HomeScreen() {
  const router = useRouter();
  const recentEntries = MOCK_JOURNAL_ENTRIES.slice(0, 2);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fdfaf6" }}>
      <ScrollView p="$4">
        <YStack gap="$6">
          <YStack gap="$2">
            <H2 color="$color">Welcome back!</H2>
            <Paragraph color="$color" opacity={0.7}>
              How are you feeling today?
            </Paragraph>
          </YStack>

          <Button
            size="$5"
            bg="#b97a57"
            color="white"
            icon={Plus}
            onPress={() => alert("New Entry functionality not implemented yet")}
          >
            New Journal Entry
          </Button>

          <YStack gap="$4">
            <XStack justifyContent="space-between" alignItems="center">
              <H4 color="$color">Recent Entries</H4>
              <Button
                variant="outlined"
                size="$2"
                borderColor="#b97a57"
                color="#b97a57"
                onPress={() => router.push("/history")}
              >
                View All
              </Button>
            </XStack>

            {recentEntries.map((entry) => (
              <Card
                key={entry.id}
                elevate
                p="$4"
                backgroundColor="$background"
                onPress={() => router.push(`/journal/${entry.id}`)}
              >
                <YStack gap="$2">
                  <XStack justifyContent="space-between" alignItems="center">
                    <Text fontWeight="bold" color="$color">
                      {entry.title}
                    </Text>
                    <Text>{entry.mood}</Text>
                  </XStack>
                  <Paragraph color="$color" opacity={0.6} size="$2">
                    {new Date(entry.date).toLocaleDateString()}
                  </Paragraph>
                  <Paragraph
                    color="$color"
                    numberOfLines={1}
                    ellipsizeMode="tail"
                  >
                    {entry.content}
                  </Paragraph>
                </YStack>
              </Card>
            ))}
          </YStack>
        </YStack>
      </ScrollView>
    </SafeAreaView>
  );
}
