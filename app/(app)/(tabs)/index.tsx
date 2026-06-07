import { MOCK_JOURNAL_ENTRIES } from '@/constants/mockData';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, H2, Paragraph, Text, Theme, XStack, YStack, useTheme } from 'tamagui';
import { IconSymbol } from '@/components/ui/icon-symbol';

const HistoryContent = () => {
  const theme = useTheme();
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() as string }}>
      <YStack flex={1} p="$4" gap="$4">
        <H2 color="$color" style={{ marginBottom: 10 }}>Journal History</H2>

        <FlatList
          data={MOCK_JOURNAL_ENTRIES}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Card
              elevate
              padding="$4"
              marginBottom="$3"
              backgroundColor="$background"
              onPress={() => router.push(`/journal/${item.id}`)}
              animation="quick"
              pressStyle={{ scale: 0.98 }}
            >
              <YStack gap="$2">
                <XStack justifyContent="space-between" alignItems="center">
                  <Text fontSize="$6" fontWeight="bold" color="$color">
                    {item.title}
                  </Text>
                  <IconSymbol name="chevron.right" size={20} color={theme.color.get() as string} />
                </XStack>
                <Text fontSize="$3" color="$color" opacity={0.6}>
                  {item.date}
                </Text>
                <Paragraph numberOfLines={2} color="$color" opacity={0.8}>
                  {item.content}
                </Paragraph>
              </YStack>
            </Card>
          )}
          contentContainerStyle={{ paddingBottom: 20 }}
          showsVerticalScrollIndicator={false}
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
