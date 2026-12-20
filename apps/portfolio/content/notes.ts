export const notes = [
  ["When is 91% good enough?",
   "Imagine two coding systems that each get 91 out of 100 cases right. One flags all nine of its errors for review, alongside a handful of correct cases. The other assigns high confidence to all nine mistakes. Give me the first system.",
   "At Ascent we reached up to 91% CPT accuracy in testing. The example above is hypothetical. The question that number leaves open is what happens to the mistakes. Before expanding automation, I’d ask a coding lead to review a blind sample of the cases the system would let through. That’s where a reassuring dashboard can hide the most expensive errors.",
   "orthocode-ai"],
  ["The city that wins by 0.3 points",
   "Austin edges out Raleigh in the premium fitness example. My next dollar would go toward investigating the neighborhoods in each city. I’d want to know what competing studios charge, how full their evening classes are and what a suitable lease would cost.",
   "The model redistributes the weight of competition because it lacks comparable data. That keeps the arithmetic honest. It also raises a practical question. Would the person who assigned that weight still trust the ranking without it? I’d put the missing variable beside the winning city before anyone copies the result into a slide.",
   "market-entry-war-room"],
  ["The price of a second opinion",
   "A review queue costs money even when every reviewer gets the answer right. If reviewers spend ten minutes on an obvious case, someone with a genuinely ambiguous claim waits another ten minutes.",
   "I’d start by separating false approvals from false denials. Estimate the cost of each, then replay a week of cases at several thresholds. Put the hours of review beside the errors that slip through. If every acceptable threshold overwhelms the team, the next product decision is which cases to support at all.",
   "exception-engine"]
] as const;
