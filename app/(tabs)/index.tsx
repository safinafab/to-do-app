// import { ExternalLink } from '@tamagui/lucide-icons-2'
// import { Anchor, H2, Paragraph, XStack, YStack } from 'tamagui'
// import { ToastControl } from 'components/CurrentToast'
// import { Link } from 'expo-router'

// export default function TabOneScreen() {
//   return (
//     <YStack flex={1} items="center" gap="$8" px="$10" pt="$5" bg="$background">
//       <H2>MY APP</H2>

//       <ToastControl />

//       <XStack
//         items="center"
//         justify="center"
//         flexWrap="wrap"
//         gap="$1"
//         position="absolute"
//         b="$8"
//       >
//         <Paragraph fontSize="$5">Add</Paragraph>

//         <Paragraph fontSize="$5" px="$2" py="$1" color="$blue10" bg="$blue5">
//           tamagui.config.ts
//         </Paragraph>

//         <Paragraph fontSize="$5">to root and follow the</Paragraph>

//         <XStack
//           items="center"
//           gap="$1.5"
//           px="$2"
//           py="$1"
//           rounded="$3"
//           bg="$green5"
//           hoverStyle={{ bg: '$green6' }}
//           pressStyle={{ bg: '$green4' }}
//         >
//           <Anchor
//             href="https://tamagui.dev/docs/core/configuration"
//             textDecorationLine="none"
//             color="$green10"
//             fontSize="$5"
//           >
//             Configuration guide
//           </Anchor>
//           <ExternalLink size="$1" color="$green10" />
//         </XStack>

//         <Paragraph fontSize="$5" >
//           to configure your themes and tokens.
//         </Paragraph>
//       </XStack>
//       <Link href="/about" asChild>
//           <Paragraph color="$blue10" fontSize="$6" fontWeight="bold" hoverStyle={{ bg: '$green6' }}
//           pressStyle={{ bg: '$green4' }} cursor="pointer">
//             Learn more about this app →
//           </Paragraph>
//        </Link>
//     </YStack>
//   )
// }
// import React, { useState } from 'react'
//------------------------
// import {TamaguiProvider, Button, H2, Input, XStack, YStack, Paragraph, Checkbox, ListItem } from 'tamagui'
// import { Check as CheckIcon, Trash as TrashIcon } from '@tamagui/lucide-icons-2'
// // import config from '../../tamagui.config' 
// import React, { useState, useEffect } from 'react' // 1. Import useEffect
// import AsyncStorage from '@react-native-async-storage/async-storage' // 2. Import Storage
// // ... your other Tamagui imports
// import { TodoItem } from '../../components/TodoItem'


// export default function TodoApp() {
//   // 1. STATE: 'task' stores what you are typing, 'todos' is the list of tasks
//   const [task, setTask] = useState('')
//   const [todos, setTodos] = useState<{ id: number; text: string; done: boolean }[]>([])


//   // --- STEP A: LOAD DATA ON START ---
//   useEffect(() => {
//     const loadTodos = async () => {
//       try {
//         const savedTodos = await AsyncStorage.getItem('@my_todos')
//         if (savedTodos !== null) {
//           setTodos(JSON.parse(savedTodos))
//         }
//       } catch (e) {
//         console.error("Failed to load tasks.")
//       }
//     }
//     loadTodos()
//   }, []) // Empty array [] means "run only once when app opens"

//   // --- STEP B: SAVE DATA WHEN TODOS CHANGE ---
//   useEffect(() => {
//     const saveTodos = async () => {
//       try {
//         await AsyncStorage.setItem('@my_todos', JSON.stringify(todos))
//       } catch (e) {
//         console.error("Failed to save tasks.")
//       }
//     }
//     saveTodos()
//   }, [todos]) // Runs every time the 'todos' state changes

//   const addTodo = () => {
//     if (task.trim()) {
//       setTodos([...todos, { id: Date.now(), text: task, done: false }])
//       setTask('') // Clear the input after adding
//     }
//   }

//   const toggleTodo = (id: number) => {
//     setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t))
//   }

//   const deleteTodo = (id: number) => {
//     setTodos(todos.filter(t => t.id !== id))
//   }

//   return (
//     // <TamaguiProvider config={config}>
//     <YStack f={1} minHeight="100%" p="$5" gap="$4" bg="$background">
//       <H2 ta="center">My Tasks</H2>

//       {/* INPUT AREA */}
//       <XStack gap="$2">
//         <Input 
//           f={1} 
//           placeholder="Enter your to do task" 
//           value={task} 
//           onChangeText={setTask} // Updates 'task' state as you type
//         />
//         <Button onPress={addTodo}>Add</Button>
//       </XStack>

//       {/* THE LIST */}
//       <YStack gap="$2">
//        {todos.map((item) => (
//           <TodoItem 
//             key={item.id} 
//             item={item} 
//             onToggle={toggleTodo} 
//             onDelete={deleteTodo} 
//           />
//         ))}

//       </YStack>
//     </YStack>
//     // </TamaguiProvider>
//   )
// }

