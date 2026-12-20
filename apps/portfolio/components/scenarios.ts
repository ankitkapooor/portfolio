export const cards = [
  {
    label: "Music", slug: "catalog-underwriter", title: "Catalog Underwriter",
    question: "Would you pay $1 million for one song?",
    setup: "You’d own the royalties forever. Next year they’ll pay $120,000 after costs. You want a 10% return.",
    choices: ["Buy", "Pass"], initial: 5
  },
  {
    label: "Words", slug: "wordle-solver", title: "Wordle Solver",
    question: "Would you waste a guess to guarantee a win?",
    setup: "Two guesses left. It’s FIGHT, LIGHT, NIGHT, RIGHT or SIGHT. Each guess reveals which letters appear. What do you play first?",
    choices: ["LIGHT", "SNARL"], initial: 0
  },
  {
    label: "AI", slug: "escalation-frontier", title: "The Escalation Frontier",
    question: "Would you hire the less accurate AI?",
    setup: "Two bots handle 100 bank requests each. You can check ten answers per bot before they go out. Which bot gets the job?",
    choices: ["97% accurate", "91% accurate"], initial: 10
  },
  {
    label: "Café", slug: "market-entry-war-room", title: "Market Entry War Room",
    question: "Would you open the fourth café on one block?",
    setup: "The station has 800 coffee buyers a day and three cafés. The park has 150 buyers and no café. Rent is identical. Where do you sign?",
    choices: ["Station", "Park"], initial: 25
  },
  {
    label: "Bill", slug: "bill-buster", title: "Bill Buster",
    question: "What’s hiding in this $1,605 hospital bill?",
    setup: "One visit. One X-ray. The math checks out, but one charge may be a duplicate. Which would you question?",
    choices: ["Room · $680", "Imaging · $420", "Supplies · $85"], initial: 0
  }
] as const;

export const words = ["FIGHT","LIGHT","NIGHT","RIGHT","SIGHT"];
export function wordClue(first:string, answer:string) {
  return [...first].filter(letter=>answer.includes(letter)).join("");
}
export function remaining(first:string, answer:string) {
  return words.filter(w=>wordClue(first,w)===wordClue(first,answer));
}

// Positions of actual errors in each model's fictional review queue, most uncertain first.
const queues = [[1,15,28],[1,2,3,4,5,6,7,8,10]];
export function misses(index:number, reviews:number) {
  return queues[index].filter(rank=>rank>reviews).length;
}
export const royalties = (decay:number) => 12000000/(10+decay);
export const coffees = (share:number) => 800*share/100;
