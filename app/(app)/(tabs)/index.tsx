import { MOCK_JOURNAL_ENTRIES } from '@/constants/mockData';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Card,
  H2,
  H4,
  Paragraph,
  Theme,
  XStack,
  YStack,
  useTheme,
} from 'tamagui';

export default function HistoryScreen() {
  const router = useRouter();
  const theme = useTheme();

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <YStack flex={1} p="$4" gap="$4">
          <H2 color="$color">Journal History</H2>
          <FlatList
            data={MOCK_JOURNAL_ENTRIES}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <Card
                elevate
                p="$4"
                mb="$4"
                onPress={() => router.push(`/journal/${item.id}`)}
                backgroundColor="$background"
                borderColor="$borderColor"
                borderWidth={1}
              >
                <YStack gap="$2">
                  <XStack justifyContent="space-between" alignItems="center">
                    <H4 color="$color">{item.title}</H4>
                    <Paragraph color="$color" opacity={0.6} size="$2">
                      {item.date}
                    </Paragraph>
                  </XStack>
                  <Paragraph color="$color" numberOfLines={2}>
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
