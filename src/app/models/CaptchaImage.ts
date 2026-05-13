// Step 1: Array of image names
const imageNames = [
  'jery1.jpeg', 'jery2.jpeg', 'jery3.jpeg', 'jery4.jpeg',
  'jery5.jpeg', 'jery6.jpeg', 'jery7.jpeg', 'jery8.jpeg',
  'tom1.jpeg', 'tom2.jpeg', 'tom3.jpeg', 'tom4.jpeg',
  'tom5.jpeg', 'tom6.jpeg', 'tom7.jpeg', 'tom8.jpeg'
];

export interface CaptchaImage {
  url: string;
  type: 'jerry' | 'tom';
  selected: boolean;
 
}

export function getRandomImages(length: number = 9): CaptchaImage[] {
  const shuffled = [...imageNames].sort(() => Math.random() - 0.5);

  const selected = shuffled.slice(0, length);

  return selected.map(name => ({
    url: name,
    type: name.startsWith('jery') ? 'jerry' : 'tom',
    selected: false
  }));
}
