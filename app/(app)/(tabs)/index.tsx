import { mockEntries } from '@/constants/mockData';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, H1, Paragraph, Text, Theme, YStack, useTheme } from 'tamagui';

export default function HistoryScreen() {
  const router = useRouter();

  return (
    <Theme name="paper">
      <HistoryContent router={router} />
    </Theme>
  );
}

function HistoryContent({ router }: { router: any }) {
  const theme = useTheme();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <YStack flex={1} p="$4" gap="$4">
        <H1 color="$color">Journal History</H1>
        <FlatList
          data={mockEntries}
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
                <Text fontSize="$6" fontWeight="bold" color="$color">
                  {item.title}
                </Text>
                <Text fontSize="$3" color="$color" opacity={0.6}>
                  {item.date}
                </Text>
                <Paragraph numberOfLines={2} color="$color">
                  {item.content}
                </Paragraph>
              </YStack>
            </Card>
          )}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </YStack>
    </SafeAreaView>
  );
}
