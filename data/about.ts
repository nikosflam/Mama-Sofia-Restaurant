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
    photo: "/dimitris.jpg",
    photoAlt: {
      en: "Dimitris in a cap and teal apron, holding a beer can and pointing toward it.",
      el: "Ο Δημήτρης με καπέλο και πετρόλ ποδιά, κρατά ένα κουτάκι μπύρας και δείχνει προς αυτό.",
    },
    story: {
      en: [
        "The Art of the Pour. For Dimitris, a great drinking experience is about discovery.",
        "Growing up in a family rooted in hospitality, he developed an appreciation for the people, traditions and experiences that bring a place to life. But his curiosity extended beyond the familiar, leading him to explore the world of craft beer, different brewing traditions and the creativity behind modern cocktails.",
        "At Mama Sofia, Dimitris brings that curiosity behind the bar. From discovering distinctive beers to exploring new combinations and developing creative cocktails, his approach is driven by experimentation, knowledge and a desire to give every guest something worth remembering.",
        "Together with his brother Sotiris, he also contributes to shaping the creative identity of Beerõkouto, helping transform their shared ideas into an experience that goes beyond the ordinary.",
        "For Dimitris, it's not just about what's in the glass. It's about the story, craftsmanship and experience behind every pour.",
      ],
      el: [
        "Η τέχνη του σερβιρίσματος. Για τον Δημήτρη, μια ξεχωριστή εμπειρία στο ποτό έχει να κάνει με την ανακάλυψη.",
        "Μεγαλώνοντας σε μια οικογένεια με ρίζες στη φιλοξενία, έμαθε να εκτιμά τους ανθρώπους, τις παραδόσεις και τις εμπειρίες που δίνουν ζωή σε έναν τόπο. Η περιέργειά του όμως πήγε πέρα από τα γνώριμα και τον οδήγησε να εξερευνήσει τον κόσμο της craft μπύρας, διαφορετικές παραδόσεις ζυθοποιίας και τη δημιουργικότητα πίσω από τα σύγχρονα κοκτέιλ.",
        "Στη Μαμά Σοφία, ο Δημήτρης φέρνει αυτή την περιέργεια πίσω από το μπαρ. Από την ανακάλυψη ξεχωριστών μπυρών μέχρι νέους συνδυασμούς και δημιουργικά κοκτέιλ, η προσέγγισή του βασίζεται στον πειραματισμό, στη γνώση και στην επιθυμία να προσφέρει σε κάθε επισκέπτη κάτι που αξίζει να θυμάται.",
        "Μαζί με τον αδελφό του, τον Σωτήρη, συμβάλλει επίσης στη δημιουργική ταυτότητα του Beerõkouto, μετατρέποντας τις κοινές τους ιδέες σε μια εμπειρία που ξεφεύγει από το συνηθισμένο.",
        "Για τον Δημήτρη, δεν μετράει μόνο τι υπάρχει μέσα στο ποτήρι. Μετράει η ιστορία, η μαστοριά και η εμπειρία πίσω από κάθε σερβίρισμα.",
      ],
    },
  },
  {
    id: "sotiris",
    name: "Sotiris",
    photo: "/sotiris.jpg",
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
        "Alongside his brother Dimitris, he continues to shape Mama Sofia into something that reflects both their shared roots and their individual inspirations.",
      ],
      el: [
        "Η τέχνη του πιάτου. Για τον Σωτήρη, η δημιουργικότητα ξεκινά από την περιέργεια και την προσοχή στη λεπτομέρεια.",
        "Μεγαλώνοντας σε μια οικογένεια με μακρά ιστορία στη φιλοξενία, γνώρισε από νωρίς τον κόσμο της εστίασης. Με τον καιρό, η αγάπη του για το φαγητό, την τέχνη και τον σχεδιασμό εξελίχθηκε σε μια ξεχωριστή δημιουργική ματιά, έντονα επηρεασμένη από την ιαπωνική κουλτούρα και αισθητική.",
        "Η ιαπωνική προσέγγιση στη μαστοριά, την απλότητα, την ισορροπία και την παρουσίαση έχει γίνει σημαντική πηγή έμπνευσης για εκείνον. Είναι μια επιρροή που ξεπερνά την κουζίνα και φαίνεται στην ατμόσφαιρα, στις καλλιτεχνικές λεπτομέρειες και στη συνολική ταυτότητα του Beerõkouto.",
        "Με ενεργό ρόλο στην κουζίνα και στη διοίκηση του εστιατορίου, ο Σωτήρης συνδυάζει τη μαγειρική δημιουργικότητα με την επιχειρηματική σκέψη. Το όραμά του είναι μια εμπειρία όπου κάθε πιάτο, κάθε λεπτομέρεια και κάθε στοιχείο του χώρου έχει τον σκοπό του.",
        "Μαζί με τον αδελφό του, τον Δημήτρη, συνεχίζει να διαμορφώνει τη Μαμά Σοφία σε κάτι που αντανακλά τόσο τις κοινές τους ρίζες όσο και τις προσωπικές τους εμπνεύσεις.",
      ],
    },
  },
] satisfies Brother[];

