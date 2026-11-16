export type Article = {
  slug: string;
  title: string;
  category: "Traditions" | "The Sport" | "Plan Your Visit";
  published: string;
  description: string;
  image: { src: string; alt: string; width: number; height: number };
  sections: { id: string; title: string; paragraphs: string[] }[];
};

export const articles: Article[] = [
  {
    slug: "wai-kru",
    title: "Wai Kru and the Ritual That Opens Every Muay Thai Fight",
    category: "Traditions",
    published: "2026-11-03",
    description: "The bows, music and movements before the first bell are part of the fight. Here’s what to look for from your seat.",
    image: { src: "/media/wai-kru.webp", alt: "Muay Thai fighter bowing in the ring during the Wai Kru ritual", width: 1920, height: 1080 },
    sections: [
      { id: "the-meaning", title: "What the Wai Kru means", paragraphs: [
        "Before the gloves come up, the fighters take time to honour their teachers and the people who helped them reach the ring. Wai Kru is the act of paying respect to the teacher. You’ll see each fighter move around the ring and make a series of bows.",
        "Ram Muay is the dance that follows. Different gyms teach different movements, so watch how the two fighters perform it. One might stay low and move slowly while the other uses longer, more deliberate steps.",
      ] },
      { id: "headband", title: "The headband and armbands", paragraphs: [
        "During the ritual, look for the mongkol, a ceremonial headband. A member of the corner team removes it before the bout starts. Fighters may also wear braided armbands called pra jiad, which can stay on during the fight.",
      ] },
      { id: "music", title: "The ringside music", paragraphs: [
        "The music is called Sarama. Listen for the reed melody and the percussion that follows the ceremony into the rounds. Its tempo shifts with the pace of the fight.",
        "If you want to see the ritual clearly, take your seat before the opening bout. Stay in the spectator area when filming and give the fighters room to finish the ceremony.",
      ] },
    ],
  },
  {
    slug: "muay-thai-rules",
    title: "Muay Thai Rules Explained for First-Time Fight Fans",
    category: "The Sport",
    published: "2026-10-26",
    description: "Learn what counts as a clean strike, what happens in the clinch and how a bout can end.",
    image: { src: "/media/muay-thai-clinch.webp", alt: "Two Muay Thai fighters lock into a clinch during a stadium bout", width: 1920, height: 1080 },
    sections: [
      { id: "legal-techniques", title: "Legal strikes and clinch work", paragraphs: [
        "Muay Thai fighters can use punches, kicks, knees and elbows. They can also work from the clinch, where they fight for posture and position to land knees or off-balance their opponent. The referee steps in when the clinch stops producing action or a rule is broken.",
        "Holding the ropes to gain an advantage and striking an opponent after a break are fouls. Some sweeps are part of Muay Thai, while certain wrestling-style throws and trips are prohibited.",
      ] },
      { id: "scoring", title: "How judges score a round", paragraphs: [
        "Judges consider what a strike actually does. A clean body kick that moves an opponent can matter more than several punches that hit the guard. Watch whether the fighter lands in balance and is ready to defend immediately.",
        "In the clinch, notice who controls posture, lands effective knees or makes the other fighter lose their footing. Crowd noise can tell you when something exciting happened, while the officials score the action in the ring.",
      ] },
      { id: "results", title: "Knockouts, stoppages and decisions", paragraphs: [
        "A knockout ends the fight when a fighter cannot continue after the count. A referee or doctor can also stop a bout when a fighter cannot safely defend themselves. If both fighters finish the scheduled rounds, the judges’ scorecards decide the result.",
      ] },
    ],
  },
  {
    slug: "what-is-muay-thai",
    title: "What Is Muay Thai and What You Will See at a Live Fight",
    category: "The Sport",
    published: "2026-10-26",
    description: "A first-time spectator’s guide to the eight limbs, the pre-fight ritual and a night at the stadium.",
    image: { src: "/media/kick.webp", alt: "A Muay Thai fighter lands a high kick during a stadium bout", width: 1920, height: 1080 },
    sections: [
      { id: "eight-limbs", title: "The art of eight limbs", paragraphs: [
        "Muay Thai is Thailand’s national sport. Fighters use two fists, two elbows, two knees and two shins or feet to strike, which is where the name “art of eight limbs” comes from. The clinch adds another contest at close range, with each fighter trying to control balance and make room to strike.",
        "For your first bout, follow one fighter’s stance. Notice how a step or a change in distance sets up the next strike, and how the other fighter responds with a block, a counter or a clinch.",
      ] },
      { id: "fight-night", title: "What happens at a live fight", paragraphs: [
        "Before the first bell, fighters pay respect to their teachers with the Wai Kru and Ram Muay. Traditional Sarama music plays ringside. The card usually starts with earlier bouts and builds toward the headline matchups later in the evening.",
        "Bangla Boxing Stadium hosts live fights in Patong. Ringside seats put you nearer to the corners and ropes. The raised Stadium section gives you a broader view of the canvas.",
      ] },
      { id: "first-visit", title: "Your first visit to Bangla", paragraphs: [
        "The venue is behind Jungceylon, across from Banzaan Fresh Market. Doors open at 8:00 PM and the first bout starts at 9:00 PM. Bring your booking confirmation to the box office and give yourself time to settle in before the ritual.",
      ] },
    ],
  },
  {
    slug: "muay-thai-fights-tonight",
    title: "Muay Thai Fights Tonight in Phuket and How to Get In",
    category: "Plan Your Visit",
    published: "2026-10-17",
    description: "Planning your evening in Patong? Check arrival times, seating and what to bring to the box office.",
    image: { src: "/media/fight-tonight.webp", alt: "Two Muay Thai fighters face each other under the arena lights", width: 1920, height: 1080 },
    sections: [
      { id: "tonights-card", title: "Tonight’s fight card", paragraphs: [
        "Bangla Boxing Stadium lists fight nights seven days a week. The individual matchups change, so check the stadium’s ticket page or contact the box office for current availability. The venue is on Phang Muang Sai Kor Road, just behind Jungceylon in Patong.",
      ] },
      { id: "arrival", title: "Doors, first bout and arrival", paragraphs: [
        "Doors open at 8:00 PM Phuket time and the first fight starts at 9:00 PM. Arriving before the first bout gives you time to find your seat and catch the pre-fight ceremony. The main events take place later on the card, which usually runs until around midnight.",
        "If you expect to arrive late, contact the stadium before you leave. Keep your booking confirmation accessible on your phone so you can show it at the box office.",
      ] },
      { id: "seats", title: "Seats for a same-day booking", paragraphs: [
        "Choose Standard for a raised view of the ring or VIP for a place close to the ropes. Both options cover the full card. For a same-day visit, check availability before setting out, especially during Phuket’s busiest months.",
      ] },
    ],
  },
  {
    slug: "muay-thai-family",
    title: "Muay Thai with the Family at a Phuket Boxing Stadium",
    category: "Plan Your Visit",
    published: "2026-10-17",
    description: "Plan the seating, arrival and finish time for a family visit to a live fight night in Phuket.",
    image: { src: "/media/family-night.webp", alt: "A father and son watch a Muay Thai event from the stands", width: 1920, height: 1080 },
    sections: [
      { id: "seating", title: "Seating for families", paragraphs: [
        "The elevated Stadium section gives families a wider view of the ring and keeps young spectators farther from the immediate action. Ask the stadium about current child ticket arrangements before booking, especially if you want everyone seated together.",
        "A live stadium can be loud. If your child is sensitive to sound, bring hearing protection and plan a short break away from the crowd if they need one.",
      ] },
      { id: "timing", title: "Timing a family visit", paragraphs: [
        "Doors open at 8:00 PM and the first bout is at 9:00 PM. Since the complete card can run late, decide ahead of time how many bouts you want to watch and how you’ll get back to your accommodation.",
        "Early arrival makes it easier to find your seats before the arena fills. Explain the Wai Kru to children before it starts so they know why fighters bow and move around the ring.",
      ] },
      { id: "what-to-bring", title: "What to bring", paragraphs: [
        "Wear light clothing for the covered, open-air venue. Keep the booking confirmation handy and allow extra time if you’re walking from a nearby hotel with young children.",
      ] },
    ],
  },
  {
    slug: "muay-thai-cost",
    title: "Muay Thai Cost in Phuket for a Night at the Stadium",
    category: "Plan Your Visit",
    published: "2026-10-06",
    description: "Compare ticket prices and plan what you might spend on transport, drinks and snacks.",
    image: { src: "/media/wide.webp", alt: "Spectators fill the raised stands around the ring at Bangla Boxing Stadium", width: 1920, height: 1080 },
    sections: [
      { id: "admission", title: "Ticket prices at Bangla", paragraphs: [
        "The stadium’s ticket page lists Standard Stadium seats at ฿1,600 per person and VIP Ringside seats at ฿2,000 per person. Each ticket covers the full fight card. Check the live ticket page for your chosen date before you pay.",
        "Standard gives you the wider angle from the stands. Choose VIP if being close to the ropes is worth the additional ฿400 per person to you.",
      ] },
      { id: "travel", title: "Travel to the stadium", paragraphs: [
        "The venue is a short walk from Jungceylon and Banzaan Fresh Market. If you’re staying outside central Patong, check the round-trip cost of a taxi or tuk-tuk and how you will get back after the last bout.",
      ] },
      { id: "extras", title: "Drinks, snacks and time", paragraphs: [
        "The venue sells drinks and snacks separately. Budget for them alongside tickets and transport, and leave time to arrive before the first fight if you want to watch the card from the opening ceremony.",
      ] },
    ],
  },
  {
    slug: "bangla-stadium-patong",
    title: "Bangla Stadium Patong Muay Thai Fights and Tickets",
    category: "Plan Your Visit",
    published: "2026-05-26",
    description: "How to choose your seat at Bangla Boxing Stadium, from the raised stands to the edge of the canvas.",
    image: { src: "/media/stadium-interior.webp", alt: "Bangla Boxing Stadium interior showing the ring and tiered seating", width: 1920, height: 1280 },
    sections: [
      { id: "standard", title: "Standard seats in the stands", paragraphs: [
        "The raised Stadium section gives you a broad view of the canvas. From there you can follow a fighter’s footwork, see how they use the corners and take in the atmosphere across the arena. It’s also the lower-priced of the two ticket types.",
      ] },
      { id: "vip", title: "VIP seats at ringside", paragraphs: [
        "Ringside puts you close to the ropes and corners. You can hear instructions between rounds and see the exchanges at close range. Choose this section if proximity matters more to you than a wide overhead view.",
      ] },
      { id: "planning", title: "Before you book", paragraphs: [
        "Both tickets are for the same fight card, so base the choice on the view you want. The current ticket page lists ฿1,600 for Stadium and ฿2,000 for Ringside. Confirm current availability with the stadium if you are visiting with a group.",
        "The arena is behind Jungceylon, across from Banzaan Fresh Market. Arrive before the 9:00 PM start to find your seat and see the Wai Kru ceremony.",
      ] },
    ],
  },
];

const articleDate = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatArticleDate(date: string) {
  return articleDate.format(new Date(date));
}

export function articlePath(slug: string) {
  return `/blog/${slug}/`;
}
