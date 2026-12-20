export const audiences = {
  "ai-strategy": ["AI strategy","exception-engine","orthocode-ai","escalation-frontier","the-moat-test"],
  product: ["Product","orthocode-ai","tandem","market-entry-war-room","bill-buster"],
  strategy: ["Strategy","market-entry-war-room","narrative-vs-numbers","disrupt-this-business","the-moat-test"],
  finance: ["Finance","valuelens","catalog-underwriter","priced-in","narrative-vs-numbers"],
  engineering: ["Engineering","orthocode-ai","flycast","exception-engine","tandem"]
} as const;
export type Audience = keyof typeof audiences;
export const selected = ["orthocode-ai","market-entry-war-room","valuelens","exception-engine"];
export const experiments = ["flycast","ideology-inventory","wordle-solver"];

export const briefs: Record<string, {question:string; bet:string; design:string; test:string}> = {
  "orthocode-ai": {
    question:"Which charts are worth automating?",
    bet:"Radiology offered an easier starting point. At Ascent, I prioritized orthopedic and urology surgery because the work could apply across a larger part of the operation. The team cut coding time per chart tenfold and reached up to 91% CPT accuracy on about 500 test charts. Four U.S. providers used the product to process roughly 200 charts a day. Those figures belong to Ascent. This independent project has no claim to the same results.",
    design:"A reviewer needs to find the evidence for each code quickly. OrthoCode ties a proposal to its source page and checks CMS rules in code. A rules-only system struggles with varied clinical language. A model alone makes it harder to reproduce a policy check.",
    test:"Compare review time and missed errors on the same held-out cases, with and without page citations. Split results by procedure and chart complexity. A fast average can conceal expensive mistakes in a small group."
  },
  "market-entry-war-room": {
    question:"Would you sign a lease on a 0.3-point lead?",
    bet:"In the premium fitness example, Austin narrowly beat Raleigh. I would shortlist both cities and investigate competition before committing capital. The ranking lacks local competitor data.",
    design:"Convert public Census data into comparable percentiles, redistribute missing weights and perturb the remaining weights. Track how often the winner changes.",
    test:"Collect local rent quotes and competitor counts in both markets, then rerun the shortlist."
  },
  valuelens: {
    question:"What growth does the share price assume?",
    bet:"A single fair value hides the most useful disagreement. Start with the market price, solve for the assumptions it requires, then ask what the business would have to do to deliver them.",
    design:"Reconstruct cash flows from SEC filings and compare market-implied, consensus and fundamental views. Keep reported inputs separate from forecast judgments so a user can trace a surprising result back to its source.",
    test:"Reconcile cash flows against the original filings. Freeze the forecast date and evaluate ranges on later observations. A sound calculation can still rest on a poor forecast."
  },
  "exception-engine": {
    question:"Which cases deserve a human review?",
    bet:"A team can hit an automation target by sending fewer cases to people. That looks efficient until an incorrect approval or denial costs more than the time saved. I would set thresholds against those costs separately.",
    design:"Code handles the policy rules. The model answers narrow questions about facts. A threshold routes uncertain cases to reviewers. The lab contains 600 recorded assessments, which allow comparisons without calling a model again.",
    test:"Measure incorrect automatic decisions and review volume at each threshold on independently adjudicated cases. Check calibration before treating confidence as a probability."
  }
};

// The same questions introduce the directory, feature stories and detail pages.
export const questions: Record<string,string> = {
  "orthocode-ai":"Why automate the harder charts first?",
  "market-entry-war-room":"Would you sign a lease on a 0.3-point lead?",
  "exception-engine":"Should AI decide who gets a flight refund?",
  valuelens:"How fast must a company grow to justify its stock price?",
  "escalation-frontier":"When is a second AI opinion worth paying for?",
  tandem:"What happens when two coding agents disagree?",
  "narrative-vs-numbers":"Does management spend money on the things it calls priorities?",
  "catalog-underwriter":"How much would you pay for a song?",
  "bill-buster":"Which charges on a hospital bill deserve a second look?",
  "the-moat-test":"Could I build the part of a meeting assistant I actually pay for?",
  "priced-in":"How many customers would it take to justify an AI bet?",
  "disrupt-this-business":"Could you put your own company out of business?",
  flycast:"Can a fruit fly predict the future?",
  "ideology-inventory":"What does a left–right scale miss about your politics?",
  "wordle-solver":"Which five letters rule out the most guesses?"
};
