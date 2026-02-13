import {
  AIService,
  VocabRequest,
  VocabResponse,
  PresentationFeedbackRequest,
  PresentationFeedback,
} from './types';

const HAPPY_RESPONSE: VocabResponse = {
  content:
    "It sounds like you're describing a positive emotional state. Here are some more precise ways to capture that feeling:",
  suggestions: [
    {
      word: 'elated',
      partOfSpeech: 'adjective',
      explanation:
        'Describes an intense, almost overwhelming happiness. Stronger than "happy" and suggests a peak emotional moment.',
      examples: [
        'She was elated when she received the promotion.',
        'The team felt elated after winning the championship.',
      ],
    },
    {
      word: 'exhilarated',
      partOfSpeech: 'adjective',
      explanation:
        'Combines happiness with excitement and energy. Often used when the joy comes from an experience or achievement.',
      examples: [
        'I felt exhilarated after finishing my first marathon.',
        'The exhilarating view from the summit left us speechless.',
      ],
    },
    {
      word: 'gratified',
      partOfSpeech: 'adjective',
      explanation:
        'A quieter, deeper satisfaction. Implies your happiness comes from something meaningful being recognized or fulfilled.',
      examples: [
        "She was deeply gratified by the client's positive feedback.",
        'It was gratifying to see the project finally come together.',
      ],
    },
    {
      word: 'buoyant',
      partOfSpeech: 'adjective',
      explanation:
        'Suggests a light, uplifted mood — as if you\'re floating. Often used for a cheerful, optimistic disposition.',
      examples: [
        'He arrived at the meeting in a buoyant mood.',
        'Despite the setbacks, her spirits remained buoyant.',
      ],
    },
  ],
};

const SAD_RESPONSE: VocabResponse = {
  content:
    "You seem to be describing a low or heavy emotional state. Here are some words that might capture the nuance more precisely:",
  suggestions: [
    {
      word: 'melancholy',
      partOfSpeech: 'noun / adjective',
      explanation:
        'A gentle, reflective sadness — not dramatic, but lingering. Often associated with thoughtfulness or nostalgia.',
      examples: [
        'A sense of melancholy settled over her as she looked at old photos.',
        'The melancholy melody perfectly captured the mood of the evening.',
      ],
    },
    {
      word: 'disheartened',
      partOfSpeech: 'adjective',
      explanation:
        'Sadness mixed with lost motivation. You feel discouraged because something didn\'t go as hoped.',
      examples: [
        'He was disheartened by the lack of progress on the project.',
        "Don't feel disheartened — these things take time.",
      ],
    },
    {
      word: 'crestfallen',
      partOfSpeech: 'adjective',
      explanation:
        'Visibly disappointed and dejected. Implies the sadness is evident in your expression or demeanor.',
      examples: [
        'She looked crestfallen when she heard the news.',
        'The team was crestfallen after the unexpected defeat.',
      ],
    },
  ],
};

const ANGRY_RESPONSE: VocabResponse = {
  content:
    "It sounds like you're experiencing frustration or anger. Here are more precise terms to articulate that feeling:",
  suggestions: [
    {
      word: 'exasperated',
      partOfSpeech: 'adjective',
      explanation:
        'Frustrated to the point of losing patience. Implies repeated annoyance rather than sudden rage.',
      examples: [
        'She was exasperated by the constant delays in the approval process.',
        '"How many times do I have to explain this?" he asked, exasperated.',
      ],
    },
    {
      word: 'indignant',
      partOfSpeech: 'adjective',
      explanation:
        'Anger rooted in a sense of unfairness or injustice. You feel wronged, not just irritated.',
      examples: [
        'He was indignant about being blamed for something he didn\'t do.',
        'The employees felt indignant about the sudden policy change.',
      ],
    },
    {
      word: 'resentful',
      partOfSpeech: 'adjective',
      explanation:
        'A slow-burning, sustained anger. Often directed at a person or situation over time, not a momentary outburst.',
      examples: [
        'She grew resentful of the unequal workload distribution.',
        'Years of being overlooked had made him quietly resentful.',
      ],
    },
    {
      word: 'irate',
      partOfSpeech: 'adjective',
      explanation:
        'Extremely angry — more formal than "furious." Often used in professional or written contexts.',
      examples: [
        'The irate customer demanded to speak with a manager.',
        'He sent an irate email about the billing error.',
      ],
    },
  ],
};

