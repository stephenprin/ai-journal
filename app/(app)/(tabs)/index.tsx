import { mockJournalEntries } from "@/constants/mockData";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Card,
  H2,
  Paragraph,
  ScrollView,
  Theme,
  XStack,
  YStack,
  Text,
} from "tamagui";
import { IconSymbol } from "@/components/ui/icon-symbol";

export default function HistoryScreen() {
  const router = useRouter();

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fdfaf6" }}>
        <ScrollView p="$4">
          <YStack gap="$4">
            <H2 color="$color">Journal History</H2>
            {mockJournalEntries.map((entry) => (
              <Card
                key={entry.id}
                elevate
                padding="$4"
                onPress={() => router.push(`/(app)/journal/${entry.id}`)}
                backgroundColor="$background"
                pressStyle={{ scale: 0.98 }}
              >
                <YStack gap="$2">
                  <XStack justifyContent="space-between" alignItems="center">
                    <Text fontWeight="bold" fontSize="$6" color="$color">
                      {entry.title}
                    </Text>
                    <IconSymbol name="chevron.right" size={20} color="$color" />
                  </XStack>
                  <Paragraph color="$color" numberOfLines={2} opacity={0.8}>
                    {entry.content}
                  </Paragraph>
                  <Text fontSize="$2" color="$color" opacity={0.5}>
                    {entry.date}
                  </Text>
                </YStack>
              </Card>
            ))}
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
