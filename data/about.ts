import type { LocalizedText } from "@/types/menu";

export type BrotherId = "dimitris" | "sotiris";

export type Brother = {
  id: BrotherId;
  name: string;
  photo: string;
  photoAlt: LocalizedText;
  story: LocalizedParagraphs;
};

export type LocalizedParagraphs = {
  en: string[];
  el: string[];
};

export const brothers = [
  {
    id: "dimitris",
    name: "Dimitris",
    photo: "/Dimitris.jpg",
    photoAlt: {
      en: "Dimitris in a cap and teal apron, holding a beer can and pointing toward it.",
      el: "Ο Δημήτρης με καπέλο και πετρόλ ποδιά, κρατά ένα κουτάκι μπύρας και δείχνει προς αυτό.",
    },
    story: {
      en: [
        "The Art of the Pour. For Dimitris, a great drinking experience is about discovery.",
        "Growing up in a family rooted in hospitality, he developed an appreciation for the people, traditions and experiences that bring a place to life. But his curiosity extended beyond the familiar, leading him to explore the world of craft beer, different brewing traditions and the creativity behind modern cocktails.",
        "At Beerõkouto, Dimitris brings that curiosity behind the bar. From discovering distinctive beers to exploring new combinations and developing creative cocktails, his approach is driven by experimentation, knowledge and a desire to give every guest something worth remembering.",
        "Together with his brother Sotiris, he also contributes to shaping the creative identity of Beerõkouto, helping transform their shared ideas into an experience that goes beyond the ordinary.",
        "For Dimitris, it's not just about what's in the glass. It's about the story, craftsmanship and experience behind every pour.",
      ],
      el: ["Η ιστορία του Δημήτρη θα προστεθεί σύντομα."],
    },
  },
  {
    id: "sotiris",
    name: "Sotiris",
    photo: "/Sotiris.jpg",
    photoAlt: {
      en: "Sotiris wearing glasses, a pink shirt and a patterned apron, holding two beer cans.",
      el: "Ο Σωτήρης με γυαλιά, ροζ μπλούζα και ποδιά με σχέδια, κρατά δύο κουτάκια μπύρας.",
    },
    story: {
      en: [
        "The Art of the Plate. For Sotiris, creativity begins with curiosity and attention to detail.",
        "Growing up in a family with a long-standing history in hospitality, he developed an early understanding of the restaurant world. Over time, his passion for food, art and design evolved into a distinctive creative perspective, strongly influenced by Japanese culture and aesthetics.",
        "The Japanese approach to craftsmanship, simplicity, balance and presentation has become an important source of inspiration for him. It is an influence that extends beyond the kitchen, finding its way into the atmosphere, artistic details and overall identity of Beerõkouto.",
        "With a strong involvement in the food and business side of the restaurant, Sotiris brings together culinary creativity and entrepreneurial thinking. His vision is to create an experience where every dish, detail and element of the space has a purpose.",
        "Alongside his brother Dimitris, he continues to shape Beerõkouto into something that reflects both their shared roots and their individual inspirations.",
      ],
      el: ["Η ιστορία του Σωτήρη θα προστεθεί σύντομα."],
    },
  },
] satisfies Brother[];

export const familyStory: LocalizedParagraphs = {
  en: [
    "Beerõkouto brings together the brothers' shared family roots in hospitality and their individual passions: Dimitris's curiosity for drinks and Sotiris's creativity in food, art, and design.",
    "Together, they shape a welcoming experience that reflects both their roots and their own ideas.",
  ],
  el: [
    "Το Beerõkouto ενώνει τις κοινές οικογενειακές τους ρίζες στη φιλοξενία με τις ξεχωριστές τους δημιουργικές αναζητήσεις: την περιέργεια του Δημήτρη για τα ποτά και τη δημιουργικότητα του Σωτήρη στο φαγητό, την τέχνη και τον σχεδιασμό.",
    "Μαζί διαμορφώνουν μια φιλόξενη εμπειρία που αντανακλά τόσο τις ρίζες τους όσο και τις δικές τους ιδέες.",
  ],
};