const NERVOUS_RESPONSE: VocabResponse = {
  content:
    "You seem to be describing anxiety or nervousness. Here are words that capture different shades of that feeling:",
  suggestions: [
    {
      word: 'apprehensive',
      partOfSpeech: 'adjective',
      explanation:
        'Nervous about something that\'s about to happen. A mild, anticipatory anxiety rather than full-blown fear.',
      examples: [
        'She felt apprehensive about the upcoming performance review.',
        'I\'m apprehensive about flying for the first time.',
      ],
    },
    {
      word: 'uneasy',
      partOfSpeech: 'adjective',
      explanation:
        'A vague, hard-to-pinpoint discomfort. You sense something is off but can\'t quite articulate why.',
      examples: [
        'An uneasy feeling settled over the room during the announcement.',
        'He felt uneasy about the direction the project was taking.',
      ],
    },
    {
      word: 'on edge',
      partOfSpeech: 'phrase',
      explanation:
        'A state of heightened alertness mixed with nervousness. You feel tense and easily startled.',
      examples: [
        'The whole team has been on edge since the layoff rumors started.',
        'I\'ve been on edge all week waiting for the test results.',
      ],
    },
  ],
};

const TIRED_RESPONSE: VocabResponse = {
  content:
    "It sounds like you're describing fatigue — perhaps more mental than physical. Here are words that capture different types of exhaustion:",
  suggestions: [
    {
      word: 'drained',
      partOfSpeech: 'adjective',
      explanation:
        'Completely emptied of energy or emotional resources. Stronger than "tired" and implies the cause has been demanding.',
      examples: [
        'After back-to-back meetings all day, I felt completely drained.',
        'The emotional weight of the situation left her feeling drained.',
      ],
    },
    {
      word: 'burnt out',
      partOfSpeech: 'adjective',
      explanation:
        'Exhaustion caused by prolonged stress or overwork. Carries a clinical connotation — "burnout" is a recognized condition.',
      examples: [
        "I've been working 60-hour weeks and I'm completely burnt out.",
        'Many teachers report feeling burnt out by mid-semester.',
      ],
    },
    {
      word: 'depleted',
      partOfSpeech: 'adjective',
      explanation:
        'A more formal way to say "drained." Suggests resources (energy, patience, motivation) have been used up.',
      examples: [
        'By Friday, my mental reserves were completely depleted.',
        'She felt emotionally depleted after the difficult conversation.',
      ],
    },
    {
      word: 'lethargic',
      partOfSpeech: 'adjective',
      explanation:
        'A heavy, sluggish tiredness. You lack not just energy but motivation — everything feels like an effort.',
      examples: [
        'The gray weather made everyone feel lethargic.',
        'I\'ve been feeling lethargic all afternoon and can\'t focus.',
      ],
    },
  ],
};

const CONFUSED_RESPONSE: VocabResponse = {
  content:
    "You seem to be describing uncertainty or confusion. Here are words that capture different types of bewilderment:",
  suggestions: [
    {
      word: 'perplexed',
      partOfSpeech: 'adjective',
      explanation:
        'Confused in a thoughtful way — you\'re actively trying to make sense of something that doesn\'t add up.',
      examples: [
        'She was perplexed by the contradictory instructions.',
        'The perplexing results led the team to re-examine their approach.',
      ],
    },
    {
      word: 'bewildered',
      partOfSpeech: 'adjective',
      explanation:
        'Deeply confused, often overwhelmed. Stronger than "confused" — implies you feel lost.',
      examples: [
        'The new employee looked bewildered by the complex onboarding process.',
        'She stood bewildered at the unexpected turn of events.',
      ],
    },
    {
      word: 'ambivalent',
      partOfSpeech: 'adjective',
      explanation:
        'Not confused about facts, but torn between two feelings or options. You see merit in both sides.',
      examples: [
        'I feel ambivalent about accepting the job offer — it\'s exciting but risky.',
        'Many voters remain ambivalent about the proposed changes.',
      ],
    },
  ],
};

