/**
 * ─────────────────────────────────────────────────────────────
 *  TRANSLATIONS — every piece of UI copy in English and Amharic.
 *
 *  - `translations`  UI copy by key. {name} is a variable and
 *                    *text* is rendered as emphasis in headings.
 *  - `DATA_AM`       Amharic for fixed data values (categories,
 *                    fuel types, weekdays, amenities), keyed by
 *                    the English value used in vehicles.ts / site.ts.
 *  - `VEHICLE_AM`    Amharic vehicle copy, keyed by vehicle slug.
 * ─────────────────────────────────────────────────────────────
 */

export type Lang = "en" | "am";

const defineTranslations = <K extends string>(t: Record<K, Record<Lang, string>>) => t;

export const translations = defineTranslations({
  /* ───────── Shared ───────── */
  "common.contactForPrice": { en: "Contact for Price", am: "ለዋጋ ያነጋግሩን" },
  "common.customRates": { en: "Custom Wedding & Daily Rates", am: "ለሠርግና ለዕለታዊ ኪራይ የተለየ ዋጋ" },
  "common.askRenting": {
    en: "Hello {site}, I'd like to ask about renting a car.",
    am: "ሰላም {site}፣ ስለ መኪና ኪራይ መጠየቅ እፈልጋለሁ።",
  },
  "common.question": {
    en: "Hello {site}, I have a question about renting a car.",
    am: "ሰላም {site}፣ ስለ መኪና ኪራይ ጥያቄ አለኝ።",
  },
  "common.sendTelegram": { en: "Send on Telegram", am: "በቴሌግራም ይላኩ" },
  "common.sendWhatsapp": { en: "Send on WhatsApp", am: "በዋትስአፕ ይላኩ" },
  "common.edit": { en: "Edit", am: "አስተካክል" },
  "common.telegramPaste": {
    en: "Your message is too long for a Telegram link, so the full text was copied. Paste it into the chat.",
    am: "መልእክቱ ለቴሌግራም ሊንክ ረጅም ስለሆነ ሙሉው ጽሑፍ ተቀድቷል። በቴሌግራም ውይይቱ ውስጥ ይለጥፉት (Paste)።",
  },
  "common.copyFailed": {
    en: "Couldn’t copy automatically. Please select the text above and copy it.",
    am: "በራሱ መቅዳት አልተቻለም። እባክዎ ከላይ ያለውን ጽሑፍ መርጠው ይቅዱ።",
  },
  "common.days.one": { en: "{n} day", am: "{n} ቀን" },
  "common.days.other": { en: "{n} days", am: "{n} ቀናት" },
  "common.cars.one": { en: "{n} car", am: "{n} መኪና" },
  "common.cars.other": { en: "{n} cars", am: "{n} መኪኖች" },
  "banner.notice": {
    en: "Official Fleet Showcase — Sure.Galaxy Wedding Cars • Contact {phone} for Custom Wedding & Rental Quotes",
    am: "የSure.Galaxy የሠርግ መኪኖች ይፋዊ ገጽ • ለሠርግና ለኪራይ ዋጋ በ{phone} ይደውሉ",
  },

  /* ───────── Navigation & footer ───────── */
  "nav.home": { en: "Home", am: "መነሻ" },
  "nav.fleet": { en: "Fleet", am: "መኪኖች" },
  "nav.contact": { en: "Contact", am: "ያግኙን" },
  "nav.whatsappUs": { en: "WhatsApp Us", am: "በዋትስአፕ ያነጋግሩን" },
  "nav.callDirectly": { en: "Call directly", am: "በቀጥታ ይደውሉ" },
  "footer.description": {
    en: "Luxury wedding convoys, bridal limousines and executive Mercedes & SUV rentals across Addis Ababa — custom quotes and direct booking on WhatsApp.",
    am: "የቅንጦት የሠርግ አጀቦች፣ የሙሽራ ሊሞዚኖች እንዲሁም የመርሰዲስና የኤስዩቪ ኪራይ በአዲስ አበባ — ዋጋ ይጠይቁ፣ በዋትስአፕም በቀጥታ ይያዙ።",
  },
  "footer.chatWhatsapp": { en: "Chat on WhatsApp", am: "በዋትስአፕ ይጻፉልን" },
  "footer.explore": { en: "Explore", am: "ገጾች" },
  "footer.fleet": { en: "Fleet", am: "መኪኖች" },
  "footer.reach": { en: "Reach us", am: "ያግኙን" },
  "footer.quotes": { en: "Contact us for custom wedding & rental quotes.", am: "ለሠርግና ለኪራይ ዋጋ ያነጋግሩን።" },
  "footer.credits": { en: "Photo credits", am: "የፎቶ ምንጮች" },
  "footer.cat.Sedan": { en: "Sedans", am: "ሴዳን መኪኖች" },
  "footer.cat.SUV": { en: "SUVs", am: "ኤስዩቪ መኪኖች" },
  "footer.cat.Economy": { en: "Economy cars", am: "ኢኮኖሚ መኪኖች" },
  "footer.cat.Limousine": { en: "Limousines", am: "ሊሞዚኖች" },

  /* ───────── Home ───────── */
  "home.hero.wedding": { en: "Wedding *Cars*", am: "የሠርግ *መኪኖች*" },
  "home.hero.tag": { en: "Luxury Convoys & Executive Rentals", am: "የቅንጦት አጀብ እና የክብር መኪና ኪራይ" },
  "home.hero.sub": {
    en: "Luxury wedding convoys, bridal limousines and executive Mercedes & SUV rentals across Addis Ababa — custom quotes and direct booking on Telegram & WhatsApp.",
    am: "የቅንጦት የሠርግ አጀቦች፣ የሙሽራ ሊሞዚኖች እንዲሁም የመርሰዲስና የኤስዩቪ ኪራይ በአዲስ አበባ — ዋጋ ይጠይቁ፣ በቴሌግራምና በዋትስአፕ በቀጥታ ይያዙ።",
  },
  "home.hero.explore": { en: "Explore the Fleet", am: "መኪኖቹን ይመልከቱ" },
  "home.hero.telegram": { en: "Message on Telegram", am: "በቴሌግራም ይጻፉልን" },
  "home.fact.vehicles": { en: "Vehicles in fleet", am: "የመኪና ዓይነቶች" },
  "home.fact.categories": { en: "Categories", am: "ምድቦች" },
  "home.fact.perBooking": { en: "Cars per booking", am: "መኪና በአንድ ትዕዛዝ" },
  "home.fact.available": { en: "Available now", am: "አሁን ዝግጁ" },
  "home.featured.eyebrow": { en: "The Sure.Galaxy fleet", am: "የSure.Galaxy መኪኖች" },
  "home.featured.title": { en: "Chosen for the *moments* that count.", am: "ለማይረሱ *ቀናት* የተመረጡ።" },
  "home.featured.intro": {
    en: "Classic white convoy Mercedes, the beloved “Smiling” E-Class, executive W211s and a bridal stretch limousine.",
    am: "ነጭ ክላሲክ የአጀብ መርሰዲሶች፣ ተወዳጁ “ስማይሊንግ” ኢ-ክላስ፣ W211 መርሰዲሶች እና ረጅም የሙሽራ ሊሞዚን።",
  },
  "home.featured.viewAll": { en: "View all {n} vehicles", am: "ሁሉንም {n} መኪኖች ይመልከቱ" },
  "home.pillars.eyebrow": { en: "Why {site}", am: "ለምን {site}?" },
  "home.pillars.title": { en: "Simple, honest, *well kept.*", am: "ቀላል፣ ግልጽ፣ *በጥንቃቄ የተያዘ።*" },
  "home.pillars.intro": {
    en: "No hidden fees in fine print and no booking maze — just beautifully presented cars and a direct line to the team who looks after them.",
    am: "የተደበቀ ክፍያም ሆነ የተወሳሰበ አሠራር የለም — የተዋቡ መኪኖች እና ከሚንከባከቧቸው ሰዎች ጋር ቀጥታ ግንኙነት ብቻ።",
  },
  "home.pillar1.title": { en: "Wedding-ready presentation", am: "ለሠርግ የተዘጋጁ መኪኖች" },
  "home.pillar1.body": {
    en: "Cars are detailed before every booking and can be dressed with ribbons and flowers for the big day.",
    am: "መኪኖቹ ከእያንዳንዱ አገልግሎት በፊት በጥንቃቄ ይጸዳሉ፤ ለልዩ ቀንዎም በሪባንና በአበባ ማስዋብ ይቻላል።",
  },
  "home.pillar2.title": { en: "Custom quotes, direct from the owner", am: "ዋጋ በቀጥታ ከባለቤቱ" },
  "home.pillar2.body": {
    en: "Every wedding and rental is different. Send your dates and number of cars and get a personal quote.",
    am: "እያንዳንዱ ሠርግና ኪራይ የተለየ ነው። ቀኑንና የመኪና ብዛቱን ይላኩልን፤ ለእርስዎ የሚስማማ ዋጋ እንልካለን።",
  },
  "home.pillar3.title": { en: "Chauffeur or self-drive", am: "ከሹፌር ጋር ወይም ያለ ሹፌር" },
  "home.pillar3.body": {
    en: "Let a professional driver handle the procession, or take the keys yourself for everyday trips.",
    am: "አጀቡን ለባለሙያ ሹፌር ይተዉ፤ ለዕለታዊ ጉዞ ደግሞ ራስዎ ማሽከርከር ይችላሉ።",
  },
  "home.pillar4.title": { en: "Direct WhatsApp booking", am: "በዋትስአፕ በቀጥታ ይያዙ" },
  "home.pillar4.body": {
    en: "No call centres or booking portals. Message Sure.Galaxy directly and plan your cars with a real person.",
    am: "የጥሪ ማዕከል ወይም የቦታ ማስያዣ ድረ-ገጽ አያስፈልግም። ለSure.Galaxy በቀጥታ ይጻፉና መኪኖችዎን ከሰው ጋር ተነጋግረው ያቅዱ።",
  },
  "home.how.eyebrow": { en: "How it works", am: "አሠራሩ" },
  "home.how.title": { en: "Three steps. *No paperwork maze.*", am: "ሦስት ደረጃዎች። *ያለ ውጣ ውረድ።*" },
  "home.how.step": { en: "Step {n}", am: "ደረጃ {n}" },
  "home.step1.title": { en: "Browse & filter the fleet", am: "መኪኖቹን ይመልከቱና ይምረጡ" },
  "home.step1.body": {
    en: "Narrow by category, transmission and availability to find the right car for the occasion.",
    am: "በምድብ፣ በማርሽ ዓይነት እና በዝግጁነት አጣርተው ለዝግጅትዎ የሚስማማውን መኪና ያግኙ።",
  },
  "home.step2.title": { en: "Pick dates & number of cars", am: "ቀንና የመኪና ብዛት ይምረጡ" },
  "home.step2.body": {
    en: "Choose your dates and how many vehicles you need for the convoy or rental.",
    am: "ቀኑን እና ለአጀቡ ወይም ለኪራዩ የሚያስፈልጉትን የመኪኖች ብዛት ይምረጡ።",
  },
  "home.step3.title": { en: "Confirm directly on WhatsApp", am: "በዋትስአፕ በቀጥታ ያረጋግጡ" },
  "home.step3.body": {
    en: "One tap sends a pre-filled message with your car and dates to Sure.Galaxy, who replies with a price and confirms the details.",
    am: "በአንድ ንክኪ መኪናውንና ቀኑን የያዘ የተዘጋጀ መልእክት ለSure.Galaxy ይላካል፤ ዋጋውንና ዝርዝሩን በምላሹ እናረጋግጣለን።",
  },
  "home.how.start": { en: "Start browsing", am: "መመልከት ይጀምሩ" },
  "home.banner.eyebrow": { en: "Custom requests", am: "ልዩ ጥያቄዎች" },
  "home.banner.title": { en: "Planning a wedding convoy?", am: "የሠርግ አጀብ እያቀዱ ነው?" },
  "home.banner.body": {
    en: "Matched white or black Mercedes convoys with a bridal limousine, plus corporate, airport and long-term rentals — all quoted individually. Tell Sure.Galaxy your date and we’ll put together the cars and a price.",
    am: "ተመሳሳይ ነጭ ወይም ጥቁር የመርሰዲስ አጀቦች ከሙሽራ ሊሞዚን ጋር፣ እንዲሁም የድርጅት፣ የኤርፖርትና የረጅም ጊዜ ኪራይ — ዋጋው እንደ ጥያቄዎ ይሰጣል። ቀኑን ይንገሩን፤ መኪኖቹንና ዋጋውን እናዘጋጃለን።",
  },
  "home.banner.cta": { en: "Get a convoy quote", am: "የአጀብ ዋጋ ይጠይቁ" },
  "home.banner.message": {
    en: "Hello {site}, I'd like a quote for a wedding convoy / custom rental.",
    am: "ሰላም {site}፣ ለሠርግ አጀብ / ልዩ ኪራይ ዋጋ ማወቅ እፈልጋለሁ።",
  },

  /* ───────── Quick finder ───────── */
  "finder.title": { en: "Quick fleet finder", am: "ፈጣን የመኪና ፍለጋ" },
  "finder.match.one": { en: "{n} match", am: "{n} ተገኝቷል" },
  "finder.match.other": { en: "{n} matches", am: "{n} ተገኝተዋል" },
  "finder.anyCategory": { en: "Any category", am: "ሁሉም ምድብ" },
  "finder.anyTransmission": { en: "Any transmission", am: "ማንኛውም ማርሽ" },
  "finder.submit": { en: "Find cars", am: "ፈልግ" },

  /* ───────── Bridal guarantee & FAQ ───────── */
  "guarantee.eyebrow": { en: "The bridal guarantee", am: "ለሙሽሮች ያለን ቃል" },
  "guarantee.title": { en: "One less thing to *worry about.*", am: "በሠርግዎ ቀን *ያለ ሐሳብ።*" },
  "guarantee.intro": {
    en: "What every wedding booking with Sure.Galaxy comes with, and how we plan the day with you.",
    am: "ከSure.Galaxy ጋር የሚያዝ እያንዳንዱ የሠርግ አገልግሎት የሚያካትተው እና ቀኑን አብረን የምናቅድበት መንገድ።",
  },
  "guarantee.1.title": { en: "Uniformed chauffeur & fuel", am: "የደንብ ልብስ የለበሰ ሹፌር እና ነዳጅ" },
  "guarantee.1.body": {
    en: "Every wedding car arrives with a uniformed chauffeur, and fuel inside Addis Ababa is included.",
    am: "እያንዳንዱ የሠርግ መኪና የደንብ ልብስ ከለበሰ ሹፌር ጋር ይመጣል፤ በአዲስ አበባ ውስጥ ነዳጁም ተካቷል።",
  },
  "guarantee.2.title": { en: "Ribbons & flowers", am: "ሪባንና አበባ" },
  "guarantee.2.body": {
    en: "Bridal ribbon and flower options, matched to your colours. Tell us your theme when you book.",
    am: "ከመረጡት ቀለም ጋር የሚስማሙ የሪባንና የአበባ ማስዋቢያ አማራጮች አሉ። ሲይዙ የሚፈልጉትን ይንገሩን።",
  },
  "guarantee.3.title": { en: "Itinerary set 5 days ahead", am: "ፕሮግራሙ ከ5 ቀን በፊት" },
  "guarantee.3.body": {
    en: "We confirm every stop with you at least 5 days before, from the family homes to the photo-shoot and venue.",
    am: "ከወንድና ከሴት ቤት እስከ ፎቶ ቦታና አዳራሽ ድረስ ያለውን እያንዳንዱን ቦታ ቢያንስ ከ5 ቀን በፊት አብረን እናረጋግጣለን።",
  },
  "guarantee.4.title": { en: "Your date, secured", am: "ቀንዎ የተረጋገጠ" },
  "guarantee.4.body": {
    en: "A 50% deposit reserves your cars for your date, backed by a written rental agreement.",
    am: "50% ቅድሚያ ክፍያ መኪኖቹን ለቀንዎ ያስይዛል፤ ይህም በጽሑፍ የኪራይ ውል ይረጋገጣል።",
  },
  "faq.eyebrow": { en: "Wedding FAQ", am: "ስለ ሠርግ በብዛት የሚጠየቁ" },
  "faq.title": { en: "Questions couples *ask us.*", am: "ሙሽሮች *የሚጠይቁን።*" },
  "faq.1.q": { en: "Are the chauffeur and fuel included?", am: "ሹፌርና ነዳጅ ተካቷል?" },
  "faq.1.a": {
    en: "Yes. Wedding cars come with a uniformed chauffeur and fuel for driving inside Addis Ababa. Trips out of town are possible with a separate agreement.",
    am: "አዎ። የሠርግ መኪኖች የደንብ ልብስ ከለበሰ ሹፌር ጋር እና በአዲስ አበባ ውስጥ ለሚደረግ ጉዞ ከነነዳጃቸው ይቀርባሉ። ከከተማ ውጭ ለሚደረግ ጉዞ የተለየ ስምምነት ያስፈልጋል።",
  },
  "faq.2.q": { en: "Can you decorate the bridal car?", am: "የሙሽራዋን መኪና ታስውባላችሁ?" },
  "faq.2.a": {
    en: "Yes. Ribbon and flower options are available for the bridal car and the convoy. Share your colours or a photo and we’ll confirm what we can arrange.",
    am: "አዎ። ለሙሽራዋ መኪናም ሆነ ለአጀቡ የሪባንና የአበባ አማራጮች አሉ። ቀለሙን ወይም ፎቶ ይላኩልን፤ ማዘጋጀት የምንችለውን እናረጋግጥልዎታለን።",
  },
  "faq.3.q": { en: "When do you need our final itinerary?", am: "የመጨረሻውን ፕሮግራም መቼ ማሳወቅ አለብን?" },
  "faq.3.a": {
    en: "At least 5 days before the wedding. Include the groom’s and bride’s houses, photo-shoot location, venue, and where and when the program ends.",
    am: "ከሠርጉ ቢያንስ 5 ቀን በፊት። የወንድ ቤት፣ የሴት ቤት፣ የፎቶ ቦታ፣ የሥነ ሥርዓቱ ቦታ እንዲሁም ፕሮግራሙ የሚያበቃበትን ቦታና ሰዓት ያካትቱ።",
  },
  "faq.4.q": { en: "How do we reserve our date?", am: "ቀናችንን እንዴት እናስይዛለን?" },
  "faq.4.a": {
    en: "A 50% deposit and a short rental agreement reserve your cars. The remaining 50% is paid 6 days before the wedding. Payments are non-refundable once the cars are reserved.",
    am: "50% ቅድሚያ ክፍያ እና አጭር የኪራይ ውል መኪኖቹን ያስይዛል። ቀሪው 50% ከሠርጉ 6 ቀን በፊት ይከፈላል። መኪኖቹ ከተያዙ በኋላ የተከፈለ ገንዘብ ተመላሽ አይሆንም።",
  },
  "faq.5.q": { en: "How much does a wedding convoy cost?", am: "የሠርግ አጀብ ዋጋው ስንት ነው?" },
  "faq.5.a": {
    en: "Every convoy is quoted individually. Send us your date, the cars you like and how many you need, and the owner will reply with a price.",
    am: "ለእያንዳንዱ አጀብ ዋጋው ለየብቻ ይሰጣል። ቀኑን፣ የወደዷቸውን መኪኖችና ብዛታቸውን ይላኩልን፤ ባለቤቱ ዋጋውን ይልክልዎታል።",
  },
  "faq.cta": { en: "Ask us on Telegram", am: "በቴሌግራም ይጠይቁን" },

  /* ───────── Fleet ───────── */
  "fleet.eyebrow": { en: "The showroom", am: "ማሳያ ክፍል" },
  "fleet.title": { en: "The *fleet.*", am: "*መኪኖቻችን*" },
  "fleet.intro": {
    en: "Our real wedding and VIP fleet, with live availability. Filter by category and gearbox, then open any car to send your dates and request a price.",
    am: "የሠርግና የክብር መኪኖቻችን ከነዝግጁነታቸው። በምድብና በማርሽ ዓይነት ያጣሩ፤ ከዚያ የወደዱትን መኪና ከፍተው ቀኑን ይላኩና ዋጋ ይጠይቁ።",
  },
  "fleet.rates": { en: "— custom wedding & daily rates", am: "— ለሠርግና ለዕለታዊ ኪራይ የተለየ ዋጋ" },
  "fleet.all": { en: "All", am: "ሁሉም" },
  "fleet.anyGearbox": { en: "Any gearbox", am: "ማንኛውም ማርሽ" },
  "fleet.availableOnly": { en: "Available only", am: "ዝግጁ የሆኑ ብቻ" },
  "fleet.sort.featured": { en: "Featured", am: "ተመራጭ" },
  "fleet.sort.name-asc": { en: "Name: A–Z", am: "በስም: A–Z" },
  "fleet.sort.category": { en: "Category", am: "በምድብ" },
  "fleet.showing": { en: "Showing *{n}* of {total} vehicles", am: "ከ{total} መኪኖች *{n}* ይታያሉ" },
  "fleet.reset": { en: "Reset filters", am: "ማጣሪያውን አጥፋ" },
  "fleet.empty.title": { en: "No vehicles match those filters.", am: "በዚህ ማጣሪያ የተገኘ መኪና የለም።" },
  "fleet.empty.body": {
    en: "Try a different combination — or message us, as the fleet changes often.",
    am: "ሌላ ምርጫ ይሞክሩ — ወይም ይጻፉልን፤ መኪኖቻችን በየጊዜው ይለዋወጣሉ።",
  },
  "status.available": { en: "Available", am: "ዝግጁ" },
  "status.booked": { en: "Currently Booked", am: "ተይዟል" },
  "spec.auto": { en: "Auto", am: "አውቶ" },
  "spec.seatsShort": { en: "{n} seats", am: "{n} ሰው" },
  "spec.bagsShort": { en: "{n} bags", am: "{n} ሻንጣ" },

  /* ───────── Vehicle detail ───────── */
  "vehicle.specs": { en: "Specifications", am: "ዝርዝር መግለጫ" },
  "vehicle.seats": { en: "Seats", am: "መቀመጫ" },
  "vehicle.seatsValue": { en: "{n} passengers", am: "{n} ተሳፋሪ" },
  "vehicle.transmission": { en: "Transmission", am: "ማርሽ" },
  "vehicle.fuel": { en: "Fuel type", am: "የነዳጅ ዓይነት" },
  "vehicle.luggage": { en: "Luggage", am: "ሻንጣ" },
  "vehicle.luggageValue": { en: "{n} large bags", am: "{n} ትልቅ ሻንጣ" },
  "vehicle.year": { en: "Model year", am: "የሞዴል ዓመት" },
  "vehicle.category": { en: "Category", am: "ምድብ" },
  "vehicle.about": { en: "About this vehicle", am: "ስለዚህ መኪና" },
  "vehicle.included": { en: "Included & available", am: "የተካተቱና የሚገኙ" },
  "vehicle.note": {
    en: "No payment is taken online. Your inquiry opens WhatsApp with the details pre-filled — the {site} team confirms availability and terms with you directly.",
    am: "በድረ-ገጹ ላይ ምንም ክፍያ አይፈጸምም። ጥያቄዎ ከነዝርዝሩ በዋትስአፕ ይከፈታል — የ{site} ቡድን ዝግጁነቱንና ሁኔታዎቹን በቀጥታ ያረጋግጥልዎታል።",
  },
  "vehicle.requestPrice": { en: "Request price", am: "ዋጋ ይጠይቁ" },
  "vehicle.related": { en: "You might also consider", am: "እነዚህንም ይመልከቱ" },
  "vehicle.fullFleet": { en: "Full fleet →", am: "ሁሉም መኪኖች →" },

  /* ───────── Booking estimator ───────── */
  "est.pricing": { en: "Pricing", am: "ዋጋ" },
  "est.pricingNote": {
    en: "Custom wedding & daily rates — quoted directly by the owner.",
    am: "ለሠርግና ለዕለታዊ ኪራይ የተለየ ዋጋ — በቀጥታ ከባለቤቱ።",
  },
  "est.bookedNote": {
    en: "Currently booked. You can still send an inquiry — we’ll reply with the next open dates or a similar car.",
    am: "አሁን ተይዟል። ጥያቄዎን መላክ ይችላሉ — ቀጣይ ክፍት ቀናትን ወይም ተመሳሳይ መኪና እናሳውቅዎታለን።",
  },
  "est.dates": { en: "Rental dates", am: "የኪራይ ቀን" },
  "est.single": { en: "Single Day", am: "አንድ ቀን" },
  "est.multi": { en: "Multi-Day", am: "ከአንድ ቀን በላይ" },
  "est.eventDate": { en: "Event Date", am: "የዝግጅቱ ቀን" },
  "est.startDate": { en: "Start Date", am: "መጀመሪያ ቀን" },
  "est.endDate": { en: "End Date", am: "መጨረሻ ቀን" },
  "est.vehicleCount": { en: "Number of vehicles", am: "የመኪና ብዛት" },
  "est.groupSize": { en: "Group size", am: "ጠቅላላ ብዛት" },
  "est.date": { en: "Date", am: "ቀን" },
  "est.datesRow": { en: "Dates", am: "ቀናት" },
  "est.duration": { en: "Duration", am: "ቆይታ" },
  "est.vehicles": { en: "Vehicles", am: "መኪኖች" },
  "est.reply": {
    en: "Send your request and the owner will reply with a custom quote, deposit and terms.",
    am: "ጥያቄዎን ይላኩ፤ ባለቤቱ ዋጋውን፣ ቅድሚያ ክፍያውንና ሁኔታዎቹን ይልክልዎታል።",
  },
  "est.longTerm": {
    en: "Renting for a week or more? Ask about long-term rates.",
    am: "ለአንድ ሳምንት ወይም ከዚያ በላይ ይከራያሉ? ስለ ረጅም ጊዜ ዋጋ ይጠይቁ።",
  },
  "est.loading": { en: "Loading dates…", am: "ቀናት በመጫን ላይ…" },
  "est.err.event": { en: "Choose an event date.", am: "የዝግጅቱን ቀን ይምረጡ።" },
  "est.err.range": { en: "Choose a start and end date.", am: "የመጀመሪያና የመጨረሻ ቀን ይምረጡ።" },
  "est.err.eventPast": { en: "Event date can’t be in the past.", am: "የዝግጅቱ ቀን ያለፈ ሊሆን አይችልም።" },
  "est.err.startPast": { en: "Start date can’t be in the past.", am: "የመጀመሪያው ቀን ያለፈ ሊሆን አይችልም።" },
  "est.err.order": { en: "End date can’t be before the start date.", am: "የመጨረሻው ቀን ከመጀመሪያው ቀን በፊት ሊሆን አይችልም።" },
  "est.whatsapp": { en: "Request Price on WhatsApp", am: "ዋጋ በዋትስአፕ ይጠይቁ" },
  "est.whatsappBooked": { en: "Ask About Availability on WhatsApp", am: "ክፍት ቀን በዋትስአፕ ይጠይቁ" },
  "est.telegram": { en: "Inquire on Telegram", am: "በቴሌግራም ይጠይቁ" },
  "est.telegramBooked": { en: "Ask About Availability on Telegram", am: "ክፍት ቀን በቴሌግራም ይጠይቁ" },
  "est.call": { en: "Call for Price ({phone})", am: "ለዋጋ ይደውሉ ({phone})" },
  "est.preview": { en: "Preview your message", am: "መልእክትዎን ይመልከቱ" },
  "est.msg.single": {
    en: "Hello {site}, I would like to request the price and availability for {car} ({cars}) on {start} ({days}).",
    am: "ሰላም {site}፣ ለ{car} ({cars}) በ{start} ({days}) ዋጋውንና ዝግጁነቱን ማወቅ እፈልጋለሁ።",
  },
  "est.msg.multi": {
    en: "Hello {site}, I would like to request the price and availability for {car} ({cars}) from {start} to {end} ({days}).",
    am: "ሰላም {site}፣ ለ{car} ({cars}) ከ{start} እስከ {end} ({days}) ዋጋውንና ዝግጁነቱን ማወቅ እፈልጋለሁ።",
  },
  "est.msg.booked": {
    en: " I see it's listed as currently booked — please share the next available dates or a similar option.",
    am: " መኪናው አሁን እንደተያዘ አይቻለሁ — እባክዎ ቀጣይ ክፍት ቀናትን ወይም ተመሳሳይ አማራጭ ይንገሩኝ።",
  },

  /* ───────── Contact ───────── */
  "contact.eyebrow": { en: "Contact", am: "ያግኙን" },
  "contact.title": { en: "Talk to a person, *not a portal.*", am: "በቀጥታ *ከሰው ጋር ይነጋገሩ።*" },
  "contact.intro": {
    en: "Wedding dates, convoy quotes or a last-minute car — reach {site} directly on {phone}. WhatsApp is the quickest way to plan your cars.",
    am: "የሠርግ ቀን፣ የአጀብ ዋጋ ወይም ድንገተኛ መኪና — {site}ን በቀጥታ በ{phone} ያግኙ። መኪኖችዎን ለማቀድ ፈጣኑ መንገድ ዋትስአፕ ነው።",
  },
  "contact.whatsapp": { en: "WhatsApp", am: "ዋትስአፕ" },
  "contact.whatsappCta": { en: "Start a chat", am: "ውይይት ይጀምሩ" },
  "contact.telegram": { en: "Telegram", am: "ቴሌግራም" },
  "contact.telegramDetail": { en: "Message us on Telegram", am: "በቴሌግራም ይጻፉልን" },
  "contact.telegramCta": { en: "Open Telegram", am: "ቴሌግራም ይክፈቱ" },
  "contact.phone": { en: "Phone", am: "ስልክ" },
  "contact.phoneCta": { en: "Call now", am: "አሁን ይደውሉ" },
  "contact.tiktok": { en: "TikTok", am: "ቲክቶክ" },
  "contact.tiktokDetail": { en: "Follow Sure.Galaxy on TikTok", am: "Sure.Galaxyን በቲክቶክ ይከተሉ" },
  "contact.tiktokCta": { en: "Open TikTok", am: "ቲክቶክ ይክፈቱ" },
  "contact.email": { en: "Email", am: "ኢሜይል" },
  "contact.emailCta": { en: "Send an email", am: "ኢሜይል ይላኩ" },
  "contact.hours": { en: "Business hours", am: "የሥራ ሰዓት" },
  "contact.hoursTbc": { en: "Office hours to be confirmed.", am: "የቢሮ ሰዓት ገና አልተረጋገጠም።" },
  "contact.hoursNote": {
    en: "Times shown are placeholders — for wedding days and early pickups, message {phone} on WhatsApp.",
    am: "የተጠቀሱት ሰዓታት ጊዜያዊ ናቸው — ለሠርግ ቀንና ለማለዳ አገልግሎት በዋትስአፕ በ{phone} ይጻፉልን።",
  },
  "contact.findUs": { en: "Find us", am: "አድራሻችን" },
  "contact.openMaps": { en: "Open in Google Maps", am: "በጉግል ካርታ ይክፈቱ" },
  "contact.form.eyebrow": { en: "Send an inquiry", am: "ጥያቄ ይላኩ" },
  "contact.form.title": { en: "Tell us what you *need.*", am: "የሚፈልጉትን *ይንገሩን።*" },
  "contact.form.intro": {
    en: "Fill in a few details and review your inquiry — then send it to us on Telegram or WhatsApp in one tap.",
    am: "ጥቂት ዝርዝሮችን ይሙሉና ጥያቄዎን ያረጋግጡ — ከዚያ በአንድ ንክኪ በቴሌግራም ወይም በዋትስአፕ ይላኩልን።",
  },
  "form.type.Daily": { en: "Daily", am: "ዕለታዊ" },
  "form.type.Daily.hint": { en: "A car for a day or a few", am: "ለአንድ ወይም ለጥቂት ቀናት" },
  "form.type.Wedding / Event": { en: "Wedding / Event", am: "ሠርግ / ዝግጅት" },
  "form.type.Wedding / Event.hint": { en: "Bridal cars & convoys", am: "የሙሽራ መኪኖችና አጀብ" },
  "form.type.Corporate / Long-Term": { en: "Corporate / Long-Term", am: "ድርጅት / ረጅም ጊዜ" },
  "form.type.Corporate / Long-Term.hint": { en: "Accounts & monthly hire", am: "ለድርጅትና ለወርሃዊ ኪራይ" },
  "form.err.name": { en: "Please enter your name.", am: "እባክዎ ስምዎን ያስገቡ።" },
  "form.err.phone": { en: "Please enter a valid phone or WhatsApp number.", am: "እባክዎ ትክክለኛ የስልክ ወይም የዋትስአፕ ቁጥር ያስገቡ።" },
  "form.err.message": { en: "Tell us a little about what you need.", am: "ስለሚፈልጉት ነገር ጥቂት ይንገሩን።" },
  "form.msg.hello": { en: "Hello {site}! New inquiry:", am: "ሰላም {site}! አዲስ ጥያቄ:" },
  "form.msg.name": { en: "Name", am: "ስም" },
  "form.msg.type": { en: "Rental type", am: "የኪራይ ዓይነት" },
  "form.ready.title": { en: "Inquiry ready, {name}.", am: "ጥያቄዎ ተዘጋጅቷል፣ {name}።" },
  "form.ready.body": {
    en: "This demo doesn’t store or email anything. Send your inquiry straight to the team on Telegram or WhatsApp — the message below is already filled in.",
    am: "ይህ ገጽ ምንም መረጃ አያስቀምጥም ወይም በኢሜይል አይልክም። ጥያቄዎን በቴሌግራም ወይም በዋትስአፕ በቀጥታ ይላኩልን — ከታች ያለው መልእክት ተዘጋጅቷል።",
  },
  "form.new": { en: "New inquiry", am: "አዲስ ጥያቄ" },
  "form.name": { en: "Full name", am: "ሙሉ ስም" },
  "form.namePlaceholder": { en: "Your name", am: "ስምዎ" },
  "form.phone": { en: "Phone / WhatsApp", am: "ስልክ / ዋትስአፕ" },
  "form.type": { en: "Rental type", am: "የኪራይ ዓይነት" },
  "form.message": { en: "Message", am: "መልእክት" },
  "form.messagePlaceholder": {
    en: "Dates, number of cars, pickup location, any special requests…",
    am: "ቀን፣ የመኪና ብዛት፣ መነሻ ቦታ፣ ልዩ ጥያቄ ካለ…",
  },
  "form.nothingSent": {
    en: "Nothing is sent until you choose to open Telegram or WhatsApp.",
    am: "ቴሌግራም ወይም ዋትስአፕ እስኪከፍቱ ድረስ ምንም አይላክም።",
  },
  "form.review": { en: "Review inquiry", am: "ጥያቄውን ያረጋግጡ" },

  /* ───────── Agreement ───────── */
  "agr.title": { en: "Wedding Car Rental Agreement", am: "የሠርግ መኪና ኪራይ ውል" },
  "agr.eyebrow": { en: "Booking confirmation", am: "የትዕዛዝ ማረጋገጫ" },
  "agr.intro": {
    en: "You’ve agreed the details with us. Fill in this form to confirm them, then send it to us on Telegram or WhatsApp. You can also print it for signing at our office.",
    am: "ዝርዝሩን ከእኛ ጋር ተስማምተዋል። ለማረጋገጥ ይህን ቅጽ ይሙሉና በቴሌግራም ወይም በዋትስአፕ ይላኩልን። በቢሯችን ለመፈረምም ማተም ይችላሉ።",
  },
  "agr.privacy": {
    en: "Nothing is stored on this website. Your details are only sent when you open Telegram or WhatsApp.",
    am: "በዚህ ድረ-ገጽ ላይ ምንም መረጃ አይቀመጥም። መረጃዎ የሚላከው ቴሌግራም ወይም ዋትስአፕ ሲከፍቱ ብቻ ነው።",
  },
  "agr.s1": { en: "Renter Identity & Address", am: "የተከራይ መረጃ እና አድራሻ" },
  "agr.name": { en: "Full Name", am: "የተከራይ ሙሉ ስም" },
  "agr.phone": { en: "Phone Number", am: "ስልክ ቁጥር" },
  "agr.subcity": { en: "Sub-City", am: "ክፍለ ከተማ (ክ/ከ)" },
  "agr.woreda": { en: "Woreda", am: "ወረዳ" },
  "agr.house": { en: "House No.", am: "የቤት ቁጥር" },
  "agr.s2": { en: "Agreed Booking Summary", am: "የተስማሙበት አገልግሎት" },
  "agr.date": { en: "Service Date", am: "አገልግሎት የሚሰጥበት ቀን" },
  "agr.vehicles": { en: "Agreed Vehicle(s) & Quantity", am: "የመኪናው አይነት እና ብዛት" },
  "agr.selectVehicle": { en: "Select a vehicle", am: "መኪና ይምረጡ" },
  "agr.addVehicle": { en: "Add another vehicle", am: "ሌላ መኪና ጨምር" },
  "agr.removeVehicle": { en: "Remove vehicle", am: "መኪናውን አስወግድ" },
  "agr.fewer": { en: "Fewer", am: "ቀንስ" },
  "agr.more": { en: "More", am: "ጨምር" },
  "agr.total": { en: "Agreed Total (Optional)", am: "የተስማሙበት ጠቅላላ ዋጋ (አማራጭ)" },
  "agr.totalShort": { en: "Agreed Total", am: "ጠቅላላ ዋጋ" },
  "agr.totalHint": {
    en: "Only if you’ve already agreed a price with us. In Birr (ETB).",
    am: "ዋጋው ላይ አስቀድመው ከተስማሙ ብቻ ይሙሉ። በብር።",
  },
  "agr.deposit": { en: "50% Deposit", am: "50% ቅድሚያ ክፍያ" },
  "agr.balance": { en: "Remaining 50%", am: "ቀሪ 50%" },
  "agr.s3": { en: "Wedding Itinerary", am: "የሠርግ ፕሮግራም ዝርዝር" },
  "agr.s3hint": {
    en: "Fill in what you know now. The final itinerary is due at least 5 days before the event.",
    am: "አሁን የሚያውቁትን ይሙሉ። የመጨረሻው ፕሮግራም ከዝግጅቱ ቢያንስ 5 ቀን በፊት መረጋገጥ አለበት።",
  },
  "agr.groom": { en: "Groom’s House", am: "የወንድ ቤት" },
  "agr.bride": { en: "Bride’s House", am: "የሴት ቤት" },
  "agr.photo": { en: "Photo-Shoot Location", am: "ፎቶ ቦታ" },
  "agr.venue": { en: "Wedding Ceremony / Reception Venue", am: "የሠርግ ሥነ ሥርዓት ቦታ" },
  "agr.end": { en: "Program End Location & Time", am: "የፕሮግራሙ ፍፃሜ ቦታ እና ሰዓት" },
  "agr.mels": { en: "Mels Day Details", am: "መልስ" },
  "agr.s4": { en: "Official Rental Terms", am: "የኪራይ ውል ህጎች" },
  "agr.t1.title": { en: "Service & Fuel", am: "አገልግሎት እና ነዳጅ" },
  "agr.t1.body": {
    en: "The vehicle is delivered at the agreed time and place with a chauffeur and fuel within Addis Ababa. Out-of-town trips require a separate agreement.",
    am: "መኪናው በተስማማንበት ሰዓትና ቦታ ከነሹፌሩና ከነነዳጁ በአዲስ አበባ ውስጥ አገልግሎት ይሰጣል። ከከተማ ውጭ ለሚደረግ ጉዞ የተለየ ስምምነት ያስፈልጋል።",
  },
  "agr.t2.title": { en: "Event Use & 5-Day Notice", am: "ለዝግጅቱ ብቻ መጠቀም እና የ5 ቀን ማሳወቂያ" },
  "agr.t2.body": {
    en: "The vehicle is used strictly for the agreed wedding event and may not be subleased. The final itinerary must be confirmed at least 5 days before the event.",
    am: "መኪናው ለተስማማንበት የሠርግ ዝግጅት ብቻ ያገለግላል፤ ለሌላ ሰው ማከራየት አይቻልም። የመጨረሻው የፕሮግራም ዝርዝር ከዝግጅቱ ቢያንስ 5 ቀን በፊት መረጋገጥ አለበት።",
  },
  "agr.t3.title": { en: "50% Deposit & 6-Day Balance", am: "50% ቅድሚያ ክፍያ እና ቀሪው ከ6 ቀን በፊት" },
  "agr.t3.body": {
    en: "A 50% advance payment reserves the vehicles. The remaining 50% is paid 6 days prior to the wedding date. Payments are non-refundable once the vehicles are reserved.",
    am: "50% ቅድሚያ ክፍያ መኪኖቹን ያስይዛል። ቀሪው 50% ከሠርጉ ቀን 6 ቀን በፊት ይከፈላል። መኪኖቹ ከተያዙ በኋላ የተከፈለ ገንዘብ ተመላሽ አይሆንም።",
  },
  "agr.confirm": {
    en: "I confirm these details are accurate and agree to the rental terms above.",
    am: "እነዚህ ዝርዝሮች ትክክል መሆናቸውን አረጋግጣለሁ፤ ከላይ በተጠቀሱት የኪራይ ውል ህጎችም እስማማለሁ።",
  },
  "agr.confirmed": {
    en: "The renter confirmed these details and agreed to the rental terms.",
    am: "ተከራዩ ዝርዝሮቹን አረጋግጧል፤ በኪራይ ውል ህጎቹም ተስማምቷል።",
  },
  "agr.submit": { en: "Review agreement", am: "ውሉን ያረጋግጡ" },
  "agr.ready.title": { en: "Agreement ready, {name}.", am: "ውሉ ተዘጋጅቷል፣ {name}።" },
  "agr.ready.body": {
    en: "Check the details below, then send them to us. Your booking is reserved once we confirm your 50% deposit.",
    am: "ከታች ያለውን ዝርዝር ያረጋግጡና ይላኩልን። 50% ቅድሚያ ክፍያዎ ሲረጋገጥ ትዕዛዝዎ ይያዛል።",
  },
  "agr.sendTelegram": { en: "Send Contract Details on Telegram", am: "የውሉን ዝርዝር በቴሌግራም ይላኩ" },
  "agr.sendWhatsapp": { en: "Send Contract Details on WhatsApp", am: "የውሉን ዝርዝር በዋትስአፕ ይላኩ" },
  "agr.copy": { en: "Copy Text", am: "ጽሑፉን ቅዳ" },
  "agr.copied": { en: "Copied", am: "ተቀድቷል" },
  "agr.print": { en: "Print Agreement Sheet", am: "የውል ቅጹን ያትሙ" },
  "agr.err.name": { en: "Please enter the renter’s full name.", am: "እባክዎ የተከራዩን ሙሉ ስም ያስገቡ።" },
  "agr.err.phone": { en: "Please enter a valid phone number.", am: "እባክዎ ትክክለኛ ስልክ ቁጥር ያስገቡ።" },
  "agr.err.date": { en: "Please choose the service date.", am: "እባክዎ አገልግሎቱ የሚሰጥበትን ቀን ይምረጡ።" },
  "agr.err.datePast": { en: "The service date can’t be in the past.", am: "አገልግሎቱ የሚሰጥበት ቀን ያለፈ ሊሆን አይችልም።" },
  "agr.err.vehicles": { en: "Please select at least one vehicle.", am: "እባክዎ ቢያንስ አንድ መኪና ይምረጡ።" },
  "agr.err.agree": { en: "Please tick the box to agree to the rental terms.", am: "እባክዎ በኪራይ ውል ህጎቹ ለመስማማት ሳጥኑን ምልክት ያድርጉ።" },
  "agr.err.summary": { en: "Please check the highlighted fields.", am: "እባክዎ ምልክት የተደረገባቸውን ቦታዎች ያስተካክሉ።" },
  "agr.sheet.renterSign": { en: "Renter’s Signature", am: "የተከራይ ፊርማ" },
  "agr.sheet.ownerSign": { en: "Sure.Galaxy Signature & Stamp", am: "የአከራይ ፊርማ እና ማህተም" },
  "agr.sheet.signDate": { en: "Date", am: "ቀን" },

  /* ───────── 404 & misc ───────── */
  "404.eyebrow": { en: "404 · Wrong turn", am: "404 · የተሳሳተ መንገድ" },
  "404.title": { en: "This road doesn’t lead anywhere.", am: "ይህ መንገድ የትም አያደርስም።" },
  "404.body": { en: "The page you’re looking for has moved or never existed.", am: "የፈለጉት ገጽ ተዛውሯል ወይም የለም።" },
  "404.back": { en: "Back to the fleet", am: "ወደ መኪኖቹ ይመለሱ" },
});

