export const color = {
  green: {
    light: '#91CC22',
    main: '#77AE12',
    dark: '#689E03',
  },
  gray: {
    light: '#3f3f3f',
    main: '#2d2d2d',
    dark: '#1b1b1b',
  },
  flag: {
    orange: '#FFA500',
    green: '#32CD32',
    yellow: '#FFFF00',
    red: '#FF4500',
    blue: '#3D90D7',
  },
  background: '#2d2d2d',
  text: '#2d2d2d',
  icon: '#aaaaaa',
  white: '#FFFFFF',
  black: '#000000',
  success: '#45BC5E',
  error: '#D9163B',
  warning: '#FFC107',
  overlay: 'rgba(255, 255, 255, 0.2)',
  transparent: 'rgba(0, 0, 0, 0)',
}

export default {
  light: {
    text: color.text,
    background: color.white,
    tint: color.green.dark,
    tabIconDefault: color.icon,
    tabIconSelected: color.green.dark,
  },
  dark: {
    text: color.white,
    background: color.background,
    tint: color.green.main,
    tabIconDefault: color.icon,
    tabIconSelected: color.green.main,
  },
}
