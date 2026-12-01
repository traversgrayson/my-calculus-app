type ReferenceGuide = {
  title: string
  formula?: string
  example?: string
  steps: string[]
}

const fractionGuides: ReferenceGuide[] = [
  {
    title: 'Add fractions with the same denominator',
    formula: 'Add the numerators. Keep the denominator.',
    example: '2/7 + 3/7 = 5/7',
    steps: [
      'Check that both fractions have the same denominator.',
      'Add the numerators and write the sum over the original denominator.',
      'Simplify the fraction if the numerator and denominator share a factor.',
    ],
  },
  {
    title: 'Add or subtract fractions with different denominators',
    formula: 'Rename the fractions with a common denominator before adding or subtracting.',
    example: '1/3 + 1/4 = 4/12 + 3/12 = 7/12',
    steps: [
      'Find a common denominator, preferably the least common multiple of the denominators.',
      'For each fraction, multiply its numerator and denominator by the same number to reach the common denominator.',
      'Add or subtract the new numerators. Keep the common denominator.',
      'Simplify the answer, and change an improper fraction to a mixed number if helpful.',
    ],
  },
  {
    title: 'Subtract fractions with the same denominator',
    formula: 'Subtract the numerators. Keep the denominator.',
    example: '5/8 - 2/8 = 3/8',
    steps: [
      'Check that both fractions have the same denominator.',
      'Subtract the second numerator from the first and write the result over the original denominator.',
      'Simplify the fraction if possible.',
    ],
  },
  {
    title: 'Multiply fractions',
    formula: 'Numerator times numerator; denominator times denominator.',
    example: '2/3 × 3/5 = 6/15 = 2/5',
    steps: [
      'Multiply the numerators to get the new numerator.',
      'Multiply the denominators to get the new denominator.',
      'Simplify the fraction. You may cancel common factors before multiplying.',
    ],
  },
  {
    title: 'Divide fractions',
    formula:
      'Keep the first fraction, change division to multiplication, and flip the second fraction.',
    example: '3/4 ÷ 2/5 = 3/4 × 5/2 = 15/8 = 1 7/8',
    steps: [
      'Keep the first fraction as it is.',
      'Change the division sign to a multiplication sign.',
      'Flip the second fraction so its numerator and denominator switch places.',
      'Multiply the fractions and simplify. Do not divide by zero.',
    ],
  },
]

const multiplicationGuide: ReferenceGuide = {
  title: 'Multiply two-digit numbers',
  formula: 'Multiply by the ones digit, then the tens digit. Add the partial products.',
  example: '34 × 26: 34 × 6 = 204; 34 × 20 = 680; 204 + 680 = 884',
  steps: [
    'Write the numbers vertically, lining up the ones and tens places.',
    'Multiply the top number by the bottom ones digit. Start in the ones place; carry any extra tens to the next column.',
    'Write a zero in the ones place of the second row, because the next digit represents tens.',
    'Multiply the top number by the bottom tens digit, carrying when needed. Write this partial product in the second row.',
    'Add the two partial products. Check that the answer is close to an estimate.',
  ],
}

const divisionGuide: ReferenceGuide = {
  title: 'Divide using long division',
  formula: 'Repeat: divide, multiply, subtract, bring down.',
  example:
    '864 ÷ 24: 24 goes into 86 three times; bring down 4; 24 goes into 144 six times; quotient 36.',
  steps: [
    'Write the dividend under the division bar and the divisor outside it. Start with the leftmost part of the dividend that is at least as large as the divisor.',
    'Divide that part by the divisor. Write the whole-number quotient digit above the last digit you used.',
    'Multiply the divisor by that quotient digit and write the product below the part you divided.',
    'Subtract to find the remainder for this step.',
    'Bring down the next digit of the dividend beside the remainder.',
    'If the number you have is smaller than the divisor, write 0 in that quotient place and bring down the next digit.',
    'Repeat the divide, multiply, subtract, and bring down steps until there are no digits left to bring down.',
    'If the final remainder is not zero, write it as a remainder or continue with a decimal: add a decimal point to the quotient, then bring down zeros. Place the quotient decimal directly above the decimal in the dividend.',
    'Check: divisor times quotient, plus any remainder, should equal the dividend.',
  ],
}