const DEFAULT_RESPONSE: VocabResponse = {
  content:
    "Let me suggest some vocabulary that might help you express that idea more precisely:",
  suggestions: [
    {
      word: 'articulate',
      partOfSpeech: 'verb / adjective',
      explanation:
        'As a verb: to express an idea clearly and effectively. As an adjective: describing someone who communicates well.',
      examples: [
        'She articulated her concerns about the timeline during the meeting.',
        'He\'s an articulate speaker who always gets his point across.',
      ],
    },
    {
      word: 'nuanced',
      partOfSpeech: 'adjective',
      explanation:
        'Having subtle distinctions or shades of meaning. Useful when you want to show complexity in your thinking.',
      examples: [
        'The report provided a nuanced analysis of the market trends.',
        'Her understanding of the issue is more nuanced than most.',
      ],
    },
    {
      word: 'convey',
      partOfSpeech: 'verb',
      explanation:
        'To communicate or express a meaning, feeling, or idea — often when the message is complex or subtle.',
      examples: [
        'The graph effectively conveys the growth trajectory.',
        'I\'m struggling to convey exactly what I mean.',
      ],
    },
  ],
};

export class MockAIService implements AIService {
  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async getVocabSuggestions(request: VocabRequest): Promise<VocabResponse> {
    await this.delay(600 + Math.random() * 600);

    const input = request.userMessage.toLowerCase();

    if (
      input.includes('happy') ||
      input.includes('excited') ||
      input.includes('good') ||
      input.includes('great') ||
      input.includes('joy')
    ) {
      return HAPPY_RESPONSE;
    }

    if (
      input.includes('sad') ||
      input.includes('down') ||
      input.includes('unhappy') ||
      input.includes('upset') ||
      input.includes('depressed')
    ) {
      return SAD_RESPONSE;
    }

    if (
      input.includes('angry') ||
      input.includes('frustrated') ||
      input.includes('annoyed') ||
      input.includes('mad') ||
      input.includes('furious')
    ) {
      return ANGRY_RESPONSE;
    }

    if (
      input.includes('nervous') ||
      input.includes('anxious') ||
      input.includes('worried') ||
      input.includes('scared') ||
      input.includes('afraid')
    ) {
      return NERVOUS_RESPONSE;
    }

    if (
      input.includes('tired') ||
      input.includes('exhausted') ||
      input.includes('fatigue') ||
      input.includes('sleepy') ||
      input.includes('worn out')
    ) {
      return TIRED_RESPONSE;
    }

    if (
      input.includes('confused') ||
      input.includes('unsure') ||
      input.includes('lost') ||
      input.includes('uncertain') ||
      input.includes('torn')
    ) {
      return CONFUSED_RESPONSE;
    }

    return DEFAULT_RESPONSE;
  }

  async getPresentationFeedback(
    request: PresentationFeedbackRequest
  ): Promise<PresentationFeedback> {
    await this.delay(800 + Math.random() * 800);

    const originalWords = request.originalText.split(/\s+/).length;
    const attemptWords = request.userAttempt.split(/\s+/).length;
    const coverage = Math.min(attemptWords / Math.max(originalWords, 1), 1);
    const score = Math.min(Math.round(5 + coverage * 4 + Math.random() * 1), 10);

    return {
      overallAssessment: `Your delivery of "${request.sectionTitle}" covers the key points${
        coverage > 0.7
          ? ' well. You maintained good coverage of the original content.'
          : coverage > 0.4
          ? ', but some important details were missed. Try to include more of the original points.'
          : '. However, a significant portion of the content was omitted. Try reviewing the original and practicing again.'
      } Your phrasing ${
        score >= 7
          ? 'is clear and professional.'
          : 'could benefit from more polished business language.'
      }`,
      score,
      phrasingSuggestions: [
        {
          original: 'I want to talk about',
          improved: 'I\'d like to draw your attention to',
          reason:
            'More formal and commanding. "Draw your attention to" signals importance and is standard in business presentations.',
        },
        {
          original: 'This is really important',
          improved: 'This represents a critical consideration',
          reason:
            'Avoids the casual intensifier "really." "Critical consideration" carries more weight in a professional context.',
        },
        {
          original: 'We need to do better',
          improved: 'There is significant room for improvement',
          reason:
            'Frames the message constructively rather than critically. More diplomatic and solution-oriented.',
        },
      ],
      businessEnglishTips: [
        'Use transition phrases like "Moving on to...", "Building on that point...", "To elaborate further..." to connect your sections smoothly.',
        'Replace vague quantifiers ("a lot", "many") with specific data or estimates when possible.',
        'End each section with a brief summary statement to reinforce your key message.',
      ],
      improvedVersion: `Here is a more polished version of this section:\n\n"${request.originalText
        .replace(/I want to/g, "I'd like to")
        .replace(/really important/g, 'of critical importance')
        .replace(/a lot of/g, 'significant')
        .replace(/We need to/g, 'It is essential that we')}"`,
    };
  }
}
