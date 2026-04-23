// import React from 'react'
import { XStack, Paragraph, Checkbox } from 'tamagui'
import { Check as CheckIcon, Trash as TrashIcon } from '@tamagui/lucide-icons-2'

// This defines what data the component needs to work
interface TodoItemProps {
  item: { id: number; text: string; done: boolean };
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

export function TodoItem({ item, onToggle, onDelete }: TodoItemProps) {
  console.log("I am rendering!")
  return (
    <XStack ai="center" p="$3" px="$4" br={100} bg="$backgroundHover" gap="$3" w="100%">
      <Checkbox 
        checked={item.done} 
        onCheckedChange={() => onToggle(item.id)}
      >
        <Checkbox.Indicator><CheckIcon color="$red10" size={16}/></Checkbox.Indicator>
      </Checkbox>
      
      <Paragraph f={1} style={{ textDecorationLine: item.done ? 'line-through' : 'none' }}>
        {item.text}
      </Paragraph>

      <XStack onPress={() => onDelete(item.id)} p="$1">
        <TrashIcon size={18} color="$red10" />
      </XStack>
    </XStack>
  )
}