export type TKey = keyof typeof translations;
export type TVars = Record<string, string | number>;

/** Looks up copy in an explicit language and fills in {variables}. */
export function translate(lang: Lang, key: TKey, vars?: TVars): string {
  const text = translations[key][lang];
  return vars ? text.replace(/\{(\w+)\}/g, (match, name: string) => String(vars[name] ?? match)) : text;
}

/** Amharic for fixed data values. Missing entries fall back to English. */
export const DATA_AM: Readonly<Record<string, string>> = {
  // Categories
  Sedan: "ሴዳን",
  SUV: "ኤስዩቪ",
  Economy: "ኢኮኖሚ",
  Limousine: "ሊሞዚን",
  // Transmission & fuel
  Automatic: "አውቶማቲክ",
  Manual: "ማንዋል",
  Petrol: "ቤንዚን",
  Diesel: "ናፍጣ",
  Hybrid: "ሃይብሪድ",
  // Business hours
  Monday: "ሰኞ",
  Tuesday: "ማክሰኞ",
  Wednesday: "ረቡዕ",
  Thursday: "ሐሙስ",
  Friday: "ዓርብ",
  Saturday: "ቅዳሜ",
  Sunday: "እሑድ",
  "By appointment": "በቀጠሮ",
  // Amenities
  "Air conditioning": "አየር ማቀዝቀዣ (AC)",
  "Climate control": "የአየር ሙቀት መቆጣጠሪያ",
  "Chauffeur available": "ሹፌር ይገኛል",
  "Chauffeur included": "ሹፌር ተካቷል",
  "Self-drive": "ያለ ሹፌር",
  "Self-drive or chauffeur": "ያለ ሹፌር ወይም ከሹፌር ጋር",
  "Event / ribbon ready": "ለዝግጅትና ለሪባን ዝግጁ",
  "Leather interior": "የቆዳ ወንበር",
  "Matched convoy sets": "ተመሳሳይ የአጀብ መኪኖች",
  "Lounge seating": "የላውንጅ መቀመጫ",
  "Sound system": "የድምፅ ሲስተም",
  "Bluetooth audio": "ብሉቱዝ ኦዲዮ",
  "4×4": "4×4",
  "Third-row seating": "ሦስተኛ ረድፍ መቀመጫ",
  "Roof rails": "የጣሪያ ሐዲድ",
  "Fuel efficient": "ነዳጅ ቆጣቢ",
  "Easy parking": "ለማቆም ቀላል",
};

