export type FlashcardTopic =
  | 'fractions'
  | 'multiplication'
  | 'workkeys-level-3'
  | 'workkeys-level-4'
  | 'workkeys-level-5'
  | 'workkeys-level-6'
  | 'workkeys-level-7'
  | 'workkeys-test'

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
    title: 'Fractions, Decimals & Percents Warm-Up Flashcards',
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
        { question: 'What is 35% of 80?', answer: '28' },
        { question: 'What percent of 50 is 12?', answer: '24%' },
        { question: '18 is 30% of what number?', answer: '60' },
        {
          question: 'A $40 item is discounted by 25%. What is the sale price?',
          answer: '$30',
        },
        {
          question: 'A class has 30 students. If 40% are absent, how many are absent?',
          answer: '12 students',
        },
        { question: 'What is 12.5% of 72?', answer: '9' },
        { question: 'Write 1 1/4 as a decimal and a percent.', answer: '1.25 and 125%' },
        { question: 'Write 17/20 as a decimal and a percent.', answer: '0.85 and 85%' },
        { question: 'Increase 50 by 10%.', answer: '55' },
      ],
      [
        { question: 'What is 40% of 150?', answer: '60' },
        { question: '18 is what percent of 72?', answer: '25%' },
        { question: 'What is 25% of 96?', answer: '24' },
        { question: '45 is 75% of what number?', answer: '60' },
        {
          question: 'A $64 item is discounted by 12.5%. How much money is taken off?',
          answer: '$8',
        },
        {
          question: 'Write 0.375 as a fraction in simplest form and as a percent.',
          answer: '3/8 and 37.5%',
        },
        { question: 'Write 62.5% as a fraction and a decimal.', answer: '5/8 and 0.625' },
        {
          question: 'Write 1.6 as a fraction in simplest form and as a percent.',
          answer: '8/5 and 160%',
        },
        {
          question: 'A tank holds 80 liters and is 75% full. How much water is in it?',
          answer: '60 liters',
        },
        { question: 'Decrease 120 by 15%.', answer: '102' },
      ],
      [
        { question: 'What is 25% of 84?', answer: '21' },
        { question: 'What is 3/4 of 28?', answer: '21' },
        { question: 'Which is greater: 0.35 or 1/3?', answer: '0.35' },
        { question: 'Write 7/8 as a percent.', answer: '87.5%' },
        { question: 'Write 0.045 as a percent.', answer: '4.5%' },
        { question: 'What is 40% of 125?', answer: '50' },
        { question: 'Write 62.5% as a fraction in simplest form.', answer: '5/8' },
        { question: 'What fraction of 20 is 6?', answer: '3/10' },
        { question: 'Write 1.35 as a percent.', answer: '135%' },
        { question: 'What is 15% of 60?', answer: '9' },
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
    title: 'Multiplication & Long Division Warm-Up Flashcards',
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
        { question: '37 × 24 = ?', answer: '888' },
        {
          question: 'A classroom has 18 rows of 24 chairs. How many chairs are there?',
          answer: '432 chairs',
        },
        { question: 'What number multiplied by 16 equals 720?', answer: '45' },
        { question: '2,304 ÷ 16 = ?', answer: '144' },
        { question: '5,625 ÷ 25 = ?', answer: '225' },
        { question: '413 × 28 = ?', answer: '11,564' },
        { question: '4,752 ÷ 36 = ?', answer: '132' },
        {
          question: 'Estimate 298 × 41 by rounding each factor to the nearest ten.',
          answer: 'About 12,000 (300 × 40)',
        },
        { question: '2,539 ÷ 24 = ? Give the quotient and remainder.', answer: '105 R19' },
        {
          question: 'A baker packs 1,248 cookies equally into 24 boxes. How many go in each box?',
          answer: '52 cookies',
        },
      ],
      [
        { question: '306 × 47 = ?', answer: '14,382' },
        { question: '6,384 ÷ 28 = ?', answer: '228' },
        { question: '75 × 48 = ?', answer: '3,600' },
        { question: '4,105 ÷ 15 = ? Give the quotient and remainder.', answer: '273 R10' },
        { question: '3,726 ÷ 18 = ?', answer: '207' },
        {
          question: 'There are 26 packages with 35 pencils in each. How many pencils is that?',
          answer: '910 pencils',
        },
        { question: 'What number multiplied by 32 equals 2,048?', answer: '64' },
        {
          question: 'Estimate 507 × 19 by rounding each factor to the nearest ten.',
          answer: 'About 10,200 (510 × 20)',
        },
        { question: '2,819 ÷ 23 = ? Give the quotient and remainder.', answer: '122 R13' },
        { question: '64 × 125 = ?', answer: '8,000' },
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
  'workkeys-level-3': {
    title: 'WorkKeys Applied Math Level 3 Practice Flashcards',
    sets: [
      [
        { question: 'Write 3/8 as a decimal.', answer: '0.375' },
        { question: 'Write 0.65 as a fraction in simplest form.', answer: '13/20' },
        { question: 'How many minutes are in 3 hours and 20 minutes?', answer: '200 minutes' },
        { question: 'An item costs $6.75. How much change is due from $10?', answer: '$3.25' },
        { question: 'Three packages cost $2.40 each. What is the total cost?', answer: '$7.20' },
        { question: 'What is $4.50 + $2.35?', answer: '$6.85' },
        { question: 'Convert 75 minutes to hours and minutes.', answer: '1 hour 15 minutes' },
        {
          question: 'A customer buys items costing $18.40 and $7.60. What is the total?',
          answer: '$26',
        },
        { question: 'How many individual items are in 4.5 dozen?', answer: '54 items' },
        {
          question:
            'A customer pays with $50 for a purchase of $32.85. What change should they receive?',
          answer: '$17.15',
        },
      ],
    ],
  },
  'workkeys-level-4': {
    title: 'WorkKeys Applied Math Level 4 Practice Flashcards',
    sets: [
      [
        { question: 'Find the average of 12, 15, and 18.', answer: '15' },
        {
          question:
            'Two materials are mixed in a 3:2 ratio. If the total is 45 liters, how many liters are the first material?',
          answer: '27 liters',
        },
        { question: 'What is 1/4 + 3/8?', answer: '5/8' },
        { question: 'What is 3.75 + 0.68?', answer: '4.43' },
        { question: 'What is 2 1/2 multiplied by 4?', answer: '10' },
        {
          question: 'Four boxes hold 28 parts. At the same rate, how many parts fit in 10 boxes?',
          answer: '70 parts',
        },
        { question: 'Find the average of 64, 72, 80, and 84.', answer: '75' },
        { question: 'What is 2/3 of $45?', answer: '$30' },
        {
          question:
            'Five workers produce 100 units in a shift. At the same rate, how many units do 8 workers produce?',
          answer: '160 units',
        },
        { question: 'What is 1.2 multiplied by 2.5?', answer: '3' },
      ],
    ],
  },
  'workkeys-level-5': {
    title: 'WorkKeys Applied Math Level 5 Practice Flashcards',
    sets: [
      [
        {
          question:
            'A 12-ounce item costs $2.76 and a 20-ounce item costs $4.20. Which is the better buy per ounce?',
          answer: 'The 20-ounce item at $0.21 per ounce',
        },
        {
          question: 'Convert 11 pounds to kilograms using 2.2 pounds per kilogram.',
          answer: '5 kilograms',
        },
        { question: 'Convert 5 feet 9 inches to inches.', answer: '69 inches' },
        { question: 'Add 3 pounds 8 ounces and 2 pounds 12 ounces.', answer: '6 pounds 4 ounces' },
        {
          question:
            'A $120 coat is discounted by 25%, then $5 shipping is added. What is the total?',
          answer: '$95',
        },
        { question: 'Convert 4.5 kilometers to meters.', answer: '4,500 meters' },
        {
          question:
            'A trip takes 3 hours 45 minutes, then another 2 hours 35 minutes. What is the total travel time?',
          answer: '6 hours 20 minutes',
        },
        {
          question: 'A 2.5-meter strip is cut into 4 equal pieces. How long is each piece?',
          answer: '0.625 meters',
        },
        {
          question:
            'A pack of 8 markers costs $6.40. How much is saved compared with buying 8 markers at $0.90 each?',
          answer: '$0.80',
        },
        { question: 'How many quarts are in 2.5 gallons?', answer: '10 quarts' },
      ],
    ],
  },
  'workkeys-level-6': {
    title: 'WorkKeys Applied Math Level 6 Practice Flashcards',
    sets: [
      [
        {
          question:
            'An 18-by-12-foot work area has a 6-by-4-foot section removed. What is the remaining area?',
          answer: '192 square feet',
        },
        {
          question:
            'A 15-by-12-foot floor is covered at $2.50 per square foot. What is the material cost?',
          answer: '$450',
        },
        {
          question: 'A vehicle travels 150 miles in 2.5 hours. What is its average speed?',
          answer: '60 miles per hour',
        },
        { question: 'Convert 2.4 meters to centimeters.', answer: '240 centimeters' },
        {
          question:
            'A crew lays 300 feet of cable in 4.5 hours. What is the average rate, to the nearest tenth?',
          answer: '66.7 feet per hour',
        },
        {
          question: 'A triangular panel has a 14-foot base and a 9-foot height. What is its area?',
          answer: '63 square feet',
        },
        {
          question:
            'A circular garden has a 7-foot radius. What is its area using pi approximately equal to 3.14?',
          answer: '153.86 square feet',
        },
        {
          question:
            'A truck drives 4.5 kilometers in 15 minutes. What is its average speed in kilometers per hour?',
          answer: '18 kilometers per hour',
        },
        { question: 'Convert 3.2 gallons to quarts.', answer: '12.8 quarts' },
        {
          question:
            'A rectangular room is 24 feet by 18 feet. A 3-foot-wide border runs along all four walls. What is the area inside the border?',
          answer: '216 square feet',
        },
      ],
    ],
  },
  'workkeys-level-7': {
    title: 'WorkKeys Applied Math Level 7 Practice Flashcards',
    sets: [
      [
        {
          question: 'A rectangular container is 2.5 feet by 3 feet by 4 feet. What is its volume?',
          answer: '30 cubic feet',
        },
        {
          question:
            'A tank is 6 feet by 4 feet by 2 feet and is 3/4 full. How many cubic feet of water does it hold?',
          answer: '36 cubic feet',
        },
        {
          question:
            'A mixture uses two ingredients in a 2:5 ratio. If the total is 84 liters, how many liters are the first ingredient?',
          answer: '24 liters',
        },
        {
          question:
            'A 3/4-yard piece of fabric makes 2 garments. How much fabric is needed for 6 garments?',
          answer: '2 1/4 yards',
        },
        {
          question:
            'A rectangular prism has a volume of 240 cubic inches, a length of 8 inches, and a width of 5 inches. What is its height?',
          answer: '6 inches',
        },
        {
          question:
            'A recipe uses 2 1/4 cups of flour for 3 batches. How much flour is needed for 5 batches?',
          answer: '3 3/4 cups',
        },
        {
          question:
            'A cylinder has a radius of 3 feet and a height of 5 feet. Find its volume using pi approximately equal to 3.14.',
          answer: '141.3 cubic feet',
        },
        {
          question:
            'A box is 18 inches by 12 inches by 10 inches. What is its volume in cubic feet? (1 cubic foot = 1,728 cubic inches)',
          answer: '1.25 cubic feet',
        },
        {
          question:
            'A 5/8-gallon container is poured equally into 5 bottles. How much goes in each bottle?',
          answer: '1/8 gallon',
        },
        {
          question:
            'A storage bin is 4 feet long, 3 feet wide, and 2.5 feet high. If it is 80% full, how many cubic feet of material are inside?',
          answer: '24 cubic feet',
        },
      ],
    ],
  },
  'workkeys-test': {
    title: 'WorkKeys Applied Math Practice Test Review Flashcards',
    sets: [
      [
        { question: 'A $48 item is discounted by 15%. What is the sale price?', answer: '$40.80' },
        { question: 'A $80 purchase has 7.5% sales tax. What is the total cost?', answer: '$86' },
        {
          question: 'A worker earns $18.75 per hour. How much do they earn for 8 hours?',
          answer: '$150',
        },
        {
          question:
            'A salesperson earns 12% commission on $2,500 in sales. How much is the commission?',
          answer: '$300',
        },
        {
          question: 'A product costs $240 to make and sells for $318. What is the profit?',
          answer: '$78',
        },
        {
          question: 'A pack of 12 batteries costs $4.80. What is the cost per battery?',
          answer: '$0.40',
        },
        {
          question: 'A bill of $185 is paid monthly for 6 months. How much is paid altogether?',
          answer: '$1,110',
        },
        {
          question: '$56 is divided equally among 4 workers. How much does each worker receive?',
          answer: '$14',
        },
        {
          question: 'A $42,000 salary increases by 5%. What is the new salary?',
          answer: '$44,100',
        },
        {
          question:
            'A $92 bill gets an 18% tip and is split equally by 4 people. How much does each pay?',
          answer: '$27.14',
        },
      ],
      [
        { question: 'What is 15% of 60?', answer: '9' },
        { question: 'What is 35% of 80?', answer: '28' },
        { question: '18 is 30% of what number?', answer: '60' },
        {
          question:
            'A mixture uses red and blue paint in a 3:5 ratio. If there are 64 liters total, how many liters are red?',
          answer: '24 liters',
        },
        {
          question:
            'A vehicle travels 240 miles using 9 gallons of fuel. What is its fuel efficiency, to the nearest tenth?',
          answer: '26.7 miles per gallon',
        },
        {
          question:
            'A machine makes 12 parts in 7.5 minutes. At the same rate, how long will 48 parts take?',
          answer: '30 minutes',
        },
        { question: 'What is 2.5% of 160?', answer: '4' },
        { question: 'A $75 price is reduced by 20%. What is the new price?', answer: '$60' },
        {
          question:
            'A recipe for 10 servings uses 4 pounds of flour. How much flour is needed for 15 servings?',
          answer: '6 pounds',
        },
        {
          question: 'A team packs 240 boxes at 8 boxes per hour. How many hours will it take?',
          answer: '30 hours',
        },
      ],
      [
        {
          question: 'A rectangular floor is 12 feet by 8 feet. What is its area?',
          answer: '96 square feet',
        },
        {
          question:
            'A rectangular work area is 20 feet long and 14 feet wide. What is its perimeter?',
          answer: '68 feet',
        },
        {
          question:
            'A circular cover has a radius of 3 feet. What is its area using pi approximately equal to 3.14?',
          answer: '28.26 square feet',
        },
        {
          question: 'A triangular panel has a 10-inch base and an 8-inch height. What is its area?',
          answer: '40 square inches',
        },
        {
          question: 'A box is 5 inches long, 8 inches wide, and 2 inches high. What is its volume?',
          answer: '80 cubic inches',
        },
        {
          question: 'A storage bin is 4 feet by 3 feet by 2 feet. What is its volume?',
          answer: '24 cubic feet',
        },
        {
          question:
            'A 12-by-15-foot room is covered with 1-square-foot tiles. How many tiles are needed?',
          answer: '180 tiles',
        },
        {
          question:
            'On a map, 1 inch represents 4 miles. How far apart are two locations 3.5 inches apart on the map?',
          answer: '14 miles',
        },
        {
          question:
            'A rectangular lot is 30 feet by 20 feet. How much fencing is needed to enclose it?',
          answer: '100 feet',
        },
        {
          question: 'A 120-volt circuit carries 5 amps. What power does it use? (P = V x I)',
          answer: '600 watts',
        },
      ],
      [
        { question: 'How many minutes are in 3.5 hours?', answer: '210 minutes' },
        { question: 'Convert 2.4 miles to feet. (1 mile = 5,280 feet)', answer: '12,672 feet' },
        { question: 'Convert 5 feet 8 inches to inches.', answer: '68 inches' },
        {
          question: 'A 12-volt device draws 2.5 amps. What power does it use? (P = V x I)',
          answer: '30 watts',
        },
        { question: 'Convert 2.5 kilograms to grams.', answer: '2,500 grams' },
        {
          question: 'Convert 14 degrees F to Celsius using C = (F - 32) x 5/9.',
          answer: '-10 degrees C',
        },
        {
          question: 'Convert 20 degrees C to Fahrenheit using F = (9/5 x C) + 32.',
          answer: '68 degrees F',
        },
        {
          question:
            'A truck travels 180 miles at an average speed of 60 miles per hour. How long is the trip?',
          answer: '3 hours',
        },
        { question: 'How many minutes are in 2 hours and 25 minutes?', answer: '145 minutes' },
        {
          question:
            'A machine makes 18 parts every 12 minutes. At the same rate, how many parts does it make in 1 hour?',
          answer: '90 parts',
        },
      ],
    ],
  },
}