const measurementGuides: ReferenceGuide[] = [
  {
    title: 'Find the area of a rectangle',
    formula: 'Area = length × width (A = l × w)',
    example: '8 cm × 3 cm = 24 cm²',
    steps: [
      'Measure or identify the length and width using the same unit.',
      'Multiply length by width.',
      'Write the answer in square units, such as cm² or ft².',
    ],
  },
  {
    title: 'Find the area of a triangle',
    formula: 'Area = (base × height) ÷ 2 (A = ½bh)',
    example: '(10 m × 6 m) ÷ 2 = 30 m²',
    steps: [
      'Identify the base and its perpendicular height. The height meets the base at a right angle.',
      'Multiply the base by the height.',
      'Divide the product by 2.',
      'Write the answer in square units.',
    ],
  },
  {
    title: 'Find the area of a parallelogram',
    formula: 'Area = base × perpendicular height (A = bh)',
    example: '9 cm × 4 cm = 36 cm²',
    steps: [
      'Identify the base and the perpendicular height, not the slanted side.',
      'Multiply the base by the height.',
      'Write the answer in square units.',
    ],
  },
  {
    title: 'Find the area of a circle',
    formula: 'Area = π × radius × radius (A = πr²)',
    example: 'π × 3 cm × 3 cm ≈ 28.26 cm² (using π ≈ 3.14)',
    steps: [
      'Find the radius, the distance from the center to the edge. If given the diameter, divide it by 2.',
      'Square the radius by multiplying it by itself.',
      'Multiply by π (use 3.14 if an estimate is requested).',
      'Write the answer in square units and round only as instructed.',
    ],
  },
  {
    title: 'Find the volume of a rectangular prism',
    formula: 'Volume = length × width × height (V = l × w × h)',
    example: '4 cm × 3 cm × 5 cm = 60 cm³',
    steps: [
      'Identify the length, width, and height using the same unit.',
      'Multiply length by width to find the area of the base.',
      'Multiply the base area by the height.',
      'Write the answer in cubic units, such as cm³ or ft³.',
    ],
  },
  {
    title: 'Find the volume of a cylinder',
    formula: 'Volume = π × radius × radius × height (V = πr²h)',
    example: 'π × 2 cm × 2 cm × 5 cm ≈ 62.8 cm³ (using π ≈ 3.14)',
    steps: [
      'Find the radius of the circular base. If given the diameter, divide it by 2.',
      'Square the radius, then multiply by π to find the base area.',
      'Multiply the base area by the cylinder height.',
      'Write the answer in cubic units and round only as instructed.',
    ],
  },
]

function GuideCard({ guide }: { guide: ReferenceGuide }) {
  return (
    <article className="rounded-lg border border-gray-200 p-5 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{guide.title}</h3>
      {guide.formula && (
        <p className="mt-2 font-medium text-gray-700 dark:text-gray-300">{guide.formula}</p>
      )}
      {guide.example && (
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          <span className="font-semibold text-gray-700 dark:text-gray-300">Example: </span>
          {guide.example}
        </p>
      )}
      <ol className="mt-3 list-decimal space-y-2 pl-5 text-gray-600 dark:text-gray-400">
        {guide.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </article>
  )
}

function GuideSection({ title, guides }: { title: string; guides: ReferenceGuide[] }) {
  return (
    <section className="mt-8">
      <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
        {title}
      </h2>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        {guides.map((guide) => (
          <GuideCard key={guide.title} guide={guide} />
        ))}
      </div>
    </section>
  )
}

export default function ReferenceSheets() {
  return (
    <div>
      <p className="text-gray-600 dark:text-gray-400">
        For mixed numbers, change them to improper fractions before calculating. Denominators cannot
        be zero. Follow each step in order, simplify fraction answers, and include the correct units
        for measurement problems.
      </p>
      <div>
        <GuideSection title="Fractions" guides={fractionGuides} />
        <GuideSection title="Multiplication" guides={[multiplicationGuide]} />
        <GuideSection title="Long division" guides={[divisionGuide]} />
        <GuideSection title="Area and volume" guides={measurementGuides} />
      </div>
    </div>
  )
}
