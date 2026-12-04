import { early } from './early.js'
import { memory } from './memory.js'
import { late } from './late.js'

export const units = [...early, ...memory, ...late]

export function lectureNumbers(lectures) {
  if (Array.isArray(lectures)) return lectures
  return lectures.split(',').flatMap(part => {
    const [first, last = first] = part.trim().split(/[–-]/).map(Number)
    return Array.from({ length: last - first + 1 }, (_, i) => first + i)
  })
}

export function lectureLabel(lectures) {
  if (!Array.isArray(lectures)) return lectures
  const first = lectures[0]
  const last = lectures.at(-1)
  return first === last ? String(first) : first + '–' + last
}

export const priority = {
  final: 'Post-midterm',
  carryover: 'Early cache topics',
  bridge: 'Pipeline refresher',
  foundation: 'Foundations',
}

export const items = [
  { id: 'snack', name: 'Berry snack', kind: 'food', icon: 'berry', cost: 8, description: 'One portion for your frog. Restores 26 fullness.' },
  { id: 'cricket', name: 'Cricket crunch', kind: 'food', icon: 'cricket', cost: 14, description: 'One portion for your frog. Restores 44 fullness.' },
  { id: 'flower', name: 'Water lily', kind: 'hat', icon: 'waterlily', cost: 24, description: 'A pink water lily that nestles on top of your frog’s head.' },
  { id: 'bow', name: 'Berry bow', kind: 'neck', icon: 'bow', cost: 34, description: 'A bright bow for a night at the pond.' },
  { id: 'cap', name: 'Mushroom cap', kind: 'hat', icon: 'mushroom', cost: 45, description: 'A red cap for woodland walks.' },
  { id: 'crown', name: 'Lily crown', kind: 'hat', icon: 'crown', cost: 70, description: 'A tiny golden crown for your study companion.' },
]

export const walks = [
  { name: 'Lilybank Path', icon: 'lily', steps: ['Follow the stepping stones.', 'Watch the lilies close for the night.', 'Head home with a pressed petal.'], stamp: 'Pressed petal' },
  { name: 'Firefly Bend', icon: 'lantern', steps: ['Walk along the cattails.', 'Pause where the fireflies blink.', 'Head home with a glowing lantern.'], stamp: 'Firefly lantern' },
  { name: 'Mushroom Grove', icon: 'mushroom', steps: ['Duck under the fern canopy.', 'Find the smallest mushroom in the grove.', 'Head home with a tiny woodland sketch.'], stamp: 'Mushroom sketch' },
]
