// // import { defaultConfig } from '@tamagui/config/v5'
// // import { createTamagui } from 'tamagui'

// // export const config = createTamagui(defaultConfig)

// // export default config

// // export type Conf = typeof config

// // declare module 'tamagui' {
// //   interface TamaguiCustomConfig extends Conf {}
// // }
// import { config as configV2 } from '@tamagui/config/v2'
// import { createTamagui } from 'tamagui'
// import { createAnimations } from '@tamagui/animations-react-native'

// const animations = createAnimations({
//   bouncy: { type: 'spring', damping: 10, mass: 0.9, stiffness: 100 },
//   lazy: { type: 'timing', duration: 300 },
//   quick: { type: 'spring', damping: 20, mass: 1, stiffness: 250 },
// })

// export const config = createTamagui({
//   ...configV2,
//   animations,
// })

// export default config
// export type Conf = typeof config
// declare module 'tamagui' {
//   interface TamaguiCustomConfig extends Conf {}
// }
import { config as configV3 } from '@tamagui/config/v3' 
import { createTamagui } from 'tamagui'
import { createAnimations } from '@tamagui/animations-react-native'

const animations = createAnimations({
  bouncy: {
    type: 'spring',
    damping: 10,
    mass: 0.9,
    stiffness: 100,
  },
  lazy: {
    type: 'timing',
    duration: 300,
  },
  quick: {
    type: 'spring',
    damping: 20,
    mass: 1,
    stiffness: 250,
  },
})

export const config = createTamagui({
  ...configV3, // We use the imported 'configV3' here instead of 'defaultConfig'
  animations,
})

export default config

export type Conf = typeof config

declare module 'tamagui' {
  interface TamaguiCustomConfig extends Conf {}
}
