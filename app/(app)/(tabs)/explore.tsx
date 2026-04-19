import { IconSymbol } from "@/components/ui/icon-symbol";
import { Fonts } from "@/constants/theme";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Button,
  H2,
  Input,
  Label,
  ScrollView,
  TextArea,
  Theme,
  XStack,
  YStack,
} from "tamagui";

export default function NewEntryScreen() {
  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fdfaf6" }}>
        <YStack flex={1} p="$4" gap="$4">
          <XStack alignItems="center" justifyContent="space-between">
            <H2 fontFamily={Fonts?.rounded}>New Entry</H2>
            <IconSymbol name="pencil" size={28} color="$paper10" />
          </XStack>

          <ScrollView showsVerticalScrollIndicator={false}>
            <YStack gap="$4">
              <YStack gap="$2">
                <Label color="$paper11">Title</Label>
                <Input
                  placeholder="How was your day?"
                  backgroundColor="$paper2"
                  borderColor="$paper3"
                  focusStyle={{ borderColor: "$paper5" }}
                />
              </YStack>

              <YStack gap="$2">
                <Label color="$paper11">Content</Label>
                <TextArea
                  placeholder="Start writing..."
                  backgroundColor="$paper2"
                  borderColor="$paper3"
                  focusStyle={{ borderColor: "$paper5" }}
                  minHeight={200}
                />
              </YStack>

              <YStack gap="$2">
                <Label color="$paper11">Mood</Label>
                <XStack gap="$2" flexWrap="wrap">
                  {['Happy', 'Calm', 'Stressed', 'Sad', 'Excited'].map((mood) => (
                    <Button
                      key={mood}
                      size="$3"
                      backgroundColor="$paper2"
                      borderColor="$paper3"
                      color="$paper10"
                    >
                      {mood}
                    </Button>
                  ))}
                </XStack>
              </YStack>

              <Button
                mt="$4"
                size="$4"
                backgroundColor="$paper6"
                color="white"
                fontFamily={Fonts?.rounded}
              >
                Save Entry
              </Button>
            </YStack>
          </ScrollView>
        </YStack>
      </SafeAreaView>
    </Theme>
  );
}
