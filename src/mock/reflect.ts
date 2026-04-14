import type { LetterInput, Reflection } from '../types'

const CRISIS_KEYWORDS = [
  'suicide',
  'kill myself',
  'end it all',
  'hurt myself',
  "don't want to live",
  'self harm',
  'self-harm',
  'want to die',
]

const EMOTION_HINTS: { keywords: string[]; label: EmotionLabel }[] = [
  { keywords: ['miss', 'gone', 'lost', 'passed', 'died', 'grief', 'funeral'], label: 'grief' },
  { keywords: ['angry', 'hate', 'furious', 'resent', 'betrayed', 'rage'], label: 'anger' },
  { keywords: ['sorry', 'forgive', 'regret', 'guilty', 'ashamed', 'apologi'], label: 'remorse' },
  { keywords: ['love', 'loved', 'cared', 'adore', 'cherish'], label: 'love' },
  { keywords: ['afraid', 'scared', 'anxious', 'worried', 'terrified', 'fear'], label: 'fear' },
  { keywords: ['alone', 'lonely', 'abandoned', 'empty', 'isolated'], label: 'loneliness' },
  { keywords: ['tired', 'exhausted', "can't", 'struggle', 'overwhelm'], label: 'exhaustion' },
]

type EmotionLabel =
  | 'grief'
  | 'anger'
  | 'remorse'
  | 'love'
  | 'fear'
  | 'loneliness'
  | 'exhaustion'
  | 'tender'

function detectEmotion(text: string): EmotionLabel {
  const lower = text.toLowerCase()
  for (const hint of EMOTION_HINTS) {
    if (hint.keywords.some(k => lower.includes(k))) return hint.label
  }
  return 'tender'
}

function isCrisis(text: string): boolean {
  const lower = text.toLowerCase()
  return CRISIS_KEYWORDS.some(k => lower.includes(k))
}

const OPENERS: Record<EmotionLabel, string[]> = {
  grief: [
    "There's so much weight in what you're carrying — the kind of weight that doesn't lift in a single moment.",
    "Reading this, I can feel how much this person mattered to you. That kind of love leaves a lasting imprint.",
    "Loss has its own language, and you've found words for something most people leave unspoken.",
  ],
  anger: [
    "The anger in your words is real, and it makes sense. Anger often grows where something important was broken.",
    "What you're feeling isn't too much. Anger is sometimes the only language left when we've been unheard for too long.",
  ],
  remorse: [
    "What you've written carries so much compassion — and it's meaningful that you're offering it now.",
    "There's a tenderness in the way you hold yourself accountable here. That itself is a form of growth.",
  ],
  love: [
    "The love in your letter is unmistakable. Some feelings don't fade just because circumstances change.",
    "You write with such warmth. That love is still yours to hold, wherever they are now.",
  ],
  fear: [
    "It took courage to name those fears on the page. Fear often shrinks a little when we finally look at it directly.",
    "What you're afraid of matters. You don't have to minimize it to be heard in this space.",
  ],
  loneliness: [
    "Loneliness has a weight of its own. The fact that you reached for words at all is a kind of quiet bravery.",
    "You don't have to be alone in this moment, even if the letter itself stays unsent.",
  ],
  exhaustion: [
    "You sound so tired — the kind of tired that rest alone doesn't always fix.",
    "Carrying this for as long as you have takes something out of a person. It's okay to acknowledge that.",
  ],
  tender: [
    "Thank you for trusting this space with something so personal.",
    "What you've written here is honest, and that honesty deserves to be met gently.",
  ],
}

const QUESTIONS: Record<EmotionLabel, string[]> = {
  grief: [
    "If you could tell them one thing from where you stand now, what would feel most true?",
    "What part of them do you find yourself missing most today?",
  ],
  anger: [
    "What would it mean to set this anger down for a moment — not forgive, just set it down?",
    "Where in your life does this anger still feel like it's protecting you?",
  ],
  remorse: [
    "What would it feel like to offer yourself the same forgiveness you're reaching toward?",
    "If a friend told you this same story, what would you want them to hear?",
  ],
  love: [
    "What does it feel like to let that love exist without needing it returned?",
    "What part of this love do you want to keep, even now?",
  ],
  fear: [
    "What is this fear trying to protect you from?",
    "What would a small step toward safety look like, just for today?",
  ],
  loneliness: [
    "Who in your life — even distantly — feels like a warm place you could turn toward?",
    "What would it feel like to be gentle with yourself in this loneliness, instead of fighting it?",
  ],
  exhaustion: [
    "What is one small thing that used to feel like rest to you?",
    "If you had permission to put something down this week, what would it be?",
  ],
  tender: [
    "What are you hoping to feel by the end of this letter?",
    "What would it mean to let these words exist, even if they're never sent?",
  ],
}

const GROUNDING = [
  "Take your time. There's no rush here.",
  "Whatever you feel next is allowed.",
  "This space isn't going anywhere. Breathe.",
  "You don't have to have it figured out tonight.",
]

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function addressLine(recipient: string): string {
  const r = recipient.trim()
  if (!r) return ''
  return `Writing to ${r} takes a particular kind of courage.`
}

export async function reflect(input: LetterInput): Promise<Reflection> {
  await new Promise(res => setTimeout(res, 1100 + Math.random() * 800))

  if (isCrisis(input.letter)) {
    return {
      text: [
        "What you've written sounds really heavy, and I want to pause here with you for a moment.",
        "If you're having thoughts of hurting yourself, please reach out to someone you trust or a local crisis line. You don't have to carry this alone, and a real person can sit with you in a way this page cannot.",
        "Your words matter. You matter. Please take care of yourself tonight.",
      ].join('\n\n'),
    }
  }

  const emotion = detectEmotion(input.letter)
  const opener = pick(OPENERS[emotion])
  const address = addressLine(input.recipient)
  const question = pick(QUESTIONS[emotion])
  const grounding = pick(GROUNDING)

  const paragraphs: string[] = [opener]
  if (address) paragraphs.push(address)
  paragraphs.push(question)
  paragraphs.push(grounding)

  return { text: paragraphs.join('\n\n') }
}
