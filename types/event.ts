import type { LocalizedText } from "@/types/menu";

type EventDetails = {
  id: string;
  title: LocalizedText;
  text: LocalizedText;
  date: string;
};

type EventPhoto = {
  photo: string;
  photoAlt: LocalizedText;
  photoWidth: number;
  photoHeight: number;
};

type EventWithoutPhoto = {
  photo?: undefined;
  photoAlt?: undefined;
  photoWidth?: undefined;
  photoHeight?: undefined;
};

export type Event = EventDetails & (EventPhoto | EventWithoutPhoto);
