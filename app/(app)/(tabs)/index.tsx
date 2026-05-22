import { mockEntries } from '@/constants/mockData';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, H2, H3, Paragraph, Text, Theme, useTheme, YStack } from 'tamagui';

function HistoryContent() {
  const router = useRouter();
  const theme = useTheme();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <YStack flex={1} padding="$4" gap="$4">
        <H2 color="$color">Journal History</H2>
        <FlatList
          data={mockEntries}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ gap: 16 }}
          renderItem={({ item }) => (
            <Card
              bordered
              elevate
              padding="$4"
              onPress={() => router.push(`/journal/${item.id}`)}
              backgroundColor="$background"
            >
              <YStack gap="$2">
                <H3 color="$color">{item.title}</H3>
                <Text color="$color" opacity={0.6} fontSize="$2">
                  {item.date}
                </Text>
                <Paragraph color="$color" numberOfLines={2}>
                  {item.content}
                </Paragraph>
              </YStack>
            </Card>
          )}
        />
      </YStack>
    </SafeAreaView>
  );
}

export default function HistoryScreen() {
  return (
    <Theme name="paper">
      <HistoryContent />
    </Theme>
  );
}
