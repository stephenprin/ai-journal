import { Link } from 'expo-router';
import React from 'react';
import { FlatList } from 'react-native';
import { Card, H2, Paragraph, Text, Theme, XStack, YStack } from 'tamagui';

import { IconSymbol } from '@/components/ui/icon-symbol';
import { mockEntries } from '@/constants/mockData';

export default function HistoryScreen() {
  const renderItem = ({ item }: { item: typeof mockEntries[0] }) => (
    <Link href={`/journal/${item.id}`} asChild>
      <Card
        bordered
        mb="$3"
        p="$4"
        hoverStyle={{ scale: 0.98 }}
        pressStyle={{ scale: 0.95 }}
        animation="quick"
      >
        <YStack gap="$2">
          <XStack justifyContent="space-between" alignItems="center">
            <H2 size="$5" fontWeight="bold" color="$paper10">
              {item.title}
            </H2>
            <Text fontSize="$2" color="$paper11">
              {new Date(item.date).toLocaleDateString()}
            </Text>
          </XStack>
          <Paragraph numberOfLines={2} color="$paper11" fontSize="$3">
            {item.content}
          </Paragraph>
          <XStack gap="$2" flexWrap="wrap">
            <XStack
              backgroundColor="$paper4"
              px="$2"
              py="$1"
              borderRadius="$2"
              alignItems="center"
              gap="$1"
            >
              <IconSymbol name="house.fill" size={12} color="$paper10" />
              <Text fontSize="$1" color="$paper10">
                {item.mood}
              </Text>
            </XStack>
            {item.tags.map((tag) => (
              <XStack
                key={tag}
                backgroundColor="$paper3"
                px="$2"
                py="$1"
                borderRadius="$2"
              >
                <Text fontSize="$1" color="$paper11">
                  #{tag}
                </Text>
              </XStack>
            ))}
          </XStack>
        </YStack>
      </Card>
    </Link>
  );

  return (
    <Theme name="paper">
      <YStack f={1} backgroundColor="$background" p="$4">
        <XStack alignItems="center" gap="$2" mb="$4" mt="$6">
          <IconSymbol name="clock.fill" size={32} color="$paper10" />
          <H2 color="$paper10">Journal History</H2>
        </XStack>

        <FlatList
          data={mockEntries}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
          showsVerticalScrollIndicator={false}
        />
      </YStack>
    </Theme>
  );
}
