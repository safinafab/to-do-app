// function TabsWithTheme() {
//   const [session, setSession] = useState(null)

//   // Check session on mount
//   useEffect(() => {
//     supabase.auth.getSession().then(({ data: { session } }) => {
//       setSession(session)
//     })

//     supabase.auth.onAuthStateChange((_event, session) => {
//       setSession(session)
//     })
//   }, [])

//   // If no user, show ONLY the login screen (no tabs)
//   if (!session) {
//     return <LoginScreen /> 
//   }

//   // If logged in, show the Tab navigation
//   return (
//     <Tabs screenOptions={/* your existing styles */}>
//       <Tabs.Screen name="index" options={{ title: 'Todo App' }} />
//       {/* ...other screens */}
//     </Tabs>
//   )
// }


import { Link, Tabs } from 'expo-router'
import { Button, useTheme, TamaguiProvider } from 'tamagui' // 1. Add TamaguiProvider
import { Atom, AudioWaveform } from '@tamagui/lucide-icons-2'
import config from '../../tamagui.config' // 2. Import your config

export default function TabLayout() {
  // We wrap the return in TamaguiProvider so useTheme() works below
  return (
    <TamaguiProvider config={config} defaultTheme="dark">
      <TabsWithTheme />
    </TamaguiProvider>
  )
}

// We move the Tabs logic here so it sits INSIDE the Provider
function TabsWithTheme() {
  const theme = useTheme()

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: theme.red10?.get(), // use .get() or .val
        tabBarStyle: {
          backgroundColor: theme.background?.get(),
        },
        headerStyle: {
          backgroundColor: theme.background?.get(),
        },
        headerTintColor: theme.color?.get(),
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Todo App' }} />
      <Tabs.Screen name="two" options={{ title: 'Settings' }} />
      <Tabs.Screen name="about" options={{ title: 'About' }} />
      {/* <Tabs.Screen name="login" options={{ title: 'Login' }} /> */}

    </Tabs>
  )
}

