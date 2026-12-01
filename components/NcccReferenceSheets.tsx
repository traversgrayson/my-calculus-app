type ReferenceSheet = {
  title: string
  formula?: string
  steps: string[]
  example: string
}

const fractionSheets: ReferenceSheet[] = [
  {
    title: 'Add fractions',
    steps: [
      'Check whether the denominators are the same.',
      'If they are different, find a common denominator and rewrite each fraction as an equivalent fraction.',
      'Add the numerators and keep the denominator.',
      'Simplify the answer if possible.',
    ],
    example: '1/4 + 1/3 → 3/12 + 4/12 = 7/12',
  },
  {
    title: 'Subtract fractions',
    steps: [
      'Make the denominators the same, rewriting the fractions if needed.',
      'Subtract the numerators and keep the denominator.',
      'Simplify the answer if possible.',
    ],
    example: '3/4 - 1/6 → 9/12 - 2/12 = 7/12',
  },
  {
    title: 'Multiply fractions',
    steps: [
      'Multiply the numerators.',
      'Multiply the denominators.',
      'Simplify the fraction. You may cancel common factors before multiplying.',
    ],
    example: '2/3 × 3/5 = 6/15 = 2/5',
  },
  {
    title: 'Divide fractions',
    steps: [
      'Keep the first fraction.',
      'Change division to multiplication.',
      'Flip the second fraction (take its reciprocal), then multiply and simplify.',
    ],
    example: '3/4 ÷ 2/5 = 3/4 × 5/2 = 15/8 = 1 7/8',
  },
]

const arithmeticSheets: ReferenceSheet[] = [
  {
    title: 'Long division',
    steps: [
      'Divide the first digit or group of digits that is large enough; write that digit in the quotient.',
      'Multiply the quotient digit by the divisor and write the product underneath.',
      'Subtract, then bring down the next digit.',
      'Repeat until there are no digits left to bring down. The final remainder, if any, must be smaller than the divisor.',
    ],
    example: '847 ÷ 7: 7 goes into 8 once (remainder 1); bring down 4 to make 14, which gives 2 (remainder 0); bring down 7, which gives 1. The quotient is 121.',
  },
  {
    title: 'Multiply by a two-digit number',
    steps: [
      'Multiply the top number by the ones digit.',
      'Multiply the top number by the tens digit, keeping its place value (write a zero placeholder or shift one place left).',
      'Add the partial products.',
    ],
    example: '34 × 26: 34 × 6 = 204; 34 × 20 = 680; 204 + 680 = 884.',
  },
]

const geometrySheets: ReferenceSheet[] = [
  {
    title: 'Area of a rectangle',
    formula: 'A = length × width',
    steps: [
      'Measure the length and width in the same unit.',
      'Multiply length by width.',
      'Write the answer in square units.',
    ],
    example: 'Length 8 cm and width 3 cm: A = 8 × 3 = 24 cm².',
  },
  {
    title: 'Area of a triangle',
    formula: 'A = (base × height) ÷ 2',
    steps: [
      'Choose a base and its perpendicular height (the height meets the base at a right angle).',
      'Multiply the base by the height, then divide by 2.',
      'Write the answer in square units.',
    ],
    example: 'Base 10 cm and height 6 cm: A = (10 × 6) ÷ 2 = 30 cm².',
  },
  {
    title: 'Area of a parallelogram',
    formula: 'A = base × perpendicular height',
    steps: [
      'Use the length of a base and the perpendicular distance to the opposite base.',
      'Multiply base by height; do not use the slanted side as the height.',
      'Write the answer in square units.',
    ],
    example: 'Base 7 cm and height 4 cm: A = 7 × 4 = 28 cm².',
  },
  {
    title: 'Area of a circle',
    formula: 'A = πr²',
    steps: [
      'Find the radius, the distance from the center to the edge. If given the diameter, divide it by 2.',
      'Square the radius.',
      'Multiply by π. Keep the exact answer with π or use 3.14 for an estimate.',
      'Write the answer in square units.',
    ],
    example: 'Radius 3 cm: A = π × 3² = 9π cm² ≈ 28.27 cm².',
  },
  {
    title: 'Volume of a rectangular prism',
    formula: 'V = length × width × height',
    steps: [
      'Measure length, width, and height in the same unit.',
      'Multiply the three dimensions.',
      'Write the answer in cubic units.',
    ],
    example: 'Length 4 cm, width 3 cm, height 5 cm: V = 4 × 3 × 5 = 60 cm³.',
  },
  {
    title: 'Volume of a cylinder',
    formula: 'V = πr²h',
    steps: [
      'Find the radius of the circular base (halve the diameter if needed).',
      'Square the radius and multiply by π to find the base area.',
      'Multiply the base area by the cylinder height.',
      'Write the answer in cubic units; use 3.14 for an estimate if needed.',
    ],
    example: 'Radius 2 cm and height 7 cm: V = π × 2² × 7 = 28π cm³ ≈ 87.96 cm³.',
  },
]

function SheetGroup({ title, sheets }: { title: string; sheets: ReferenceSheet[] }) {
  return (
    <section className="mt-8 first:mt-0">
      <h3 className="text-xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
        {title}
      </h3>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        {sheets.map(({ title: sheetTitle, formula, steps, example }) => (
          <article
            key={sheetTitle}
            className="rounded-lg border border-gray-200 p-5 dark:border-gray-700"
          >
            <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              {sheetTitle}
            </h4>
            {formula && (
              <p className="mt-2 font-medium text-gray-700 dark:text-gray-300">
                Formula: {formula}
              </p>
            )}
            <ol className="mt-3 list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
              {steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <p className="mt-4 rounded-md bg-gray-50 p-3 text-gray-700 dark:bg-gray-800 dark:text-gray-300">
              <strong>Worked example:</strong> {example}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default function NcccReferenceSheets() {
  return (
    <div>
      <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
        Reference Sheets
      </h2>
      <p className="mt-2 text-gray-600 dark:text-gray-400">
        Follow the steps and worked examples to review core arithmetic, area, and volume skills.
      </p>
      <div className="mt-6">
        <SheetGroup title="Fractions" sheets={fractionSheets} />
        <SheetGroup title="Multiplication and division" sheets={arithmeticSheets} />
        <SheetGroup title="Area and volume" sheets={geometrySheets} />
      </div>
    </div>
  )
}
