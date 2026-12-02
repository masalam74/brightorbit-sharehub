export type Person = {
  id: string;
  name: string;
  email: string;
  attended: boolean;
};
export type Workshop = {
  id: string;
  title: string;
  category: string;
  description: string;
  date: string;
  time: string;
  location: string;
  host: string;
  online?: { platform: string; endDate: string; timezone: string; dailyEndTime: string; agenda: { day: string; topic: string; details: string }[]; preparation: string };
  capacity: number;
  color: string;
  participants: Person[];
  resources: { id: string; title: string; url: string }[];
  feedback: { name: string; rating: number; comment: string }[];
};
export type Workspace = {
  workshops: Workshop[];
  events: { action: string; at: string }[];
};
export const uid = () => crypto.randomUUID();
const people = (names: string[], attended = 0): Person[] =>
  names.map((name, i) => ({
    id: `p-${i}`,
    name,
    email: `${name.toLowerCase().replaceAll(" ", ".")}@example.com`,
    attended: i < attended,
  }));
export function examples(): Workshop[] {
  return [
    {
      id: "creative",
      title: "Creative Thinking Lab",
      category: "DESIGN & CREATIVITY",
      description:
        "Turn everyday challenges into fresh ideas. A hands-on session in creative confidence, playful experiments, and better problem-solving.",
      date: "2026-12-04",
      time: "10:00",
      location: "The Studio · Helsinki",
      host: "Maya Chen",
      capacity: 24,
      color: "peach",
      participants: people(
        [
          "Alex Morgan",
          "Sam Rivera",
          "Jordan Lee",
          "Taylor Reed",
          "Priya Shah",
          "Noah Brooks",
          "Ava Patel",
          "Liam Chen",
        ],
        5,
      ),
      resources: [
        {
          id: "r1",
          title: "Creative thinking field guide",
          url: "https://www.designkit.org/methods.html",
        },
      ],
      feedback: [
        { name: "Alex", rating: 5, comment: "Loved the practical exercises!" },
      ],
    },
    {
      id: "pottery",
      title: "A Little Clay, A Lot of Joy",
      category: "ARTS & CRAFTS",
      description:
        "Slow down, get your hands messy, and shape your very first ceramic piece. All materials and a good cup of tea included.",
      date: "2026-12-08",
      time: "14:00",
      location: "Clay House · Helsinki",
      host: "Sofia Laine",
      capacity: 12,
      color: "sage",
      participants: people(
        [
          "Emma Wilson",
          "Oliver Kim",
          "Isla Brown",
          "Leo Davis",
          "Mia Garcia",
          "Finn White",
        ],
        0,
      ),
      resources: [],
      feedback: [],
    },
    {
      id: "sem-zoom",
      title: "SEM with SPSS & Amos: 3-Day Online Workshop",
      category: "RESEARCH & DATA ANALYSIS",
      description:
        "A three-day, hands-on online workshop in structural equation modeling (SEM). Prepare data in IBM SPSS Statistics, then build and evaluate confirmatory factor analysis and structural models in IBM SPSS Amos, live on Zoom.",
      date: "2026-12-14",
      time: "10:00",
      location: "Online · Zoom · 3 days",
      online: { platform: "Zoom", endDate: "2026-12-16", timezone: "Europe/Helsinki (UTC+2)", dailyEndTime: "13:00", agenda: [
        {day:"Day 1 · December 14",topic:"Foundations & data preparation",details:"SEM concepts, research hypotheses, missing data and screening in SPSS Statistics; draw your first path diagram in Amos."},
        {day:"Day 2 · December 15",topic:"Confirmatory factor analysis",details:"Specify a measurement model in Amos; discuss identification, model fit, reliability and convergent/discriminant validity."},
        {day:"Day 3 · December 16",topic:"Structural models & interpretation",details:"Estimate structural paths, explore bootstrapped indirect effects, interpret results and practice reporting with a synthetic dataset."}
      ], preparation:"For this example, participants bring a Windows computer with licensed IBM SPSS Statistics and IBM SPSS Amos installed, basic regression knowledge, Zoom, and headphones. Software licenses and a real meeting are not provided." },
      host: "Daniel Okafor",
      capacity: 20,
      color: "lavender",
      participants: people(
        ["Amelia Scott", "Ethan Moore", "Harper Jones", "Lucas Hill"],
        4,
      ),
      resources: [
        {
          id: "r2",
          title: "About IBM SPSS Amos",
          url: "https://www.ibm.com/products/structural-equation-modeling-sem",
        },
      ],
      feedback: [
        { name: "Harper", rating: 5, comment: "The CFA demonstration made the measurement model much clearer." },
        {
          name: "Lucas",
          rating: 4,
          comment: "Helpful SEM interpretation and reporting exercises.",
        },
      ],
    },
  ];
}
export const KEY = "brightorbit-sharehub-v1";
export const empty = (): Workspace => ({ workshops: [], events: [] });
export function load(): Workspace {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "null");
    if (
      v &&
      Array.isArray(v.workshops) &&
      Array.isArray(v.events) &&
      v.workshops.every(
        (w: Workshop) =>
          typeof w.id === "string" &&
          Array.isArray(w.participants) &&
          Array.isArray(w.resources) &&
          Array.isArray(w.feedback),
      )
    )
      return v;
  } catch {}
  return { workshops: examples(), events: [] };
}
export function stats(ws: Workshop[]) {
  const p = ws.flatMap((w) => w.participants),
    f = ws.flatMap((w) => w.feedback);
  return {
    workshops: ws.length,
    participants: p.length,
    attendance: p.length
      ? Math.round((p.filter((p) => p.attended).length / p.length) * 100)
      : 0,
    rating: f.length
      ? (f.reduce((s, f) => s + f.rating, 0) / f.length).toFixed(1)
      : "—",
  };
}
export function register(w: Workshop, name: string, email: string): Workshop {
  if (w.participants.length >= w.capacity)
    throw Error("This workshop is full.");
  if (w.participants.some((p) => p.email.toLowerCase() === email.toLowerCase()))
    throw Error("This email is already registered.");
  return {
    ...w,
    participants: [
      ...w.participants,
      { id: uid(), name, email, attended: false },
    ],
  };
}
