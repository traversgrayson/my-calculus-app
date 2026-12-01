export type FlashcardTopic = 'fractions' | 'multiplication'

type Flashcard = {
  question: string
  answer: string
}

type FlashcardSet = Flashcard[]

type FlashcardDeck = {
  title: string
  sets: FlashcardSet[]
}

export const warmUpFlashcards: Record<FlashcardTopic, FlashcardDeck> = {
  fractions: {
    title: 'Fractions, Decimals, Percents',
    sets: [
      [
        { question: 'Write 3/4 as a decimal and a percent.', answer: '0.75 and 75%' },
        {
          question: 'Write 0.6 as a fraction in simplest form and as a percent.',
          answer: '3/5 and 60%',
        },
        {
          question: 'Write 25% as a fraction in simplest form and as a decimal.',
          answer: '1/4 and 0.25',
        },
        { question: 'Write 7/10 as a decimal and a percent.', answer: '0.7 and 70%' },
        {
          question: 'Write 0.125 as a fraction in simplest form and as a percent.',
          answer: '1/8 and 12.5%',
        },
        {
          question: 'Write 45% as a decimal and a fraction in simplest form.',
          answer: '0.45 and 9/20',
        },
        { question: 'What percent is 2/5?', answer: '40%' },
        {
          question: 'Write 0.08 as a fraction in simplest form and as a percent.',
          answer: '2/25 and 8%',
        },
        {
          question: 'Write 0.35 as a fraction in simplest form and as a percent.',
          answer: '7/20 and 35%',
        },
        { question: 'Write 3/8 as a decimal and a percent.', answer: '0.375 and 37.5%' },
      ],
      [
        {
          question: 'Write 0.9 as a fraction in simplest form and as a percent.',
          answer: '9/10 and 90%',
        },
        {
          question: 'Write 60% as a fraction in simplest form and as a decimal.',
          answer: '3/5 and 0.6',
        },
        {
          question: 'Write 0.04 as a fraction in simplest form and as a percent.',
          answer: '1/25 and 4%',
        },
        { question: 'Write 5/8 as a decimal and a percent.', answer: '0.625 and 62.5%' },
        {
          question: 'Write 0.72 as a fraction in simplest form and as a percent.',
          answer: '18/25 and 72%',
        },
        {
          question: 'Write 15% as a fraction in simplest form and as a decimal.',
          answer: '3/20 and 0.15',
        },
        { question: 'Write 1/5 as a decimal and a percent.', answer: '0.2 and 20%' },
        { question: 'Write 0.3 as a fraction and a percent.', answer: '3/10 and 30%' },
        {
          question: 'Write 125% as a fraction in simplest form and as a decimal.',
          answer: '5/4 and 1.25',
        },
        { question: 'Write 7/20 as a decimal and a percent.', answer: '0.35 and 35%' },
      ],
      [
        {
          question: 'Write 0.45 as a fraction in simplest form and as a percent.',
          answer: '9/20 and 45%',
        },
        {
          question: 'Write 2.5% as a fraction in simplest form and as a decimal.',
          answer: '1/40 and 0.025',
        },
        { question: 'Write 3/5 as a decimal and a percent.', answer: '0.6 and 60%' },
        {
          question: 'Write 0.875 as a fraction in simplest form and as a percent.',
          answer: '7/8 and 87.5%',
        },
        {
          question: 'Write 80% as a fraction in simplest form and as a decimal.',
          answer: '4/5 and 0.8',
        },
        { question: 'Write 11/25 as a decimal and a percent.', answer: '0.44 and 44%' },
        {
          question: 'Write 1.2 as a fraction in simplest form and as a percent.',
          answer: '6/5 and 120%',
        },
        {
          question: 'Write 0.02 as a fraction in simplest form and as a percent.',
          answer: '1/50 and 2%',
        },
        { question: 'Write 9/40 as a decimal and a percent.', answer: '0.225 and 22.5%' },
        {
          question: 'Write 135% as a fraction in simplest form and as a decimal.',
          answer: '27/20 and 1.35',
        },
      ],
      [
        { question: 'What is 15% of 60?', answer: '9' },
        { question: 'What is 25% of 84?', answer: '21' },
        { question: 'What is 3/4 of 28?', answer: '21' },
        { question: 'Which is greater: 0.35 or 1/3?', answer: '0.35' },
        { question: 'Write 7/8 as a percent.', answer: '87.5%' },
        { question: 'Write 0.045 as a percent.', answer: '4.5%' },
        { question: 'What is 40% of 125?', answer: '50' },
        { question: 'Write 62.5% as a fraction in simplest form.', answer: '5/8' },
        { question: 'What fraction of 20 is 6?', answer: '3/10' },
        { question: 'Write 1.35 as a percent.', answer: '135%' },
      ],
      [
        { question: 'What is 12% of 50?', answer: '6' },
        { question: 'What is 2/5 of 45?', answer: '18' },
        { question: 'Write 9/20 as a decimal and a percent.', answer: '0.45 and 45%' },
        { question: 'Write 0.375 as a fraction in simplest form.', answer: '3/8' },
        { question: 'What percent of 80 is 20?', answer: '25%' },
        { question: 'Which is smaller: 5/8 or 0.6?', answer: '0.6' },
        { question: 'What is 150% of 24?', answer: '36' },
        { question: 'Write 3/25 as a percent.', answer: '12%' },
        { question: 'What is 7.5% of 200?', answer: '15' },
        { question: 'Write 2.4 as a fraction in simplest form.', answer: '12/5' },
      ],
    ],
  },
  multiplication: {
    title: 'Multiplication and Long Division',
    sets: [
      [
        { question: '24 × 13 = ?', answer: '312' },
        { question: '36 × 7 = ?', answer: '252' },
        { question: '408 ÷ 6 = ?', answer: '68' },
        { question: '936 ÷ 9 = ?', answer: '104' },
        { question: '125 × 24 = ?', answer: '3,000' },
        { question: '847 ÷ 7 = ?', answer: '121' },
        { question: '48 × 25 = ?', answer: '1,200' },
        { question: '1,008 ÷ 12 = ?', answer: '84' },
        { question: '64 × 12 = ?', answer: '768' },
        { question: '756 ÷ 7 = ?', answer: '108' },
      ],
      [
        { question: '47 × 16 = ?', answer: '752' },
        { question: '82 × 9 = ?', answer: '738' },
        { question: '1,248 ÷ 8 = ?', answer: '156' },
        { question: '2,415 ÷ 5 = ?', answer: '483' },
        { question: '125 × 36 = ?', answer: '4,500' },
        { question: '1,764 ÷ 14 = ?', answer: '126' },
        { question: '93 × 24 = ?', answer: '2,232' },
        { question: '3,276 ÷ 12 = ?', answer: '273' },
        { question: '408 × 25 = ?', answer: '10,200' },
        { question: '4,536 ÷ 18 = ?', answer: '252' },
      ],
      [
        { question: '136 × 27 = ?', answer: '3,672' },
        { question: '84 × 35 = ?', answer: '2,940' },
        { question: '5,376 ÷ 24 = ?', answer: '224' },
        { question: '9,216 ÷ 32 = ?', answer: '288' },
        { question: '205 × 48 = ?', answer: '9,840' },
        { question: '7,452 ÷ 18 = ?', answer: '414' },
        { question: '318 × 16 = ?', answer: '5,088' },
        { question: '8,280 ÷ 45 = ?', answer: '184' },
        { question: '496 × 25 = ?', answer: '12,400' },
        { question: '15,120 ÷ 42 = ?', answer: '360' },
      ],
      [
        { question: 'What is 15 × 24?', answer: '360' },
        { question: 'What is 1,440 ÷ 16?', answer: '90' },
        { question: 'What number multiplied by 18 equals 486?', answer: '27' },
        { question: 'What is 72 × 35?', answer: '2,520' },
        { question: 'What is 2,184 ÷ 14?', answer: '156' },
        {
          question: 'A box holds 24 pencils. How many pencils are in 18 boxes?',
          answer: '432 pencils',
        },
        { question: 'What is 125 × 48?', answer: '6,000' },
        { question: 'What is 3,360 ÷ 24?', answer: '140' },
        { question: 'What is 96 × 17?', answer: '1,632' },
        { question: 'What is 5,040 ÷ 35?', answer: '144' },
      ],
      [
        { question: 'What is 38 × 26?', answer: '988' },
        { question: 'What is 4,536 ÷ 27?', answer: '168' },
        { question: 'What number multiplied by 32 equals 1,216?', answer: '38' },
        { question: 'What is 225 × 16?', answer: '3,600' },
        {
          question: 'A 936-page book is read over 12 days. How many pages per day?',
          answer: '78 pages',
        },
        { question: 'What is 84 × 125?', answer: '10,500' },
        { question: 'What is 6,552 ÷ 18?', answer: '364' },
        { question: 'What is 57 × 43?', answer: '2,451' },
        { question: 'What is 8,640 ÷ 36?', answer: '240' },
        { question: 'What is 305 × 28?', answer: '8,540' },
      ],
    ],
  },
}
