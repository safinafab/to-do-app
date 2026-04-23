import { H1, Paragraph, YStack, Button } from 'tamagui'
import { useRouter } from 'expo-router'

export default function AboutScreen() {
  const router = useRouter()

  return (
    <YStack f={1} ai="center" jc="center" bg="$background" px="$4">
      <H1>About This App</H1>
      <Paragraph ta="center" mt="$4">
        This is my first universal app built with Expo and Tamagui!
      </Paragraph>
      
      {/* A button to go back */}
      <Button mt="$8" onPress={() => router.back()}>
        Go Back
      </Button>
    </YStack>
  )
}