import { TamaguiProvider, Button, H2, Input, XStack, YStack, Paragraph } from 'tamagui'
import { MoreHorizontal } from '@tamagui/lucide-icons-2' // Using a "more" icon
import { Sheet } from '@tamagui/sheet' // 1. Import Sheet
// import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import React, { useState, useEffect } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { TodoItem } from '../../components/TodoItem'
import config from '../../tamagui.config'
// import { z } from 'zod'
 

export default function TodoApp() {
  const [task, setTask] = useState('')
  const [todos, setTodos] = useState<{ id: number; text: string; done: boolean }[]>([])
  
  // --- NEW STATE FOR SHEET ---
  const [open, setOpen] = useState(false)
  const [selectedTodo, setSelectedTodo] = useState<{ id: number; text: string } | null>(null)

  // const TaskNameSchema = z.string().min(3, "Task must be at least 3 characters!")

  // ... (Your existing useEffects for Load/Save stay exactly the same)
    // --- STEP A: LOAD DATA ON START ---
  useEffect(() => {
    const loadTodos = async () => {
      try {
        const savedTodos = await AsyncStorage.getItem('@my_todos')
        if (savedTodos !== null) {
          setTodos(JSON.parse(savedTodos))
        }
      } catch (e) {
        console.error("Failed to load tasks.")
      }
    }
    loadTodos()
  }, []) // Empty array [] means "run only once when app opens"

  // --- STEP B: SAVE DATA WHEN TODOS CHANGE ---
  useEffect(() => {
    const saveTodos = async () => {
      try {
        await AsyncStorage.setItem('@my_todos', JSON.stringify(todos))
      } catch (e) {
        console.error("Failed to save tasks.")
      }
    }
    saveTodos()
  }, [todos]) // Runs every time the 'todos' state changes


  const addTodo = () => {
    if (task.trim()) {
      setTodos([...todos, { id: Date.now(), text: task, done: false }])
      setTask('')
    }
  }

//   const addTodo = () => {
//   // Check the 'task' state against our rules
//   const result = TaskNameSchema.safeParse(task)

//   if (!result.success) {
//     // If it fails, show the specific error message
//     alert(result.error.issues[0].message)
//     return
//   }

//   // If it passes, result.data is the clean string
//   const newTodo = {
//     id: Date.now().toString(),
//     text: result.data,
//     done: false
//   }

//   setTodos([...todos, newTodo])
//   setTask("") // Clear input
// }


  // Function to trigger the sheet
  const handleOpenSheet = (todo: { id: number; text: string }) => {
    setSelectedTodo(todo)
    setOpen(true)
  }

  // const queryClient = new QueryClient();

  return (
    // <QueryClientProvider client={queryClient}></QueryClientProvider>
    // <TamaguiProvider config={config}>
    <YStack f={1} minHeight="100%" p="$5" gap="$4" bg="$background">
      <H2 ta="center">My Tasks</H2>

      <XStack gap="$2">
        <Input f={1} placeholder="Enter your to do task" value={task} onChangeText={setTask} />
        <Button onPress={addTodo}>Add</Button>
      </XStack>

      <YStack gap="$2">
       {todos.map((item) => (
          <XStack key={item.id} ai="center" gap="$2" w="100%">
            <XStack f={1}>
            <TodoItem 
              item={item} 
              onToggle={(id) => setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t))} 
              onDelete={(id) => setTodos(todos.filter(t => t.id !== id))} 
            />
            </XStack>
            {/* 2. BUTTON TO OPEN SHEET */}
            <Button 
              size="$3" 
              chromeless 
              icon={MoreHorizontal} 
              onPress={() => handleOpenSheet(item)} 
              br="$10"
            />
          </XStack>
        ))}
      </YStack>

      {/* 3. THE SHEET COMPONENT */}
      <Sheet
        modal
        open={open}
        onOpenChange={setOpen}
        snapPoints={[40]} // Opens to 30% of screen height
        dismissOnSnapToBottom
        animation="bouncy"
        zIndex={100_000}
      >
        {/* <Sheet.Overlay />
         */}
         <Sheet.Overlay 
          animation="lazy" 
          enterStyle={{ opacity: 0.5 }} 
          exitStyle={{ opacity: 0 }} 
          bg="rgba(0,0,0,0.5)" // Adds a nice dimming effect
        />
        <Sheet.Handle />
        <Sheet.Frame p="$4" gap="$4" bg="$background">
          <H2 size="$6">Task Options</H2>
          {/* <Paragraph>Selected: {selectedTodo?.text}</Paragraph> */}
          <Paragraph theme="alt2">Editing: {selectedTodo?.text}</Paragraph>
          
          <Button 
            theme="red" 
            onPress={() => {
              if (selectedTodo) {
                setTodos(todos.filter(t => t.id !== selectedTodo.id))
                setOpen(false)
              }
            }}
          >
            Delete Task
          </Button>

          <Button onPress={() => setOpen(false)} color="$white10">Cancel</Button>
        </Sheet.Frame>
      </Sheet>
    </YStack>
    // </TamaguiProvider>
  )
}

