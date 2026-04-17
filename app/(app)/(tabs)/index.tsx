import { IconSymbol } from '@/components/ui/icon-symbol';
import { mockJournalEntries } from '@/constants/mockData';
import { Fonts } from '@/constants/theme';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, H2, Paragraph, Text, Theme, XStack, YStack } from 'tamagui';

export default function HistoryScreen() {
  const router = useRouter();

  const renderItem = ({ item }: { item: typeof mockJournalEntries[0] }) => (
    <Pressable onPress={() => router.push(`/journal/${item.id}`)}>
      <Card
        elevate
        p="$4"
        mb="$3"
        backgroundColor="$background"
        borderColor="$borderColor"
        borderWidth={1}
        hoverStyle={{ scale: 0.98 }}
        pressStyle={{ scale: 0.95 }}
      >
        <YStack gap="$2">
          <XStack justifyContent="space-between" alignItems="center">
            <Text
              fontSize={18}
              fontWeight="bold"
              color="$color"
              style={{ fontFamily: Fonts.rounded }}
            >
              {item.title}
            </Text>
            <XStack alignItems="center" gap="$1">
              <IconSymbol name="calendar" size={14} color="$color" opacity={0.6} />
              <Text fontSize={12} color="$color" opacity={0.6}>
                {new Date(item.date).toLocaleDateString()}
              </Text>
            </XStack>
          </XStack>

          <Paragraph
            numberOfLines={2}
            color="$color"
            opacity={0.8}
            fontSize={14}
          >
            {item.content}
          </Paragraph>

          {item.mood && (
            <XStack gap="$2" mt="$1">
              <Text
                fontSize={12}
                px="$2"
                py="$1"
                borderRadius="$4"
                backgroundColor="$paper4"
                color="$paper10"
                fontWeight="500"
              >
                {item.mood}
              </Text>
            </XStack>
          )}
        </YStack>
      </Card>
    </Pressable>
  );

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
        <YStack flex={1} p="$4" backgroundColor="$background">
          <YStack mb="$4" gap="$1">
            <H2 style={{ fontFamily: Fonts.rounded }}>Journal History</H2>
            <Paragraph opacity={0.7}>Your past reflections and thoughts</Paragraph>
          </YStack>

          <FlatList
            data={mockJournalEntries}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        </YStack>
      </SafeAreaView>
    </Theme>
  );
}