export interface VehicleCopy {
  highlight?: string;
  summary: string;
  description: string;
}

export const VEHICLE_AM: Readonly<Record<string, VehicleCopy>> = {
  "mercedes-e-class-black": {
    highlight: "መለያችን የሆነ የሠርግና የክብር አጀብ",
    summary: "የSure.Galaxy ጥቁር መርሰዲስ ቤንዝ ኢ-ክላስ — የሠርግና የክብር አጀቦቻችን መለያ መኪና።",
    description:
      "አንጸባራቂ ጥቁር፣ ከእያንዳንዱ አገልግሎት በፊት በጥንቃቄ የሚጸዳ እና በተመሳሳይ ስብስብ የሚገኝ — ኢ-ክላስ ኤግዚኪዩቲቭ የSure.Galaxy አጀብ ልብ ነው። ለክብር አቀባበል አንዱን ይያዙ፣ ወይም ከሙሽራዋ መኪና ኋላ ብዙዎቹን አሰልፈው የአዲስ አበባን ዓይን የሚስብ አጀብ ይፍጠሩ።",
  },
  "chrysler-300c-stretch-limousine": {
    highlight: "ዋናው የሙሽራና የክብር ሊሞዚን",
    summary: "ነጩ ክራይስለር 300C ረጅም ሊሞዚን — ለሙሽራና ለሚዜዎች እንዲሁም ለክብር ዝግጅቶች ቀዳሚ ምርጫ።",
    description:
      "አገባብዎን የማይረሳ ያድርጉት። ነጩ ክራይስለር 300C ሊሞዚን እስከ ስምንት ሰው በምቹ የላውንጅ መቀመጫ ይይዛል፤ ለሙሽራዋና ለሚዜዎቿ ቀሚስም በቂ ቦታ አለው። ሁልጊዜ ከባለሙያ ሹፌር ጋር ይቀርባል፤ ሲጠይቁም በመረጡት መልክ ይዋባል።",
  },
  "hummer-h2-white": {
    highlight: "ግርማ ያለው የክብር ኤስዩቪ",
    summary: "ነጭ ሃመር H2 — ለክብር አቀባበልና ለየት ላለ የሠርግ አገባብ ተወዳዳሪ የሌለው ግርማ።",
    description:
      "እንደ ሃመር H2 መምጣትን የሚያበስር የለም። ከሙሽራ መኪኖቻችን ጋር እንዲስማማ ነጭ ሲሆን፣ ለሙሽራው ሚዜዎች፣ ለክብር እንግዶች እና አጀቡ እንዲታወስ ለሚፈልግ ሁሉ ይስማማል። ሹፌር ይገኛል።",
  },
  "chrysler-300c-white": {
    highlight: "ነጭ የክብር ሴዳን",
    summary: "ነጩ ክራይስለር 300C ሴዳን — ለሠርግም ለሥራ ጉዞም የሚሆን ግርማ ያለው መኪና።",
    description:
      "ረጅም ኮፈን፣ ቀጥ ያለ ግሪል እና በፎቶ ላይ የሚያምር ነጭ ቀለም፦ 300C ሴዳን እንደ ሙሽራ መኪና፣ እንደ አጀብ መሪ ወይም እንደ ክብር መኪና ያገለግላል። ሰፊ፣ ምቹ እና ለዝግጅት ዝግጁ ነው።",
  },
  "lincoln-town-car-limousine": {
    highlight: "ክላሲክ የሙሽራ ሊሞዚን",
    summary: "ክላሲኩ ነጭ ሊንከን ታውን ካር — ለሙሽራና ለሚዜዎች ጊዜ የማይሽረው ውበት።",
    description:
      "ሊንከን ታውን ካር የሊሞዚን ዋነኛ መልክ ነው። ነጩ መኪናችን እስከ ስምንት ሰው ይይዛል፣ ከባለሙያ ሹፌር ጋር ይመጣል፤ ለልዩ ቀንዎም በሪባንና በአበባ ማስዋብ ይቻላል።",
  },
  "mercedes-230": {
    highlight: "ክላሲክ ነጭ አጀብ (W124)",
    summary: "ነጩ W124 230E — ቀላልና ውብ መልክ ያለው፣ የክላሲክ የሠርግ አጀብ ዋና መኪና።",
    description:
      "W124 እስከ ዛሬ ከተሠሩት በጣም ተወዳጅ የመርሰዲስ ቤንዝ ቅርጾች አንዱ ነው። ነጩ 230 ከሙሽራዋ መኪና ጎን በፎቶ ላይ ያምራል፤ ለአጀብም በተመሳሳይ ስብስብ ይገኛል። አውቶማቲክ ማርሽ፣ ሰፊ የኋላ መቀመጫ እና የተረጋጋ ጉዞ አለው።",
  },
  "mercedes-smiling": {
    highlight: "ተወዳጅ የክብርና የሠርግ መኪና (W210)",
    summary: "በሁለት ክብ መብራቶቹ የሚታወቀው ጥቁር W210 ኢ-ክላስ — ለክብር አቀባበልና ለሠርግ ጊዜ የማይሽረው ምርጫ።",
    description:
      "በልዩ ሞላላ መብራቶቹ — “ፈገግ ባለ” ገጽታው — የሚታወቀው W210 ኢ-ክላስ የተረጋጋና የሚያስተማምን ግርማ አለው። ጥቁሮቹ መኪኖቻችን ሁልጊዜ የጸዱና ለዝግጅት የተዘጋጁ ናቸው፤ የመርሰዲስን ምቾት ከለስላሳ አውቶማቲክ ማርሽ ጋር ያጣምራሉ። ለብቻው ወይም እንደ አጀብ አካል ይያዙት።",
  },
  "toyota-land-cruiser-prado-txl": {
    summary: "ሰባት መቀመጫ፣ የናፍጣ ሞተር እና ለኢትዮጵያ መንገዶች የሚሆን አስተማማኝነት።",
    description:
      "ፕራዶ TXL ምቾትንና አቅምን ያጣምራል፦ ለከተማ ምቹ የውስጥ ክፍል፣ ለክልል ጉዞ ደግሞ ከፍታና የናፍጣ አቅም። ለቤተሰብ፣ ለመስክ ቡድኖች እና ከከተማ ውጭ ለሚደረጉ ዝግጅቶች ተመራጭ ነው።",
  },
  "toyota-land-cruiser-v8": {
    summary: "ለክብር አጃቢዎችና ለረጅም ጉዞ የሚሆን ሙሉ ግርማና ምቾት።",
    description:
      "V8 ላንድ ክሩዘር ለዲፕሎማቶች፣ ለመንግሥታዊ ያልሆኑ ድርጅቶችና ለክብር እንግዶች የሚመረጥ ትልቅ መኪና ነው። ግርማ ያለው፣ ጸጥ ያለ የውስጥ ክፍልና የረጅም ጉዞ አቅም አለው። አሁን ተይዟል — ቀጣይ ክፍት ቀናትን ለማወቅ ይጻፉልን።",
  },
  "toyota-corolla": {
    summary: "አስተማማኝ፣ ነዳጅ ቆጣቢ እና ለመንዳት ቀላል — ለዕለታዊ የከተማ ጉዞ።",
    description:
      "ኮሮላ ለዕለታዊ ጉዳዮች፣ ቤተሰብ ለመጠየቅ ወይም ለአንድ ሳምንት የከተማ ስብሰባዎች አስተማማኝ ምርጫ ነው። ነዳጅ ቆጣቢ፣ ምቹ እና በአውቶማቲክ ማርሹ ለመንዳት ቀላል ነው።",
  },
  "toyota-yaris-vitz": {
    summary: "በጣም ተመጣጣኙ አማራጫችን — ቀልጣፋ፣ ነዳጅ ቆጣቢ እና ለማቆም ቀላል።",
    description:
      "ለጠባብ የከተማ መንገዶች የሚሆን እና ነዳጅ የሚቆጥብ — ያሪስ / ቪትዝ በአነስተኛ ወጪ ለመንቀሳቀስ ይመቻል። ሙሉ ቁጥጥር ለሚፈልጉ አሽከርካሪዎች ማንዋል ማርሽ አለው።",
  },
};
