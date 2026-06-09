import { MOCK_ENTRIES } from '@/constants/mockData';
import { Fonts } from '@/constants/theme';
import { useRouter } from 'expo-router';
import { FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Card,
  H2,
  Paragraph,
  Theme,
  XStack,
  YStack,
  useTheme,
} from 'tamagui';

const HistoryContent = () => {
  const router = useRouter();
  const theme = useTheme();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <YStack flex={1} p="$4" gap="$4">
        <H2
          color="$color"
          style={{
            fontFamily: Fonts.rounded,
          }}
        >
          Journal History
        </H2>

        <FlatList
          data={MOCK_ENTRIES}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ gap: 16, paddingBottom: 20 }}
          renderItem={({ item }) => (
            <Card
              elevate
              p="$4"
              onPress={() => router.push(`/(app)/journal/${item.id}`)}
              backgroundColor="$background"
              borderColor="$borderColor"
              borderWidth={1}
            >
              <YStack gap="$2">
                <XStack justifyContent="space-between" alignItems="center">
                  <Paragraph
                    fontWeight="bold"
                    color="$color"
                    fontSize="$5"
                    style={{ fontFamily: Fonts.serif }}
                  >
                    {item.title}
                  </Paragraph>
                  <Paragraph color="$color" opacity={0.5} fontSize="$2">
                    {item.date}
                  </Paragraph>
                </XStack>
                <Paragraph color="$color" numberOfLines={2} opacity={0.8}>
                  {item.content}
                </Paragraph>
              </YStack>
            </Card>
          )}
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
