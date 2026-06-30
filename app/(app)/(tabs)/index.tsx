import { mockJournalEntries } from "@/constants/mockData";
import { useRouter } from "expo-router";
import { FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Card,
  H3,
  Paragraph,
  Text,
  Theme,
  XStack,
  YStack,
  useTheme,
} from "tamagui";

export default function HistoryScreen() {
  const router = useRouter();
  const theme = useTheme();

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <YStack flex={1} p="$4" gap="$4">
          <H3>Journal History</H3>
          <FlatList
            data={mockJournalEntries}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <Card
                elevate
                p="$4"
                mb="$4"
                onPress={() => router.push(`/(app)/journal/${item.id}`)}
                backgroundColor="$background"
              >
                <YStack gap="$2">
                  <XStack justifyContent="space-between" alignItems="center">
                    <H3 fontSize="$5">{item.title}</H3>
                    <Text color="$color" opacity={0.5} fontSize="$2">
                      {item.date}
                    </Text>
                  </XStack>
                  <Paragraph numberOfLines={2} opacity={0.8}>
                    {item.content}
                  </Paragraph>
                </YStack>
              </Card>
            )}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        </YStack>
      </SafeAreaView>
    </Theme>
  );
}
