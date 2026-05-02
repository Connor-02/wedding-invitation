export type ScheduleItem = {
  time: string;
  title: string;
  detail: string;
};

export const invitationData = {
  coupleNames: "Ayden & Sarah",
  weddingDate: "Saturday, 12 September 2026",
  ceremonyTime: "4:30 PM",
  receptionTime: "6:30 PM",
  venueName: "La Roseraie Estate",
  venueAddress: "18 Rue des Jardins, Provence, France",
  rsvpDeadline: "20 August 2026",
  dressCode: "Garden Formal in soft romantic tones",
  welcomeMessage:
    "With joyful hearts and deep gratitude, we invite you to celebrate our marriage in an evening of candlelight, music, and garden romance.",
  scheduleItems: [
    {
      time: "4:30 PM",
      title: "Ceremony",
      detail: "Rose Garden Pavilion",
    },
    {
      time: "5:30 PM",
      title: "Cocktail Hour",
      detail: "Champagne Terrace",
    },
    {
      time: "6:30 PM",
      title: "Dinner",
      detail: "Orangerie Hall",
    },
    {
      time: "8:00 PM",
      title: "Speeches",
      detail: "Grand Salon",
    },
    {
      time: "9:00 PM",
      title: "Dancing",
      detail: "Moonlit Courtyard",
    },
  ] as ScheduleItem[],
};
