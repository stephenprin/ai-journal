import { mockJournalEntries } from '@/constants/mockData';
import { Fonts } from '@/constants/theme';
import { Link } from 'expo-router';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Card,
  H1,
  H4,
  ListItem,
  Paragraph,
  ScrollView,
  Theme,
  YStack,
  useTheme,
} from 'tamagui';
import { ChevronRight } from '@tamagui/lucide-icons';

export default function HistoryScreen() {
  const theme = useTheme();

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <ScrollView flex={1}>
          <YStack p="$4" gap="$4">
            <H1
              color="$color"
              style={{
                fontFamily: Fonts.rounded,
                textAlign: 'left'
              }}
            >
              Journal History
            </H1>

            <YStack gap="$3">
              {mockJournalEntries.map((entry) => (
                <Link key={entry.id} href={{
                  pathname: "/journal/[id]",
                  params: { id: entry.id }
                }} asChild>
                  <Card
                    elevate
                    bordered
                    animation="bouncy"
                    scale={0.98}
                    hoverStyle={{ scale: 1 }}
                    pressStyle={{ scale: 0.95 }}
                    backgroundColor="$background"
                  >
                    <ListItem
                      hoverTheme
                      pressTheme
                      title={
                        <H4 color="$color" style={{ fontFamily: Fonts.rounded }}>
                          {entry.title}
                        </H4>
                      }
                      subTitle={
                        <YStack>
                          <Paragraph color="$color" opacity={0.6} size="$2">
                            {new Date(entry.date).toLocaleDateString()}
                          </Paragraph>
                          <Paragraph color="$color" numberOfLines={1} opacity={0.8}>
                            {entry.content}
                          </Paragraph>
                        </YStack>
                      }
                      iconAfter={<ChevronRight color="$color" opacity={0.5} />}
                      backgroundColor="transparent"
                    />
                  </Card>
                </Link>
              ))}
            </YStack>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
