import { IconSymbol } from "@/components/ui/icon-symbol";
import { MOCK_JOURNAL_ENTRIES } from "@/constants/mockData";
import { Fonts } from "@/constants/theme";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Card,
  H2,
  H4,
  Paragraph,
  ScrollView,
  Theme,
  XStack,
  YStack,
} from "tamagui";

export default function HistoryScreen() {
  const router = useRouter();

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fdfaf6" }}>
        <YStack flex={1} p="$4" gap="$4">
          <XStack alignItems="center" justifyContent="space-between">
            <H2 fontFamily={Fonts?.rounded}>My Journal</H2>
            <IconSymbol name="book.fill" size={28} color="$paper10" />
          </XStack>

          <ScrollView showsVerticalScrollIndicator={false}>
            <YStack gap="$4">
              {MOCK_JOURNAL_ENTRIES.map((entry) => (
                <Card
                  key={entry.id}
                  elevate
                  bordered
                  animation="bouncy"
                  pressStyle={{ scale: 0.98 }}
                  onPress={() => router.push(`/(app)/journal/${entry.id}`)}
                >
                  <Card.Header padded>
                    <YStack gap="$1">
                      <XStack justifyContent="space-between" alignItems="center">
                        <Paragraph size="$2" color="$paper10" opacity={0.6}>
                          {entry.date}
                        </Paragraph>
                        <XStack gap="$1" alignItems="center">
                          <IconSymbol name="clock.fill" size={12} color="$paper10" opacity={0.6} />
                          <Paragraph size="$1" color="$paper10" opacity={0.6}>
                            {entry.time}
                          </Paragraph>
                        </XStack>
                      </XStack>
                      <H4 fontFamily={Fonts?.rounded} color="$paper11">
                        {entry.title}
                      </H4>
                    </YStack>
                  </Card.Header>

                  <Card.Footer padded pt={0}>
                    <YStack gap="$2" width="100%">
                      <Paragraph numberOfLines={2} size="$3" color="$paper10" opacity={0.8}>
                        {entry.content}
                      </Paragraph>
                      <XStack gap="$2" flexWrap="wrap">
                        {entry.tags.map((tag) => (
                          <YStack
                            key={tag}
                            bg="$paper4"
                            px="$2"
                            py="$1"
                            borderRadius="$4"
                          >
                            <Paragraph size="$1" color="$paper10">
                              #{tag}
                            </Paragraph>
                          </YStack>
                        ))}
                      </XStack>
                    </YStack>
                  </Card.Footer>
                </Card>
              ))}
            </YStack>
          </ScrollView>
        </YStack>
      </SafeAreaView>
    </Theme>
  );
}
