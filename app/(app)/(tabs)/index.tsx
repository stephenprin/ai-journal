import { mockJournalEntries } from '@/constants/mockData';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, H2, Paragraph, Text, Theme, YStack, useTheme } from 'tamagui';

export default function HistoryScreen() {
  const router = useRouter();
  const theme = useTheme();

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <YStack flex={1} padding="$4" gap="$4">
          <H2 color="$color">Journal History</H2>
          <FlatList
            data={mockJournalEntries}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <Card
                elevate
                padding="$4"
                marginVertical="$2"
                onPress={() => router.push({
                    pathname: "/journal/[id]",
                    params: { id: item.id }
                  })}
                backgroundColor="$background"
                borderColor="$borderColor"
                borderWidth={1}
              >
                <YStack gap="$1">
                  <Text fontWeight="bold" fontSize="$6" color="$color">
                    {item.title}
                  </Text>
                  <Text fontSize="$3" color="$color" opacity={0.6}>
                    {new Date(item.date).toLocaleDateString()}
                  </Text>
                  <Paragraph numberOfLines={2} color="$color" opacity={0.8}>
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