export const familyStory: LocalizedParagraphs = {
  en: [
    "Mama Sofia brings together the brothers' shared family roots in hospitality and their individual passions: Dimitris's curiosity for drinks and Sotiris's creativity in food, art, and design.",
    "Together, they shape a welcoming experience that reflects both their roots and their own ideas.",
  ],
  el: [
    "Το Mama Sofia ενώνει τις κοινές οικογενειακές τους ρίζες στη φιλοξενία με τις ξεχωριστές τους δημιουργικές αναζητήσεις: την περιέργεια του Δημήτρη για τα ποτά και τη δημιουργικότητα του Σωτήρη στο φαγητό, την τέχνη και τον σχεδιασμό.",
    "Μαζί διαμορφώνουν μια φιλόξενη εμπειρία που αντανακλά τόσο τις ρίζες τους όσο και τις δικές τους ιδέες.",
  ],
};

export const familyStoryMore = {
  en: [
    'On the island of Rhodes, known since ancient times as "the island of the sun" for its calm, warm climate, and in the heart of the Medieval Town, a UNESCO World Heritage Site, Mama Sofia has served traditional Greek and Mediterranean cuisine since 1967.',
    "We are just a few meters from the impressive Clock Tower. For weddings, baptisms, birthdays and other special occasions, our small and beautiful private sala holds up to 30 people.",
    "Our aim is the perfect dining experience, from food and wine to service and atmosphere. The recipe for our success is no secret: quality ingredients, fair prices, an unforgettable family atmosphere and service always with a smile.",
    "Mrs Sofia and her husband Mr Sotiris, their two sons Stavros and Giannis, and their children Sotiris, Tomoko, Dimitris, Sofia and Louiza are the most important factor in making all this happen.",
  ],
  el: [
    "Στο νησί της Ρόδου, γνωστό από την αρχαιότητα ως «το νησί του ήλιου» για το ήρεμο και ζεστό κλίμα του, και στην καρδιά της Μεσαιωνικής Πόλης, Μνημείου Παγκόσμιας Κληρονομιάς της UNESCO, η Μαμά Σοφία σερβίρει παραδοσιακή ελληνική και μεσογειακή κουζίνα από το 1967.",
    "Βρισκόμαστε λίγα μόλις μέτρα από τον εντυπωσιακό Πύργο του Ρολογιού. Για γάμους, βαπτίσεις, γενέθλια και άλλες ξεχωριστές περιστάσεις, η μικρή και όμορφη ιδιωτική μας σάλα φιλοξενεί έως 30 άτομα.",
    "Στόχος μας είναι η τέλεια εμπειρία δείπνου, από το φαγητό και το κρασί μέχρι την εξυπηρέτηση και την ατμόσφαιρα. Η συνταγή της επιτυχίας μας δεν είναι μυστικό: ποιοτικά υλικά, λογικές τιμές, αξέχαστη οικογενειακή ατμόσφαιρα και εξυπηρέτηση πάντα με ένα χαμόγελο.",
    "Η κα Σοφία και ο σύζυγός της κος Σωτήρης, οι δύο γιοι τους Σταύρος και Γιάννης και τα παιδιά τους Σωτήρης, Tomoko, Δημήτρης, Σοφία και Λουΐζα είναι ο πιο σημαντικός παράγοντας που κάνει όλα αυτά πραγματικότητα.",
  ],
} satisfies LocalizedParagraphs;

export const ourStoryTeaser = {
  en: "Mama Sofia has been part of Rhodes Old Town since 1967. Today brothers Dimitris and Sotiris carry the family table forward: drinks and craft beer from one, Greek plates from the other.",
  el: "Η Μαμά Σοφία είναι κομμάτι της Παλιάς Πόλης της Ρόδου από το 1967. Σήμερα τα αδέλφια Δημήτρης και Σωτήρης συνεχίζουν το οικογενειακό τραπέζι: ο ένας με ποτά και craft μπύρες, ο άλλος με ελληνικά πιάτα.",
} satisfies LocalizedText;

export const greekDishesIntro = {
  en: [
    "Alongside our beers and drinks, our kitchen serves Greek dishes made the way we grew up eating them.",
    "Have a look at the menu and find something to share at the table.",
  ],
  el: [
    "Δίπλα στις μπύρες και τα ποτά μας, η κουζίνα μας σερβίρει ελληνικά πιάτα, όπως τα μάθαμε στο τραπέζι της οικογένειας.",
    "Δείτε το μενού και διαλέξτε κάτι για να μοιραστείτε στο τραπέζι.",
  ],
} satisfies LocalizedParagraphs;
