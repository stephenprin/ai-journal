import { mockEntries } from '@/constants/mockData';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList } from 'react-native';
import {
  Button,
  Card,
  H2,
  H3,
  Paragraph,
  Text,
  Theme,
  XStack,
  YStack,
  SizableText
} from 'tamagui';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HistoryScreen() {
  const router = useRouter();

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
        <YStack flex={1} padding="$4" gap="$4">
          <XStack justifyContent="space-between" alignItems="center">
            <H2 style={{ fontFamily: Fonts.rounded }}>Journal History</H2>
            <Button
              circular
              icon={<IconSymbol name="plus" color="white" />}
              bg="$borderColorHover"
              onPress={() => router.push('/explore')}
            />
          </XStack>

          <FlatList
            data={mockEntries}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <Card
                elevate
                bordered
                padding="$4"
                marginBottom="$4"
                onPress={() => router.push(`/(app)/journal/${item.id}`)}
                backgroundColor="$background"
              >
                <YStack gap="$2">
                  <XStack justifyContent="space-between" alignItems="center">
                    <SizableText size="$3" color="$color" opacity={0.6}>
                      {item.date}
                    </SizableText>
                    <Text
                      bg="$backgroundFocus"
                      paddingHorizontal="$2"
                      paddingVertical="$1"
                      borderRadius="$2"
                      fontSize={12}
                    >
                      {item.mood}
                    </Text>
                  </XStack>

                  <H3 size="$5" style={{ fontFamily: Fonts.rounded }}>{item.title}</H3>

                  <Paragraph numberOfLines={2} color="$color" opacity={0.8}>
                    {item.content}
                  </Paragraph>

                  <XStack gap="$2" marginTop="$2" flexWrap="wrap">
                    {item.tags.map((tag) => (
                      <Text
                        key={tag}
                        color="$borderColorPress"
                        fontSize={12}
                        style={{ fontFamily: Fonts.mono }}
                      >
                        #{tag}
                      </Text>
                    ))}
                  </XStack>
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
