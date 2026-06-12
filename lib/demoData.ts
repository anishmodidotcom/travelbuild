export type Vibe = "Foodie" | "Culture" | "Chill" | "Packed";
export type Who = "Solo" | "Couple" | "Family" | "With parents";
export type Where = "Paris" | "Tokyo" | "Bali" | "Dubai";

export type WhoTag = Partial<Record<Who, string>>;

export type Block = {
  time: string;
  title: string;
  desc: string;
  why: string;
  whoTag?: WhoTag;
};

export type DayPlan = {
  blocks: Block[];
  buddy: string;
};

export const demoData: Record<Vibe, DayPlan> = {
  Foodie: {
    blocks: [
      {
        time: "9:00 AM",
        title: "Slow breakfast at a local market",
        desc: "Start where the locals eat, not the hotel buffet. Fresh, cheap, and full of color.",
        why: "You came to taste the place, so we open with food.",
        whoTag: {
          Family: "Kid friendly stalls marked",
          "With parents": "Seating and easy walking picked",
        },
      },
      {
        time: "1:00 PM",
        title: "Hands on food walk",
        desc: "Three small bites across one neighborhood, with a veg friendly route built in.",
        why: "You like discovering flavors, not just eating meals.",
        whoTag: {
          "With parents": "Veg and Jain options confirmed",
        },
      },
      {
        time: "8:00 PM",
        title: "Dinner at a spot locals book",
        desc: "A warm, well loved table with a couple of standout dishes we will tell you to order.",
        why: "We saved the best meal for when your day slows down.",
      },
    ],
    buddy:
      "It is 12:40 and you are near the food street. Skip the first three stalls, the fourth has the line worth joining. Veg options are on the right.",
  },
  Culture: {
    blocks: [
      {
        time: "9:30 AM",
        title: "The landmark, before the crowds",
        desc: "The one sight you must see, timed so you actually enjoy it instead of fighting selfie sticks.",
        why: "You value the real thing, so we protect the moment.",
        whoTag: {
          "With parents": "Wheelchair and rest stops mapped",
          Family: "Short attention friendly route",
        },
      },
      {
        time: "1:30 PM",
        title: "A neighborhood with a story",
        desc: "A quieter quarter where the history actually lives, with one small museum or craft house.",
        why: "You like meaning, not just monuments.",
      },
      {
        time: "6:00 PM",
        title: "An evening cultural ritual",
        desc: "A local performance, a tea house, or a sunset spot the guidebooks underrate.",
        why: "We end on something you will still talk about at home.",
      },
    ],
    buddy:
      "You are at the temple gate. Locals bow before the threshold and keep left. Photos are fine here, not inside the main hall.",
  },
  Chill: {
    blocks: [
      {
        time: "10:00 AM",
        title: "Easy morning, no alarm panic",
        desc: "A calm cafe and a gentle walk. Nothing you have to rush for.",
        why: "You travel to rest, so the day starts soft.",
        whoTag: {
          "With parents": "Gentle pace, minimal walking",
        },
      },
      {
        time: "2:00 PM",
        title: "One beautiful thing, slowly",
        desc: "A garden, a viewpoint, or a quiet beach hour. One place, fully enjoyed.",
        why: "You would rather feel a place than rush through it.",
      },
      {
        time: "7:30 PM",
        title: "Unhurried dinner and a stroll",
        desc: "A relaxed table, then a slow evening walk with no agenda.",
        why: "We leave your night open on purpose.",
      },
    ],
    buddy:
      "No rush today. The viewpoint is 8 minutes away and the light is best in about an hour. Grab a coffee first.",
  },
  Packed: {
    blocks: [
      {
        time: "8:00 AM",
        title: "Early start, top sight first",
        desc: "Hit the headline attraction at opening, beat the lines, bank the win.",
        why: "You want to see it all, so we move fast and smart.",
        whoTag: {
          Family: "Stroller and snack stops planned",
        },
      },
      {
        time: "12:30 PM",
        title: "Three spots, one smart route",
        desc: "A tight loop that covers a lot without backtracking, with a quick lunch built in.",
        why: "You like a full day, so we optimized every step.",
      },
      {
        time: "7:00 PM",
        title: "Sunset point, then night life",
        desc: "Best evening view, then straight into the part of town that comes alive after dark.",
        why: "We stretch your day to the last drop of light.",
      },
    ],
    buddy:
      "You are ahead of schedule. The next two sights are close, so add the rooftop view in between. It takes 20 minutes.",
  },
};
