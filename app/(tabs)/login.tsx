// import React, { useState } from 'react';
// import { Alert } from 'react-native';
// import { Button, Input, YStack, Text, XStack, H2 } from 'tamagui';
// import { supabase } from '../../lib/supabase';

// export default function AuthScreen() {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);

//   async function signInWithEmail() {
//     setLoading(true);
//     const { error } = await supabase.auth.signInWithPassword({ email, password });
//     if (error) Alert.alert(error.message);
//     setLoading(false);
//   }

//   async function signUpWithEmail() {
//     setLoading(true);
//     const { error } = await supabase.auth.signUp({ email, password });
//     if (error) Alert.alert(error.message);
//     else Alert.alert('Check your inbox for verification!');
//     setLoading(false);
//   }

//   return (
//     <YStack f={1} jc="center" ai="center" p="$4" space="$4">
//       <H2>Welcome</H2>
//       <YStack space="$2" w="100%" maw={400}>
//         <Input 
//           placeholder="Email" 
//           onChangeText={setEmail} 
//           value={email} 
//           autoCapitalize="none"
//         />
//         <Input 
//           placeholder="Password" 
//           secureTextEntry 
//           onChangeText={setPassword} 
//           value={password} 
//         />
//       </YStack>

//       <XStack space="$2">
//         <Button 
//           disabled={loading} 
//           onPress={signInWithEmail}
//           themeInverse
//         >
//           Sign In
//         </Button>
//         <Button 
//           disabled={loading} 
//           onPress={signUpWithEmail}
//         >
//           Sign Up
//         </Button>
//       </XStack>
//     </YStack>
//   );
// }
