export type LangCode = "en" | "hi" | "mr" | "kok";

export interface LanguageOption {
  code: LangCode;
  name: string;
  nativeName: string;
  short: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: "en", name: "English", nativeName: "English", short: "EN" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी", short: "हिं" },
  { code: "mr", name: "Marathi", nativeName: "मराठी", short: "म" },
  { code: "kok", name: "Konkani", nativeName: "कोंकणी", short: "कों" },
];

export interface UiStrings {
  meta: {
    title: string;
    description: string;
  };
  social: {
    officialProfilesLabel: string;
    xTwitter: string;
    xHandle: string;
    facebook: string;
    instagram: string;
    wikipedia: string;
  };
  nav: {
    home: string;
    about: string;
    agenda: string;
    events: string;
    news: string;
    contact: string;
    supportCta: string;
    supportMobileCta: string;
    partyTag: string;
    languageLabel: string;
    primaryNavLabel: string;
    openMenu: string;
    closeMenu: string;
    logoAlt: string;
  };
  vision: {
    eyebrow: string;
    title: string;
    intro: string;
    readMore: string;
    hideMore: string;
    portraitPill: string;
    portraitRole: string;
  };
  agendaSpotlight: {
    exploreHint: string;
    modalEyebrow: string;
    exploreSection: string;
    close: string;
    prioritiesPill: string;
    prioritiesTitle: string;
    prioritiesSub: string;
  };
  stories: {
    eyebrow: string;
    title: string;
    prevLabel: string;
    nextLabel: string;
  };
  involved: {
    eyebrow: string;
    title: string;
    sub: string;
    cta: string;
  };
  events: {
    eyebrow: string;
    title: string;
    viewAll: string;
    register: string;
    rsvpDetails: string;
    backToAll: string;
    aboutSabha: string;
    programAgenda: string;
    confirmAttendance: string;
    registerFree: string;
    registerSub: string;
    confirmedTitle: string;
    confirmedMsgBefore: string;
    confirmedMsgMid: string;
    confirmedMsgAfter: string;
    fullName: string;
    phoneNumber: string;
    phonePlaceholder: string;
    confirmSeat: string;
  };
  news: {
    eyebrow: string;
    title: string;
    allStories: string;
    backToAll: string;
    followLive: string;
    allCat: string;
  };
  support: {
    eyebrow: string;
    title: string;
    sub: string;
    enrolledLabel: string;
    constituenciesActive: string;
    goalText: string;
    reachedText: string;
    cta: string;
    pageTitle: string;
    pageSub: string;
    pageCardDesc: string;
    pledgeEyebrow: string;
    chooseContribution: string;
    thankYouTitle: string;
    thankYouMsgBefore: string;
    thankYouMsgAfter: string;
    makeAnother: string;
    yourFullName: string;
    emailOrMobile: string;
    recordPledge: string;
    volunteerHours: string;
    progressAria: string;
    tiers: string[];
  };
  faq: {
    eyebrow: string;
    title: string;
    sub: string;
  };
  bottomCta: {
    eyebrow: string;
    title: string;
    sub: string;
    cta: string;
  };
  footer: {
    bio: string;
    leadershipCol: string;
    navigateCol: string;
    resourcesCol: string;
    ourTeam: string;
    communityStories: string;
    featuredTownHall: string;
    featuredStory: string;
    supportMovement: string;
    faq: string;
    pressReleases: string;
    politicalJourney: string;
    publicProfile: string;
    copyright: string;
    designedBy: string;
    privacyPolicy: string;
    terms: string;
  };
  subpages: {
    aboutEyebrow: string;
    aboutTitle: string;
    aboutSub: string;
    bioEyebrow: string;
    bioHeading: string;
    bioP1: string;
    bioP2: string;
    educationLabel: string;
    educationVal: string;
    residenceLabel: string;
    residenceVal: string;
    officialRefLabel: string;
    wikiBio: string;
    coreValues: string;
    whatWeStandFor: string;
    serviceRecord: string;
    timelineTitle: string;
    gpccOrgEyebrow: string;
    meetOrgTitle: string;
    viewFullStructure: string;
    agendaPageEyebrow: string;
    agendaPageTitle: string;
    agendaPageSub: string;
    eventsPageEyebrow: string;
    eventsPageTitle: string;
    eventsPageSub: string;
    allFilter: string;
    northGoa: string;
    southGoa: string;
    newsPageEyebrow: string;
    newsPageTitle: string;
    newsPageSub: string;
    contactEyebrow: string;
    contactTitle: string;
    contactSub: string;
    gpccHq: string;
    directChannels: string;
    officialHandles: string;
    joinEyebrow: string;
    sendMsgTitle: string;
    thankYouStanding: string;
    submitAnother: string;
    yourName: string;
    contactPlaceholder: string;
    goaConstituency: string;
    howToHelp: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    teamEyebrow: string;
    teamTitle: string;
    teamSub: string;
    storiesPageEyebrow: string;
    storiesPageSub: string;
    faqPageEyebrow: string;
    faqPageSub: string;
    legalEyebrow: string;
    privacyTitle: string;
    termsTitle: string;
    privacySub: string;
    termsSub: string;
    privacyBody: string;
    termsBody: string;
    legalContact: string;
    notFoundEyebrow: string;
    notFoundTitle: string;
    notFoundSub: string;
    backToHome: string;
    recordedMsgBefore: string;
    recordedMsgAfter: string;
  };
}

export const UI_TRANSLATIONS: Record<LangCode, UiStrings> = {
  en: {
    meta: {
      title: "Girish Chodankar — Goa Pradesh Congress Committee (INC)",
      description:
        "Official portal for Girish Chodankar, President of the Goa Pradesh Congress Committee (INC) and Permanent Invitee to the Congress Working Committee.",
    },
    social: {
      officialProfilesLabel: "Official Social Profiles",
      xTwitter: "X (Twitter)",
      xHandle: "X (@girishgoaINC)",
      facebook: "Facebook",
      instagram: "Instagram",
      wikipedia: "Wikipedia",
    },
    nav: {
      home: "Home",
      about: "About Us",
      agenda: "Agenda",
      events: "Events",
      news: "News",
      contact: "Contact",
      supportCta: "Support INC",
      supportMobileCta: "Support Movement",
      partyTag: "Indian National Congress · Goa",
      languageLabel: "Language",
      primaryNavLabel: "Primary Navigation",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      logoAlt: "Indian National Congress Logo",
    },
    vision: {
      eyebrow: "The Vision",
      title: "The Vision For Tomorrow",
      intro:
        "Our campaign is grounded in a simple truth: real leadership means showing up at the booth level, listening deeply to Goan families, and following through.",
      readMore: "Read the full policy",
      hideMore: "Hide policy details",
      portraitPill: "Indian National Congress · Goa",
      portraitRole: "GPCC President & CWC Permanent Invitee",
    },
    agendaSpotlight: {
      exploreHint: "Explore INC Goa",
      modalEyebrow: "Goa Pradesh Congress Committee",
      exploreSection: "Explore Section",
      close: "Close",
      prioritiesPill: "Indian National Congress · Our Priorities",
      prioritiesTitle: "Agenda For A Stronger Goa",
      prioritiesSub:
        "Six core commitments shaped by thousands of conversations with families, youth, and workers across North and South Goa.",
    },
    stories: {
      eyebrow: "Community Stories",
      title: "Real People. Real Impact.",
      prevLabel: "Previous story",
      nextLabel: "Next story",
    },
    involved: {
      eyebrow: "Get Involved",
      title: "Be Part Of The Movement",
      sub: "Grassroots organizing builds Goa's future. Join dedicated volunteers, youth activists, and block workers making an impact in every taluka today.",
      cta: "Become a Volunteer",
    },
    events: {
      eyebrow: "Upcoming Events",
      title: "Meet Us In Your Community",
      viewAll: "View All",
      register: "Register",
      rsvpDetails: "RSVP & Details",
      backToAll: "Back to All Events",
      aboutSabha: "About This Sabha",
      programAgenda: "Program Agenda",
      confirmAttendance: "Confirm Attendance",
      registerFree: "Register for Free",
      registerSub:
        "Reserve your seat and receive updates from the Goa Congress organizing team.",
      confirmedTitle: "Registration Confirmed",
      confirmedMsgBefore: "Thank you, ",
      confirmedMsgMid: ". We look forward to welcoming you at ",
      confirmedMsgAfter: " on ",
      fullName: "Full Name",
      phoneNumber: "Phone Number / WhatsApp",
      phonePlaceholder: "+91 98220 XXXXX",
      confirmSeat: "Confirm Seat",
    },
    news: {
      eyebrow: "Press & Dispatches",
      title: "Latest News & Updates",
      allStories: "All stories",
      backToAll: "Back to All News",
      followLive: "Follow live statements directly on official channels:",
      allCat: "All",
    },
    support: {
      eyebrow: "Support INC Goa",
      title: "Your Voice & Support Makes It Real",
      sub: "Every contribution and volunteer pledge fuels booth outreach, youth town halls, and citizen advocacy across Goa. Join thousands of Goans backing an accountable Indian National Congress vision.",
      enrolledLabel: "Citizens Enrolled Statewide",
      constituenciesActive: "40 Constituencies Active",
      goalText: "Movement Goal: 50,000 Goan Households",
      reachedText: "65% Reached",
      cta: "Join & Support Now",
      pageTitle: "Stand With Goa Congress",
      pageSub:
        "Grassroots movements run on the strength of ordinary citizens. Join 32,450+ Goan supporters backing transparent leadership.",
      pageCardDesc:
        "Every pledge directly strengthens booth-level voter outreach, Goa Youth Employment town halls, and legal defense of Goa's land and Mhadei waters.",
      pledgeEyebrow: "Pledge Your Support",
      chooseContribution: "Choose Your Contribution",
      thankYouTitle: "Thank You for Your Pledge",
      thankYouMsgBefore: "Your ",
      thankYouMsgAfter:
        " pledge for the Goa Pradesh Congress Committee movement has been noted. Our Panaji office will follow up with official INC receipt details.",
      makeAnother: "Make Another Pledge",
      yourFullName: "Your Full Name",
      emailOrMobile: "Email or Mobile Number",
      recordPledge: "Record Pledge",
      volunteerHours: "Volunteer Hours",
      progressAria: "Movement outreach progress",
      tiers: ["₹500", "₹1,000", "₹2,500", "₹5,000", "Volunteer Hours"],
    },
    faq: {
      eyebrow: "FAQ's",
      title: "Questions & Answers",
      sub: "Have something else on your mind? Reach our Goa Pradesh Congress Committee headquarters or official channels directly.",
    },
    bottomCta: {
      eyebrow: "Indian National Congress · Goa",
      title: "Together We Build A Better Goa",
      sub: "The time for accountable leadership is now. Stand with Girish Chodankar and help write the next chapter of Goa's shared story.",
      cta: "Join The Movement",
    },
    footer: {
      bio: "President, Goa Pradesh Congress Committee (INC) & Permanent Invitee to the Congress Working Committee. Dedicated to Goan youth, land protection, and transparent grassroots governance across all 40 constituencies.",
      leadershipCol: "Leadership",
      navigateCol: "Navigate",
      resourcesCol: "Resources",
      ourTeam: "Our Team",
      communityStories: "Community Stories",
      featuredTownHall: "Featured Town Hall",
      featuredStory: "Featured Story",
      supportMovement: "Support Movement",
      faq: "FAQ",
      pressReleases: "Press Releases",
      politicalJourney: "Political Journey",
      publicProfile: "Public Profile",
      copyright: "Girish Chodankar · Goa Pradesh Congress Committee (INC).",
      designedBy: "Designed by",
      privacyPolicy: "Privacy Policy",
      terms: "Terms & Conditions",
    },
    subpages: {
      aboutEyebrow: "About Girish Chodankar",
      aboutTitle: "About Us",
      aboutSub:
        "From a teacher in Curchorem and Comba booth worker to President of the Goa Pradesh Congress Committee and Permanent Invitee to the Congress Working Committee.",
      bioEyebrow: "Biography & Roots",
      bioHeading: "Three Decades of Organizational Discipline",
      bioP1:
        "Born into a Bhandari family in Goa to Raya Chodankar, Girish Raya Chodankar earned his M.Com. in Business Management from Goa University (1990) and B.Ed. in Commerce from Annamalai University (1993). Before full-time public service, he taught commerce at a higher secondary school in Curchorem.",
      bioP2:
        "Joining the Indian National Congress in 1989, he rose through every layer of the party—Margao Municipal Councillor (1995), Goa Pradesh Youth Congress President (2000–2008), AICC Secretary & NSUI National In-Charge (2013), Permanent Invitee to the CWC (2023), and AICC In-Charge for Northeast states as well as Tamil Nadu & Puducherry—before returning to lead Goa Congress as GPCC President in May 2026.",
      educationLabel: "Education",
      educationVal: "M.Com. (Goa University) · B.Ed. (Annamalai University)",
      residenceLabel: "Residence",
      residenceVal: "Gogol, Margao, South Goa",
      officialRefLabel: "Official Reference",
      wikiBio: "Wikipedia Biography",
      coreValues: "Core Values",
      whatWeStandFor: "What We Stand For",
      serviceRecord: "Service Record",
      timelineTitle: "Political Journey (1989 – Present)",
      gpccOrgEyebrow: "Goa Pradesh Congress Committee",
      meetOrgTitle: "Meet Our Party Organization",
      viewFullStructure: "View Full Structure",
      agendaPageEyebrow: "Goa Pradesh Congress Committee · Manifesto",
      agendaPageTitle: "Agenda For A Stronger Goa",
      agendaPageSub:
        "Explore our grassroots impact and six core commitments for Goan youth, land protection, livelihoods, and accountable governance. Click any floating card to inspect details.",
      eventsPageEyebrow: "Goa Outreach Calendar",
      eventsPageTitle: "Campaign Events",
      eventsPageSub:
        "Join Girish Chodankar and Goa Congress leaders at public sabhas, youth dialogues, and booth karyakarta samelans.",
      allFilter: "All",
      northGoa: "North Goa",
      southGoa: "South Goa",
      newsPageEyebrow: "Press & Dispatches",
      newsPageTitle: "Latest News & Updates",
      newsPageSub:
        "Policy announcements, press statements, and updates from Girish Chodankar and the Goa Pradesh Congress Committee.",
      contactEyebrow: "Connect & Volunteer",
      contactTitle: "Contact Us",
      contactSub:
        "Reach Congress House in Panaji, share a local constituency concern, or volunteer with Girish Chodankar's grassroots team.",
      gpccHq: "GPCC Headquarters",
      directChannels: "Direct Channels",
      officialHandles: "Official Handles",
      joinEyebrow: "Join The Movement",
      sendMsgTitle: "Send a Message or Volunteer",
      thankYouStanding: "Thank you for standing with Goa Congress",
      submitAnother: "Submit Another Inquiry",
      yourName: "Your Name",
      contactPlaceholder: "you@example.com / +91...",
      goaConstituency: "Goa Constituency",
      howToHelp: "How You Want to Help",
      messageLabel: "Message or Constituency Issue",
      messagePlaceholder:
        "Tell us about your neighbourhood or how you'd like to contribute...",
      submitBtn: "Submit to GPCC Team",
      teamEyebrow: "Organization",
      teamTitle: "Our Team & Wings",
      teamSub:
        "Working across every taluka of North and South Goa to build an accountable, citizen-led Congress movement.",
      storiesPageEyebrow: "Community Voices",
      storiesPageSub:
        "Stories from Goan students, business owners, and block organizers working alongside Girish Chodankar.",
      faqPageEyebrow: "Information",
      faqPageSub:
        "Answers about volunteering, Goa Pradesh Congress Committee priorities, and reaching Girish Chodankar's office.",
      legalEyebrow: "Information",
      privacyTitle: "Privacy Policy",
      termsTitle: "Terms & Conditions",
      privacySub:
        "Official portal guidelines for Girish Chodankar — Goa Pradesh Congress Committee (INC).",
      termsSub:
        "Official portal terms for Girish Chodankar — Goa Pradesh Congress Committee (INC).",
      privacyBody:
        "Citizen details submitted via volunteer, event RSVP, or contact forms on this portal are used solely to coordinate Goa Pradesh Congress Committee civic outreach, town hall invitations, and constituency support.",
      termsBody:
        "This informational portal presents verified biographical details, policy priorities, and public outreach channels for Girish Chodankar, President of the Goa Pradesh Congress Committee (INC).",
      legalContact: "For queries or updates, contact ",
      notFoundEyebrow: "404 Page",
      notFoundTitle: "Page Not Found",
      notFoundSub:
        "The page you are looking for may have moved. Return to the main Goa Congress portal to explore our vision, events, and updates.",
      backToHome: "Back to Home",
      recordedMsgBefore: "We have recorded your submission for ",
      recordedMsgAfter: ". Our GPCC coordinator will connect with you shortly.",
    },
  },

  hi: {
    meta: {
      title: "गिरीश चोडणकर — गोवा प्रदेश कांग्रेस कमेटी (भारतीय राष्ट्रीय कांग्रेस)",
      description:
        "गोवा प्रदेश कांग्रेस कमेटी (INC) के अध्यक्ष और कांग्रेस कार्यसमिति (CWC) के स्थायी आमंत्रित सदस्य गिरीश चोडणकर का आधिकारिक पोर्टल।",
    },
    social: {
      officialProfilesLabel: "आधिकारिक सोशल मीडिया",
      xTwitter: "एक्स (X / Twitter)",
      xHandle: "एक्स (@girishgoaINC)",
      facebook: "फ़ेसबुक",
      instagram: "इंस्टाग्राम",
      wikipedia: "विकिपीडिया",
    },
    nav: {
      home: "मुख्य पृष्ठ",
      about: "परिचय",
      agenda: "एजेंडा",
      events: "कार्यक्रम",
      news: "समाचार",
      contact: "संपर्क",
      supportCta: "कांग्रेस समर्थन",
      supportMobileCta: "आंदोलन से जुड़ें",
      partyTag: "भारतीय राष्ट्रीय कांग्रेस · गोवा",
      languageLabel: "भाषा",
      primaryNavLabel: "मुख्य नेविगेशन",
      openMenu: "मेनू खोलें",
      closeMenu: "मेनू बंद करें",
      logoAlt: "भारतीय राष्ट्रीय कांग्रेस प्रतीक चिह्न",
    },
    vision: {
      eyebrow: "हमारा दृष्टिकोण",
      title: "भविष्य का विज़न",
      intro:
        "हमारा अभियान एक सरल सत्य पर आधारित है: सच्चा नेतृत्व बूथ स्तर पर उपस्थिति दर्ज कराने, गोवा के परिवारों की बात ध्यान से सुनने और उसे पूरा करने में है।",
      readMore: "पूरी नीति पढ़ें",
      hideMore: "विवरण छिपाएं",
      portraitPill: "भारतीय राष्ट्रीय कांग्रेस · गोवा",
      portraitRole: "अध्यक्ष, गोवा प्रदेश कांग्रेस कमेटी व CWC स्थायी आमंत्रित सदस्य",
    },
    agendaSpotlight: {
      exploreHint: "गोवा कांग्रेस जानें",
      modalEyebrow: "गोवा प्रदेश कांग्रेस कमेटी",
      exploreSection: "विभाग देखें",
      close: "बंद करें",
      prioritiesPill: "भारतीय राष्ट्रीय कांग्रेस · हमारी प्राथमिकताएं",
      prioritiesTitle: "सशक्त गोवा का एजेंडा",
      prioritiesSub:
        "उत्तर और दक्षिण गोवा के परिवारों, युवाओं और कामगारों से हुए हजारों संवादों पर आधारित छह प्रमुख संकल्प।",
    },
    stories: {
      eyebrow: "जन-संवाद",
      title: "आम लोग. वास्तविक प्रभाव.",
      prevLabel: "पिछली कहानी",
      nextLabel: "अगली कहानी",
    },
    involved: {
      eyebrow: "जुड़ें",
      title: "आंदोलन का हिस्सा बनें",
      sub: "जमीनी संगठन ही गोवा का भविष्य गढ़ता है। आज ही समर्पित कार्यकर्ताओं, युवा साथियों और ब्लॉक प्रतिनिधियों के साथ हर तालुका में बदलाव लाएं।",
      cta: "स्वयंसेवक बनें",
    },
    events: {
      eyebrow: "आगामी कार्यक्रम",
      title: "अपने क्षेत्र में हमसे मिलें",
      viewAll: "सभी देखें",
      register: "पंजीकरण",
      rsvpDetails: "पंजीकरण व विवरण",
      backToAll: "सभी कार्यक्रमों पर लौटें",
      aboutSabha: "इस सभा के बारे में",
      programAgenda: "कार्यक्रम की रूपरेखा",
      confirmAttendance: "उपस्थिति सुनिश्चित करें",
      registerFree: "निःशुल्क पंजीकरण",
      registerSub:
        "अपनी सीट सुरक्षित करें और गोवा कांग्रेस आयोजन टीम से अपडेट प्राप्त करें।",
      confirmedTitle: "पंजीकरण सफल",
      confirmedMsgBefore: "धन्यवाद, ",
      confirmedMsgMid: "। हम आपका स्वागत करने के लिए उत्सुक हैं — स्थान: ",
      confirmedMsgAfter: ", तिथि: ",
      fullName: "पूरा नाम",
      phoneNumber: "फ़ोन / व्हाट्सएप नंबर",
      phonePlaceholder: "+91 98220 XXXXX",
      confirmSeat: "सीट पक्की करें",
    },
    news: {
      eyebrow: "प्रेस व विज्ञप्तियाँ",
      title: "ताज़ा समाचार और अपडेट",
      allStories: "सभी समाचार",
      backToAll: "सभी समाचारों पर लौटें",
      followLive: "आधिकारिक चैनलों पर सीधे ताज़ा वक्तव्य देखें:",
      allCat: "सभी",
    },
    support: {
      eyebrow: "गोवा कांग्रेस समर्थन",
      title: "आपका साथ और समर्थन बदलाव लाता है",
      sub: "आपका हर सहयोग और संकल्प पूरे गोवा में बूथ संपर्क, युवा संवाद और जन-आंदोलन को मजबूती देता है। जवाबदेह कांग्रेस नेतृत्व के साथ जुड़ें।",
      enrolledLabel: "राज्यभर में जुड़े नागरिक",
      constituenciesActive: "सभी 40 विधानसभा क्षेत्र सक्रिय",
      goalText: "आंदोलन लक्ष्य: 50,000 गोवा परिवार",
      reachedText: "65% पूर्ण",
      cta: "अभी जुड़ें व समर्थन दें",
      pageTitle: "गोवा कांग्रेस के साथ खड़े हों",
      pageSub:
        "जन-आंदोलन आम नागरिकों की ताकत से चलते हैं। पारदर्शी नेतृत्व का समर्थन करने वाले 32,450+ गोवावासियों से जुड़ें।",
      pageCardDesc:
        "हर संकल्प सीधे बूथ-स्तरीय संपर्क, गोवा युवा रोजगार संवाद तथा गोवा की भूमि व म्हादेई नदी की रक्षा को मजबूत करता है।",
      pledgeEyebrow: "अपना समर्थन दर्ज करें",
      chooseContribution: "अपना योगदान चुनें",
      thankYouTitle: "आपके समर्थन के लिए धन्यवाद",
      thankYouMsgBefore: "गोवा प्रदेश कांग्रेस कमेटी आंदोलन के लिए आपका ",
      thankYouMsgAfter:
        " का संकल्प दर्ज कर लिया गया है। पणजी कार्यालय से शीघ्र आपसे संपर्क किया जाएगा।",
      makeAnother: "एक और संकल्प लें",
      yourFullName: "आपका पूरा नाम",
      emailOrMobile: "ईमेल या मोबाइल नंबर",
      recordPledge: "संकल्प दर्ज करें",
      volunteerHours: "स्वयंसेवा समय",
      progressAria: "आंदोलन जनसंपर्क प्रगति",
      tiers: ["₹500", "₹1,000", "₹2,500", "₹5,000", "स्वयंसेवा समय"],
    },
    faq: {
      eyebrow: "सामान्य प्रश्न",
      title: "सवाल और जवाब",
      sub: "मन में कोई अन्य प्रश्न है? हमारे गोवा प्रदेश कांग्रेस कमेटी मुख्यालय या आधिकारिक माध्यमों से सीधे संपर्क करें।",
    },
    bottomCta: {
      eyebrow: "भारतीय राष्ट्रीय कांग्रेस · गोवा",
      title: "मिलकर बनाएं एक बेहतर गोवा",
      sub: "जवाबदेह नेतृत्व का समय अब आ गया है। गिरीश चोडणकर और भारतीय राष्ट्रीय कांग्रेस के साथ जुड़कर गोवा का नया अध्याय लिखें।",
      cta: "आंदोलन से जुड़ें",
    },
    footer: {
      bio: "अध्यक्ष, गोवा प्रदेश कांग्रेस कमेटी (INC) एवं कांग्रेस कार्यसमिति (CWC) के स्थायी आमंत्रित सदस्य। सभी 40 विधानसभा क्षेत्रों में गोवा के युवाओं, भूमि संरक्षण और पारदर्शी शासन के लिए समर्पित।",
      leadershipCol: "नेतृत्व",
      navigateCol: "मुख्य लिंक",
      resourcesCol: "संसाधन",
      ourTeam: "हमारी टीम",
      communityStories: "जन-संवाद",
      featuredTownHall: "प्रमुख टाउन हॉल",
      featuredStory: "प्रमुख समाचार",
      supportMovement: "समर्थन करें",
      faq: "सामान्य प्रश्न",
      pressReleases: "प्रेस विज्ञप्ति",
      politicalJourney: "राजनीतिक यात्रा",
      publicProfile: "सार्वजनिक प्रोफ़ाइल",
      copyright: "गिरीश चोडणकर · गोवा प्रदेश कांग्रेस कमेटी (भारतीय राष्ट्रीय कांग्रेस)।",
      designedBy: "डिज़ाइन:",
      privacyPolicy: "गोपनीयता नीति",
      terms: "नियम एवं शर्तें",
    },
    subpages: {
      aboutEyebrow: "गिरीश चोडणकर परिचय",
      aboutTitle: "हमारे बारे में",
      aboutSub:
        "कुर्कोरेम में एक शिक्षक और कोम्बा बूथ कार्यकर्ता से लेकर गोवा प्रदेश कांग्रेस कमेटी के अध्यक्ष और CWC के स्थायी आमंत्रित सदस्य तक की प्रेरणादायक यात्रा।",
      bioEyebrow: "जीवन परिचय व जड़ें",
      bioHeading: "संगठनात्मक अनुशासन के तीन दशक",
      bioP1:
        "गोवा के भंडारी परिवार में राया चोडणकर के घर जन्मे गिरीश राया चोडणकर ने गोवा विश्वविद्यालय से एम.कॉम. (1990) और अन्नामलाई विश्वविद्यालय से बी.एड. (1993) की उपाधि प्राप्त की। पूर्णकालिक जनसेवा से पूर्व उन्होंने कुर्कोरेम के उच्च माध्यमिक विद्यालय में वाणिज्य शिक्षक के रूप में कार्य किया।",
      bioP2:
        "1989 में भारतीय राष्ट्रीय कांग्रेस से जुड़ने के बाद उन्होंने मडगांव नगर परिषद पार्षद (1995), गोवा प्रदेश युवा कांग्रेस अध्यक्ष (2000–2008), AICC सचिव एवं NSUI राष्ट्रीय प्रभारी (2013), CWC स्थायी आमंत्रित सदस्य (2023) तथा पूर्वोत्तर राज्यों व तमिलनाडु-पुदुचेरी के प्रभारी के रूप में सेवाएं दीं और मई 2026 में पुनः गोवा प्रदेश कांग्रेस अध्यक्ष बने।",
      educationLabel: "शिक्षा",
      educationVal: "एम.कॉम. (गोवा विश्वविद्यालय) · बी.एड. (अन्नामलाई विश्वविद्यालय)",
      residenceLabel: "निवास",
      residenceVal: "गोगोल, मडगांव, दक्षिण गोवा",
      officialRefLabel: "आधिकारिक संदर्भ",
      wikiBio: "विकिपीडिया जीवनी",
      coreValues: "मूल सिद्धांत",
      whatWeStandFor: "हमारे सिद्धांत",
      serviceRecord: "सेवा अभिलेख",
      timelineTitle: "राजनीतिक यात्रा (1989 – वर्तमान)",
      gpccOrgEyebrow: "गोवा प्रदेश कांग्रेस कमेटी",
      meetOrgTitle: "हमारा पार्टी संगठन",
      viewFullStructure: "संपूर्ण संरचना देखें",
      agendaPageEyebrow: "गोवा प्रदेश कांग्रेस कमेटी · घोषणापत्र",
      agendaPageTitle: "सशक्त गोवा का एजेंडा",
      agendaPageSub:
        "गोवा के युवाओं, भूमि संरक्षण, रोजगार और जवाबदेह शासन के लिए हमारे छह प्रमुख संकल्प देखें। विवरण जानने के लिए किसी भी फ्लोटिंग कार्ड पर क्लिक करें।",
      eventsPageEyebrow: "गोवा जनसंपर्क कैलेंडर",
      eventsPageTitle: "अभियान कार्यक्रम",
      eventsPageSub:
        "गिरीश चोडणकर और गोवा कांग्रेस नेताओं की जनसभाओं, युवा संवादों और बूथ कार्यकर्ता सम्मेलनों में शामिल हों।",
      allFilter: "सभी",
      northGoa: "उत्तर गोवा",
      southGoa: "दक्षिण गोवा",
      newsPageEyebrow: "प्रेस व विज्ञप्तियाँ",
      newsPageTitle: "ताज़ा समाचार और अपडेट",
      newsPageSub:
        "गिरीश चोडणकर और गोवा प्रदेश कांग्रेस कमेटी की नीतिगत घोषणाएँ और आधिकारिक अपडेट।",
      contactEyebrow: "संपर्क और स्वयंसेवा",
      contactTitle: "संपर्क करें",
      contactSub:
        "पणजी स्थित कांग्रेस हाउस से संपर्क करें, अपने क्षेत्र की समस्या साझा करें या जमीनी टीम के साथ जुड़ें।",
      gpccHq: "GPCC मुख्यालय",
      directChannels: "सीधे संपर्क माध्यम",
      officialHandles: "आधिकारिक सोशल हैंडल",
      joinEyebrow: "आंदोलन से जुड़ें",
      sendMsgTitle: "संदेश भेजें या स्वयंसेवक बनें",
      thankYouStanding: "गोवा कांग्रेस के साथ खड़े होने के लिए धन्यवाद",
      submitAnother: "एक और संदेश भेजें",
      yourName: "आपका नाम",
      contactPlaceholder: "ईमेल या मोबाइल नंबर",
      goaConstituency: "गोवा विधानसभा क्षेत्र",
      howToHelp: "आप कैसे सहयोग करना चाहते हैं",
      messageLabel: "संदेश या क्षेत्रीय समस्या",
      messagePlaceholder: "अपने क्षेत्र के मुद्दे या योगदान के बारे में लिखें...",
      submitBtn: "GPCC टीम को भेजें",
      teamEyebrow: "संगठन",
      teamTitle: "हमारी टीम और प्रकोष्ठ",
      teamSub:
        "उत्तर और दक्षिण गोवा के हर तालुका में जवाबदेह व जन-केंद्रित कांग्रेस संगठन के निर्माण हेतु कार्यरत।",
      storiesPageEyebrow: "जन-संवाद",
      storiesPageSub:
        "गिरीश चोडणकर के साथ काम कर रहे गोवा के छात्रों, व्यापारियों और ब्लॉक कार्यकर्ताओं के अनुभव।",
      faqPageEyebrow: "जानकारी",
      faqPageSub:
        "स्वयंसेवा, गोवा प्रदेश कांग्रेस की प्राथमिकताओं और संपर्क से जुड़े सामान्य प्रश्नों के उत्तर।",
      legalEyebrow: "जानकारी",
      privacyTitle: "गोपनीयता नीति",
      termsTitle: "नियम एवं शर्तें",
      privacySub:
        "गिरीश चोडणकर — गोवा प्रदेश कांग्रेस कमेटी (INC) पोर्टल के आधिकारिक दिशानिर्देश।",
      termsSub:
        "गिरीश चोडणकर — गोवा प्रदेश कांग्रेस कमेटी (INC) पोर्टल की आधिकारिक शर्तें।",
      privacyBody:
        "इस पोर्टल पर स्वयंसेवा, कार्यक्रम पंजीकरण या संपर्क फ़ॉर्म के माध्यम से प्राप्त नागरिक विवरण केवल गोवा प्रदेश कांग्रेस कमेटी के जनसंपर्क, सभा निमंत्रण और क्षेत्रीय सहायता के लिए उपयोग किए जाते हैं।",
      termsBody:
        "यह सूचनात्मक पोर्टल गोवा प्रदेश कांग्रेस कमेटी (INC) के अध्यक्ष गिरीश चोडणकर की सत्यापित जीवनी, नीतिगत प्राथमिकताओं और आधिकारिक जनसंपर्क माध्यमों को प्रस्तुत करता है।",
      legalContact: "किसी भी जानकारी के लिए संपर्क करें: ",
      notFoundEyebrow: "404 पृष्ठ",
      notFoundTitle: "पृष्ठ उपलब्ध नहीं है",
      notFoundSub:
        "आप जिस पृष्ठ की तलाश कर रहे हैं वह उपलब्ध नहीं है। मुख्य गोवा कांग्रेस पोर्टल पर लौटें।",
      backToHome: "मुख्य पृष्ठ पर लौटें",
      recordedMsgBefore: "हमने क्षेत्र ",
      recordedMsgAfter: " के लिए आपका विवरण दर्ज कर लिया है। हमारे GPCC समन्वयक शीघ्र आपसे संपर्क करेंगे।",
    },
  },

  mr: {
    meta: {
      title: "गिरीश चोडणकर — गोवा प्रदेश काँग्रेस कमिटी (भारतीय राष्ट्रीय काँग्रेस)",
      description:
        "गोवा प्रदेश काँग्रेस कमिटी (INC) चे अध्यक्ष आणि काँग्रेस कार्यकारिणीचे (CWC) स्थायी निमंत्रित सदस्य गिरीश चोडणकर यांचे अधिकृत पोर्टल.",
    },
    social: {
      officialProfilesLabel: "अधिकृत सोशल मीडिया",
      xTwitter: "एक्स (X / Twitter)",
      xHandle: "एक्स (@girishgoaINC)",
      facebook: "फेसबुक",
      instagram: "इन्स्टाग्राम",
      wikipedia: "विकिपीडिया",
    },
    nav: {
      home: "मुख्यपृष्ठ",
      about: "आमच्याबद्दल",
      agenda: "अजेंडा",
      events: "कार्यक्रम",
      news: "बातम्या",
      contact: "संपर्क",
      supportCta: "काँग्रेस समर्थन",
      supportMobileCta: "चळवळीत सामील व्हा",
      partyTag: "भारतीय राष्ट्रीय काँग्रेस · गोवा",
      languageLabel: "भाषा",
      primaryNavLabel: "मुख्य सुकाणू",
      openMenu: "मेनू उघडा",
      closeMenu: "मेनू बंद करा",
      logoAlt: "भारतीय राष्ट्रीय काँग्रेस चिन्ह",
    },
    vision: {
      eyebrow: "आमची दृष्टी",
      title: "उद्याच्या गोव्याचे व्हिजन",
      intro:
        "आमची चळवळ एका साध्या सत्यावर आधारलेली आहे: खरे नेतृत्व बूथ पातळीवर उभे राहून गोमंतकीय कुटुंबांचे म्हणणे ऐकून घेण्यात आणि शब्द पाळण्यात असते.",
      readMore: "संपूर्ण धोरण वाचा",
      hideMore: "तपशील लपवा",
      portraitPill: "भारतीय राष्ट्रीय काँग्रेस · गोवा",
      portraitRole: "अध्यक्ष, गोवा प्रदेश काँग्रेस कमिटी आणि CWC स्थायी निमंत्रित",
    },
    agendaSpotlight: {
      exploreHint: "INC गोवा पहा",
      modalEyebrow: "गोवा प्रदेश काँग्रेस कमिटी",
      exploreSection: "विभाग पहा",
      close: "बंद करा",
      prioritiesPill: "भारतीय राष्ट्रीय काँग्रेस · आमचे प्राधान्यक्रम",
      prioritiesTitle: "सक्षम गोव्याचा अजेंडा",
      prioritiesSub:
        "उत्तर आणि दक्षिण गोव्यातील कुटुंबे, युवक आणि कामगारांशी झालेल्या हजारो संवादांतून घडलेले सहा मुख्य संकल्प.",
    },
    stories: {
      eyebrow: "लोकभावना",
      title: "सामान्य माणूस. खरा बदल.",
      prevLabel: "मागील अनुभव",
      nextLabel: "पुढील अनुभव",
    },
    involved: {
      eyebrow: "सहभागी व्हा",
      title: "चळवळीचा भाग व्हा",
      sub: "तळागाळातील संघटनच गोव्याचे भविष्य घडवते. प्रत्येक तालुक्यात बदल घडवणाऱ्या कार्यकर्त्यांसह आणि युवकांसह आजच सामील व्हा.",
      cta: "स्वयंसेवक व्हा",
    },
    events: {
      eyebrow: "आगामी कार्यक्रम",
      title: "तुमच्या भागात आम्हाला भेटा",
      viewAll: "सर्व पहा",
      register: "नोंदणी करा",
      rsvpDetails: "नोंदणी व तपशील",
      backToAll: "सर्व कार्यक्रमांकडे परत",
      aboutSabha: "या सभेविषयी",
      programAgenda: "कार्यक्रमाची रूपरेषा",
      confirmAttendance: "उपस्थिती निश्चित करा",
      registerFree: "मोफत नोंदणी करा",
      registerSub:
        "तुमची जागा आरक्षित करा आणि गोवा काँग्रेस आयोजन समितीकडून अद्यतने मिळवा.",
      confirmedTitle: "नोंदणी पूर्ण झाली",
      confirmedMsgBefore: "धन्यवाद, ",
      confirmedMsgMid: ". आम्ही आपले स्वागत करण्यास उत्सुक आहोत — ठिकाण: ",
      confirmedMsgAfter: ", दिनांक: ",
      fullName: "पूर्ण नाव",
      phoneNumber: "फोन / व्हॉट्सॲप क्रमांक",
      phonePlaceholder: "+९१ ९८२२० XXXXX",
      confirmSeat: "जागा निश्चित करा",
    },
    news: {
      eyebrow: "प्रसिद्धीपत्रके व वार्ता",
      title: "ताज्या बातम्या आणि अद्यतने",
      allStories: "सर्व बातम्या",
      backToAll: "सर्व बातम्यांकडे परत",
      followLive: "अधिकृत माध्यमांवर थेट निवेदने पहा:",
      allCat: "सर्व",
    },
    support: {
      eyebrow: "गोवा काँग्रेस समर्थन",
      title: "तुमचा आवाज आणि पाठिंबाच बळ देतो",
      sub: "तुमचा प्रत्येक सहभाग आणि संकल्प संपूर्ण गोव्यात बूथ संपर्क, युवक सभा आणि लोकहिताच्या कार्याला बळ देतो. जबाबदार काँग्रेस नेतृत्वाच्या पाठीशी उभे राहा.",
      enrolledLabel: "राज्यभरात जोडलेले नागरिक",
      constituenciesActive: "४० मतदारसंघ सक्रिय",
      goalText: "चळवळीचे ध्येय: ५०,००० गोमंतकीय कुटुंबे",
      reachedText: "६५% पूर्ण",
      cta: "आताच पाठिंबा द्या",
      pageTitle: "गोवा काँग्रेसच्या पाठीशी उभे राहा",
      pageSub:
        "जनचळवळी सामान्य नागरिकांच्या ताकदीवर चालतात. पारदर्शक नेतृत्वाला पाठिंबा देणाऱ्या ३२,४५०+ गोमंतकीयांसह सामील व्हा.",
      pageCardDesc:
        "प्रत्येक संकल्प बूथ-स्तरीय संपर्क, गोवा युवक रोजगार मोहीम आणि गोव्याची जमीन व म्हादई नदीच्या संरक्षणासाठी बळ देतो.",
      pledgeEyebrow: "पाठिंबा नोंदवा",
      chooseContribution: "तुमचे योगदान निवडा",
      thankYouTitle: "तुमच्या पाठिंब्याबद्दल धन्यवाद",
      thankYouMsgBefore: "गोवा प्रदेश काँग्रेस कमिटी चळवळीसाठी तुमचा ",
      thankYouMsgAfter:
        " चा संकल्प नोंदवला गेला आहे. आमचे पणजी कार्यालय लवकरच संपर्क साधेल.",
      makeAnother: "पुन्हा संकल्प नोंदवा",
      yourFullName: "तुमचे पूर्ण नाव",
      emailOrMobile: "ईमेल किंवा मोबाईल क्रमांक",
      recordPledge: "संकल्प नोंदवा",
      volunteerHours: "स्वयंसेवा तास",
      progressAria: "चळवळ जनसंपर्क प्रगती",
      tiers: ["₹५००", "₹१,०००", "₹२,५००", "₹५,०००", "स्वयंसेवा तास"],
    },
    faq: {
      eyebrow: "नेहमीचे प्रश्न",
      title: "प्रश्न आणि उत्तरे",
      sub: "अजून काही शंका आहेत का? आमच्या गोवा प्रदेश काँग्रेस कमिटी मुख्यालयाशी किंवा अधिकृत माध्यमांशी थेट संपर्क साधा.",
    },
    bottomCta: {
      eyebrow: "भारतीय राष्ट्रीय काँग्रेस · गोवा",
      title: "एकत्र मिळून घडवूया समृद्ध गोवा",
      sub: "जबाबदार नेतृत्वाची हीच वेळ आहे. गिरीश चोडणकर आणि भारतीय राष्ट्रीय काँग्रेसच्या सोबत गोव्याचा नवा अध्याय लिहा.",
      cta: "चळवळीत सामील व्हा",
    },
    footer: {
      bio: "अध्यक्ष, गोवा प्रदेश काँग्रेस कमिटी (INC) व काँग्रेस कार्यकारिणी (CWC) स्थायी निमंत्रित सदस्य. सर्व ४० मतदारसंघांत गोव्याचे युवक, जमीन संरक्षण आणि पारदर्शक कारभारासाठी कटिबद्ध.",
      leadershipCol: "नेतृत्व",
      navigateCol: "दुवे",
      resourcesCol: "माहिती",
      ourTeam: "आमची टीम",
      communityStories: "लोकभावना",
      featuredTownHall: "मुख्य टाऊन हॉल",
      featuredStory: "मुख्य बातमी",
      supportMovement: "पाठिंबा द्या",
      faq: "प्रश्नोत्तरे",
      pressReleases: "प्रसिद्धीपत्रके",
      politicalJourney: "राजकीय प्रवास",
      publicProfile: "सार्वजनिक माहिती",
      copyright: "गिरीश चोडणकर · गोवा प्रदेश काँग्रेस कमिटी (भारतीय राष्ट्रीय काँग्रेस).",
      designedBy: "डिझाइन:",
      privacyPolicy: "गोपनीयता धोरण",
      terms: "अटी व शर्ती",
    },
    subpages: {
      aboutEyebrow: "गिरीश चोडणकर परिचय",
      aboutTitle: "आमच्याबद्दल",
      aboutSub:
        "कुडचडे येथील शिक्षक आणि कोंबा बूथ कार्यकर्त्यापासून गोवा प्रदेश काँग्रेस कमिटीचे अध्यक्ष व CWC चे स्थायी निमंत्रित सदस्य होण्यापर्यंतचा प्रवास.",
      bioEyebrow: "जीवनप्रवास व मुळे",
      bioHeading: "संघटन शिस्तीची तीन दशके",
      bioP1:
        "गोव्यातील भंडारी कुटुंबात राया चोडणकर यांच्या पोटी जन्मलेल्या गिरीश राया चोडणकर यांनी गोवा विद्यापीठातून एम.कॉम. (१९९०) आणि अन्नामलाई विद्यापीठातून बी.एड. (१९९३) पूर्ण केले. पूर्णवेळ समाजकारणापूर्वी त्यांनी कुडचडे येथील उच्च माध्यमिक विद्यालयात वाणिज्य शिक्षक म्हणून अध्यापन केले.",
      bioP2:
        "१९८९ मध्ये भारतीय राष्ट्रीय काँग्रेसमध्ये प्रवेश करून त्यांनी मडगाव नगरपरिषद नगरसेवक (१९९५), गोवा प्रदेश युवक काँग्रेस अध्यक्ष (२०००–२००८), AICC सचिव आणि NSUI राष्ट्रीय प्रभारी (२०१३), CWC स्थायी निमंत्रित सदस्य (२०२३) तसेच ईशान्य भारत व तामिळनाडू-पुद्दुचेरीचे प्रभारी म्हणून काम पाहिले आणि मे २०२६ मध्ये पुन्हा GPCC अध्यक्षपदाची धुरा सांभाळली.",
      educationLabel: "शिक्षण",
      educationVal: "एम.कॉम. (गोवा विद्यापीठ) · बी.एड. (अन्नामलाई विद्यापीठ)",
      residenceLabel: "निवासस्थान",
      residenceVal: "गोगोळ, मडगाव, दक्षिण गोवा",
      officialRefLabel: "अधिकृत संदर्भ",
      wikiBio: "विकिपीडिया चरित्र",
      coreValues: "मूळ मूल्ये",
      whatWeStandFor: "आमची बांधिलकी",
      serviceRecord: "सेवा नोंद",
      timelineTitle: "राजकीय प्रवास (१९८९ – आजतागायत)",
      gpccOrgEyebrow: "गोवा प्रदेश काँग्रेस कमिटी",
      meetOrgTitle: "आमची पक्ष संघटना",
      viewFullStructure: "संपूर्ण रचना पहा",
      agendaPageEyebrow: "गोवा प्रदेश काँग्रेस कमिटी · जाहीरनामा",
      agendaPageTitle: "सक्षम गोव्याचा अजेंडा",
      agendaPageSub:
        "गोव्याचे युवक, जमीन संरक्षण, रोजगार आणि उत्तरदायी प्रशासनासाठी आमचे सहा प्रमुख संकल्प पहा. अधिक माहितीसाठी फ्लोटिंग कार्डवर क्लिक करा.",
      eventsPageEyebrow: "गोवा जनसंपर्क दिनदर्शिका",
      eventsPageTitle: "अभियान कार्यक्रम",
      eventsPageSub:
        "गिरीश चोडणकर आणि गोवा काँग्रेस नेत्यांच्या जाहीर सभा, युवक संवाद आणि बूथ कार्यकर्ता संमेलनांमध्ये सहभागी व्हा.",
      allFilter: "सर्व",
      northGoa: "उत्तर गोवा",
      southGoa: "दक्षिण गोवा",
      newsPageEyebrow: "प्रसिद्धीपत्रके व वार्ता",
      newsPageTitle: "ताज्या बातम्या आणि अद्यतने",
      newsPageSub:
        "गिरीश चोडणकर आणि गोवा प्रदेश काँग्रेस कमिटीच्या धोरणात्मक घोषणा व अधिकृत बातम्या.",
      contactEyebrow: "संपर्क व स्वयंसेवा",
      contactTitle: "संपर्क साधा",
      contactSub:
        "पणजी येथील काँग्रेस हाऊसशी संपर्क साधा, तुमच्या मतदारसंघातील प्रश्न मांडा किंवा तळागाळातील टीममध्ये सहभागी व्हा.",
      gpccHq: "GPCC मुख्यालय",
      directChannels: "थेट संपर्क माध्यमे",
      officialHandles: "अधिकृत सोशल हँडल्स",
      joinEyebrow: "चळवळीत सामील व्हा",
      sendMsgTitle: "संदेश पाठवा किंवा स्वयंसेवक व्हा",
      thankYouStanding: "गोवा काँग्रेससोबत उभे राहिल्याबद्दल धन्यवाद",
      submitAnother: "आणखी एक संदेश पाठवा",
      yourName: "तुमचे नाव",
      contactPlaceholder: "ईमेल किंवा मोबाईल क्रमांक",
      goaConstituency: "गोवा मतदारसंघ",
      howToHelp: "तुम्ही कशी मदत करू इच्छिता",
      messageLabel: "संदेश किंवा मतदारसंघातील प्रश्न",
      messagePlaceholder:
        "तुमच्या भागातील समस्या किंवा योगदानाबद्दल आम्हाला कळवा...",
      submitBtn: "GPCC टीमकडे पाठवा",
      teamEyebrow: "संघटन",
      teamTitle: "आमची टीम आणि आघाड्या",
      teamSub:
        "उत्तर आणि दक्षिण गोव्यातील प्रत्येक तालुक्यात उत्तरदायी आणि लोककेंद्री काँग्रेस उभारण्यासाठी कार्यरत.",
      storiesPageEyebrow: "लोकभावना",
      storiesPageSub:
        "गिरीश चोडणकर यांच्या सोबत काम करणाऱ्या गोमंतकीय विद्यार्थी, व्यावसायिक आणि ब्लॉक कार्यकर्त्यांचे अनुभव.",
      faqPageEyebrow: "माहिती",
      faqPageSub:
        "स्वयंसेवा, गोवा प्रदेश काँग्रेस कमिटीचे प्राधान्यक्रम आणि संपर्काविषयी नेहमी विचारल्या जाणाऱ्या प्रश्नांची उत्तरे.",
      legalEyebrow: "माहिती",
      privacyTitle: "गोपनीयता धोरण",
      termsTitle: "अटी व शर्ती",
      privacySub:
        "गिरीश चोडणकर — गोवा प्रदेश काँग्रेस कमिटी (INC) पोर्टलची अधिकृत मार्गदर्शक तत्त्वे.",
      termsSub:
        "गिरीश चोडणकर — गोवा प्रदेश काँग्रेस कमिटी (INC) पोर्टलच्या अधिकृत अटी.",
      privacyBody:
        "या पोर्टलवरील स्वयंसेवक, कार्यक्रम नोंदणी किंवा संपर्क फॉर्मद्वारे दिलेली माहिती केवळ गोवा प्रदेश काँग्रेस कमिटीच्या जनसंपर्क, सभा निमंत्रणे आणि मतदारसंघ सहाय्यासाठी वापरली जाते.",
      termsBody:
        "हे माहितीपूर्ण पोर्टल गोवा प्रदेश काँग्रेस कमिटी (INC) चे अध्यक्ष गिरीश चोडणकर यांचा सत्यापित जीवनप्रवास, धोरणात्मक प्राधान्यक्रम आणि अधिकृत जनसंपर्क माध्यमे सादर करते.",
      legalContact: "अधिक माहितीसाठी संपर्क साधा: ",
      notFoundEyebrow: "४०४ पृष्ठ",
      notFoundTitle: "पृष्ठ सापडले नाही",
      notFoundSub:
        "तुम्ही शोधत असलेले पृष्ठ उपलब्ध नाही. कृपया मुख्य गोवा काँग्रेस पोर्टलवर परत जा.",
      backToHome: "मुख्यपृष्ठावर जा",
      recordedMsgBefore: "तुमचा संदेश मतदारसंघ ",
      recordedMsgAfter: " साठी नोंदवला गेला आहे. आमचे GPCC समन्वयक लवकरच संपर्क करतील.",
    },
  },

  kok: {
    meta: {
      title: "गिरीश चोडणकार — गोंय प्रदेश काँग्रेस समिती (भारतीय राष्ट्रीय काँग्रेस)",
      description:
        "गोंय प्रदेश काँग्रेस समिती (INC) चे अध्यक्ष आनी काँग्रेस कार्यकारिणीचे (CWC) कायम निमंत्रित वांगडी गिरीश चोडणकार हांचें अधिकृत पोर्टल.",
    },
    social: {
      officialProfilesLabel: "अधिकृत सोशल मीडिया",
      xTwitter: "एक्स (X / Twitter)",
      xHandle: "एक्स (@girishgoaINC)",
      facebook: "फेसबुक",
      instagram: "इन्स्टाग्राम",
      wikipedia: "विकिपीडिया",
    },
    nav: {
      home: "मुखेल पान",
      about: "आमचे विशीं",
      agenda: "अजेंडा",
      events: "कार्यावळी",
      news: "खबरो",
      contact: "संपर्क",
      supportCta: "काँग्रेस तेंको",
      supportMobileCta: "चळवळींत वांटो घेयात",
      partyTag: "भारतीय राष्ट्रीय काँग्रेस · गोंय",
      languageLabel: "भास",
      primaryNavLabel: "मुखेल नेव्हिगेशन",
      openMenu: "मेनू उगडात",
      closeMenu: "मेनू बंद करात",
      logoAlt: "भारतीय राष्ट्रीय काँग्रेस चिन्ह",
    },
    vision: {
      eyebrow: "आमचें व्हिजन",
      title: "फुडल्या गोंयचें व्हिजन",
      intro:
        "आमची चळवळ एका साद्या सत्याचेर आदारल्या: खरें नेतृत्व बूथ पातळेचेर उबें रावून गोंयच्या कुटुंबांचें आयकप आनी दिल्लें उतर पाळप हातूंत आसा.",
      readMore: "सगळें धोरण वाचात",
      hideMore: "तपशील लिपयात",
      portraitPill: "भारतीय राष्ट्रीय काँग्रेस · गोंय",
      portraitRole: "अध्यक्ष, गोंय प्रदेश काँग्रेस समिती आनी CWC कायम निमंत्रित",
    },
    agendaSpotlight: {
      exploreHint: "गोंय काँग्रेस पळयात",
      modalEyebrow: "गोंय प्रदेश काँग्रेस समिती",
      exploreSection: "विभाग पळयात",
      close: "बंद करात",
      prioritiesPill: "भारतीय राष्ट्रीय काँग्रेस · आमच्यो प्राधान्यक्रमाच्यो गजाली",
      prioritiesTitle: "बळिश्ट गोंयचो अजेंडा",
      prioritiesSub:
        "उत्तर आनी दक्षिण गोंयच्या कुटुंबांकडेन, तरणाट्यांकडेन आनी कामगारांकडेन जाल्ल्या हजारों संवादांतल्यान थारायिल्ले स मुखेल संकल्प.",
    },
    stories: {
      eyebrow: "लोकांचे अणभव",
      title: "सामान्य लोक. खरो बदल.",
      prevLabel: "फाटली कथा",
      nextLabel: "फुडली कथा",
    },
    involved: {
      eyebrow: "वांटो घेयात",
      title: "चळवळीचो भाग जायात",
      sub: "तळागाळांतली संघटनाच गोंयचो फुडार घडयता. आयजच दर तालुक्यांत बदल घडवपी कार्यकर्ते आनी तरणाट्यां वांगडा सामील जायात.",
      cta: "स्वयंसेवक जायात",
    },
    events: {
      eyebrow: "फुडल्यो कार्यावळी",
      title: "तुमच्या गांवांत आमकां मेळात",
      viewAll: "सगळ्यो पळयात",
      register: "नोंदणी करात",
      rsvpDetails: "नोंदणी आनी तपशील",
      backToAll: "सगळ्या कार्यावळींचेर वचात",
      aboutSabha: "ह्या सभे विशीं",
      programAgenda: "कार्यावळीची रूपरेषा",
      confirmAttendance: "हाजेरी निश्चीत करात",
      registerFree: "फुकट नोंदणी करात",
      registerSub:
        "तुमची सुवात राखून दवरात आनी गोंय काँग्रेस आयोजक पंगडा कडल्यान अपडेट्स मेळयात.",
      confirmedTitle: "नोंदणी पक्की जाली",
      confirmedMsgBefore: "देव बरें करूं, ",
      confirmedMsgMid: ". आमी तुमचो येवकार करपाक उत्सुक आसात — सुवात: ",
      confirmedMsgAfter: ", तारीख: ",
      fullName: "सगळें नांव",
      phoneNumber: "फोन / व्हॉट्सॲप नंबर",
      phonePlaceholder: "+९१ ९८२२० XXXXX",
      confirmSeat: "सुवात पक्की करात",
    },
    news: {
      eyebrow: "प्रेस आनी खबरो",
      title: "ताज्यो खबरो आनी अपडेट्स",
      allStories: "सगळ्यो खबरो",
      backToAll: "सगळ्या खबरांचेर वचात",
      followLive: "अधिकृत चॅनलांचेर थेट निवेदनां पळयात:",
      allCat: "सगळें",
    },
    support: {
      eyebrow: "गोंय काँग्रेस तेंको",
      title: "तुमचो आवाज आनी तेंकोच शक्त दिता",
      sub: "तुमचो दर एक तेंको आनी संकल्प सगळ्या गोंयांत बूथ संपर्क, तरणाट्यांचीं संमेलनां आनी लोकहिताच्या वावराक बळ दिता.",
      enrolledLabel: "राज्यभरांत जोडिल्ले नागरीक",
      constituenciesActive: "४० मतदारसंघ सक्रिय",
      goalText: "चळवळीचो हेत: ५०,००० गोंयचीं कुटुंबां",
      reachedText: "६५% पूर्ण",
      cta: "आतांच तेंको दियात",
      pageTitle: "गोंय काँग्रेसच्या फाटल्यान उबे रावात",
      pageSub:
        "लोकचळवळी सामान्य नागरिकांच्या शक्तीचेर चलतात. पारदर्शक नेतृत्वाक तेंको दिवपी ३२,४५०+ गोंयकारां वांगडा सामील जायात.",
      pageCardDesc:
        "दर एक संकल्प बूथ पातळेचेर संपर्क, गोंय तरणाट्यांचे रोजगार संवाद आनी गोंयची जमीन व म्हादय न्हंयेच्या रक्षणाक बळ दिता.",
      pledgeEyebrow: "तुमचो तेंको नोंदयत",
      chooseContribution: "तुमचें योगदान निवडात",
      thankYouTitle: "तुमच्या तेंक्या खातीर देव बरें करूं",
      thankYouMsgBefore: "गोंय प्रदेश काँग्रेस समिती चळवळी खातीर तुमचो ",
      thankYouMsgAfter:
        " चो संकल्प नोंदवला आसा. आमचें पणजी कार्यालय बेगीन संपर्क करतलें.",
      makeAnother: "आनीक एक संकल्प करात",
      yourFullName: "तुमचें सगळें नांव",
      emailOrMobile: "ईमेल वा मोबाईल नंबर",
      recordPledge: "संकल्प नोंदयत",
      volunteerHours: "स्वयंसेवा वेळ",
      progressAria: "चळवळ जनसंपर्क प्रगती",
      tiers: ["₹५००", "₹१,०००", "₹२,५००", "₹५,०००", "स्वयंसेवा वेळ"],
    },
    faq: {
      eyebrow: "नेहमीचे प्रस्न",
      title: "प्रस्न आनी जापो",
      sub: "मनांत आनीक कांय प्रस्न आसात? आमच्या गोंय प्रदेश काँग्रेस समितीच्या मुख्यालया कडेन वा अधिकृत माध्यमांनी थेट संपर्क करात.",
    },
    bottomCta: {
      eyebrow: "भारतीय राष्ट्रीय काँग्रेस · गोंय",
      title: "एकठांय येवन घडवया सुंदर गोंय",
      sub: "जबाबदार नेतृत्वाचो होच वेळ आसा. गिरीश चोडणकार आनी भारतीय राष्ट्रीय काँग्रेसच्या वांगडा गोंयचो नवो अध्याय बरयात.",
      cta: "चळवळींत वांटो घेयात",
    },
    footer: {
      bio: "अध्यक्ष, गोंय प्रदेश काँग्रेस समिती (INC) आनी काँग्रेस कार्यकारिणी (CWC) कायम निमंत्रित वांगडी. सगळ्या ४० मतदारसंघांत गोंयचे तरणाटे, जमीन संरक्षण आनी पारदर्शक कारभारा खातीर समर्पित.",
      leadershipCol: "नेतृत्व",
      navigateCol: "मुख्य दुवे",
      resourcesCol: "साधनसामग्री",
      ourTeam: "आमचो पंगड",
      communityStories: "लोकांचे अणभव",
      featuredTownHall: "मुखेल टाऊन हॉल",
      featuredStory: "मुखेल खबर",
      supportMovement: "तेंको दियात",
      faq: "प्रस्न आनी जापो",
      pressReleases: "प्रेस निवेदनां",
      politicalJourney: "राजकी प्रवास",
      publicProfile: "सार्वजनिक प्रोफायल",
      copyright: "गिरीश चोडणकार · गोंय प्रदेश काँग्रेस समिती (भारतीय राष्ट्रीय काँग्रेस).",
      designedBy: "डिझायन:",
      privacyPolicy: "गोपनीयता धोरण",
      terms: "नेम आनी अटी",
    },
    subpages: {
      aboutEyebrow: "गिरीश चोडणकार परिचय",
      aboutTitle: "आमचे विशीं",
      aboutSub:
        "कुडचडें हांगाचे शिक्षक आनी कोंबा बूथ कार्यकर्त्या सावन गोंय प्रदेश काँग्रेस समितीचे अध्यक्ष आनी CWC चे कायम निमंत्रित वांगडी जावपाचो प्रवास.",
      bioEyebrow: "जीण आनी मुळां",
      bioHeading: "संघटन शिस्तीचीं तीन दशकां",
      bioP1:
        "गोंयच्या भंडारी कुटुंबांत राया चोडणकार हांच्या घरांत जल्मल्ल्या गिरीश राया चोडणकार हांणी गोंय विद्यापीठांतल्यान एम.कॉम. (१९९०) आनी अन्नामलाई विद्यापीठांतल्यान बी.एड. (१९९३) पदवी मेळयली. पूर्ण वेळ समाजसेवे पयलीं तांणी कुडचडें हांगाच्या उच्च माध्यमिक विद्यालयांत वाणिज्य शिक्षक म्हणून काम केलें.",
      bioP2:
        "१९८९ वर्सा भारतीय राष्ट्रीय काँग्रेसची वाट धरून ते मडगांव नगरपालिकेचे नगरसेवक (१९९५), गोंय प्रदेश युवक काँग्रेस अध्यक्ष (२०००–२००८), AICC सचिव आनी NSUI राष्ट्रीय प्रभारी (२०१३), CWC कायम निमंत्रित वांगडी (२०२३) तशेंच ईशान्य राज्य आनी तामिळनाडू-पुद्दुचेरीचे प्रभारी जाले आनी मे २०२६ वर्सा परतून गोंय काँग्रेसचे अध्यक्ष जाले.",
      educationLabel: "शिक्षण",
      educationVal: "एम.कॉम. (गोंय विद्यापीठ) · बी.एड. (अन्नामलाई विद्यापीठ)",
      residenceLabel: "रावपाचें ठिकाण",
      residenceVal: "गोगोळ, मडगांव, दक्षिण गोंय",
      officialRefLabel: "अधिकृत संदर्भ",
      wikiBio: "विकिपीडिया चरित्र",
      coreValues: "मूळ तत्वां",
      whatWeStandFor: "आमची बांधिलकी",
      serviceRecord: "सेवा नोंद",
      timelineTitle: "राजकी प्रवास (१९८९ – आयज मेरेन)",
      gpccOrgEyebrow: "गोंय प्रदेश काँग्रेस समिती",
      meetOrgTitle: "आमचें पक्ष संघटन",
      viewFullStructure: "सगळी रचना पळयात",
      agendaPageEyebrow: "गोंय प्रदेश काँग्रेस समिती · जाहीरनामो",
      agendaPageTitle: "बळिश्ट गोंयचो अजेंडा",
      agendaPageSub:
        "गोंयचे तरणाटे, जमीन संरक्षण, रोजगार आनी जबाबदार कारभारा खातीर आमचे स मुखेल संकल्प पळयात. तपशील पळोवंक खंयच्याय फ्लोटिंग कार्डार क्लिक करात.",
      eventsPageEyebrow: "गोंय जनसंपर्क दिनदर्शिका",
      eventsPageTitle: "अभियान कार्यावळी",
      eventsPageSub:
        "गिरीश चोडणकार आनी गोंय काँग्रेस नेत्यांच्या जाहीर सभा, तरणाटे संवाद आनी बूथ कार्यकर्ता मेळाव्यांनी वांटो घेयात.",
      allFilter: "सगळें",
      northGoa: "उत्तर गोंय",
      southGoa: "दक्षिण गोंय",
      newsPageEyebrow: "प्रेस आनी खबरो",
      newsPageTitle: "ताज्यो खबरो आनी अपडेट्स",
      newsPageSub:
        "गिरीश चोडणकार आनी गोंय प्रदेश काँग्रेस समितीच्यो धोरणात्मक घोषणा आनी अधिकृत अपडेट्स.",
      contactEyebrow: "संपर्क आनी स्वयंसेवा",
      contactTitle: "संपर्क करात",
      contactSub:
        "पणजेच्या काँग्रेस हाऊसाकडेन संपर्क करात, तुमच्या मतदारसंघांतलो प्रस्न मांडात वा तळागाळांतल्या पंगडांत वांटो घेयात.",
      gpccHq: "GPCC मुख्यालय",
      directChannels: "थेट संपर्क माध्यमां",
      officialHandles: "अधिकृत सोशल हँडल्स",
      joinEyebrow: "चळवळींत सामील जायात",
      sendMsgTitle: "संदेश धाडात वा स्वयंसेवक जायात",
      thankYouStanding: "गोंय काँग्रेसच्या वांगडा उबे राविल्ले खातीर देव बरें करूं",
      submitAnother: "आनीक एक संदेश धाडात",
      yourName: "तुमचें नांव",
      contactPlaceholder: "ईमेल वा मोबाईल नंबर",
      goaConstituency: "गोंय मतदारसंघ",
      howToHelp: "तुमी कशी मदत करूंक सोदतात",
      messageLabel: "संदेश वा मतदारसंघांतलो प्रस्न",
      messagePlaceholder:
        "तुमच्या वाठारांतली अडचण वा योगदाना विशीं आमकां कळयात...",
      submitBtn: "GPCC पंगडा कडेन धाडात",
      teamEyebrow: "संघटन",
      teamTitle: "आमचो पंगड आनी आघाड्यो",
      teamSub:
        "उत्तर आनी दक्षिण गोंयच्या दर तालुक्यांत जबाबदार आनी लोककेंद्री काँग्रेस उभारपा खातीर वावुरपी.",
      storiesPageEyebrow: "लोकांचे अणभव",
      storiesPageSub:
        "गिरीश चोडणकार हांच्या वांगडा वावुरपी गोंयचे विद्यार्थी, वेवसायीक आनी ब्लॉक कार्यकर्त्यांचे अणभव.",
      faqPageEyebrow: "माहिती",
      faqPageSub:
        "स्वयंसेवा, गोंय प्रदेश काँग्रेस समितीच्यो प्राधान्यक्रमाच्यो गजाली आनी संपर्का विशींच्या प्रस्नांच्यो जापो.",
      legalEyebrow: "माहिती",
      privacyTitle: "गोपनीयता धोरण",
      termsTitle: "नेम आनी अटी",
      privacySub:
        "गिरीश चोडणकार — गोंय प्रदेश काँग्रेस समिती (INC) पोर्टलाच्यो अधिकृत मार्गदर्शक सुचोवण्यो.",
      termsSub:
        "गिरीश चोडणकार — गोंय प्रदेश काँग्रेस समिती (INC) पोर्टलाच्यो अधिकृत अटी.",
      privacyBody:
        "ह्या पोर्टलाचेर स्वयंसेवक, कार्यावळ नोंदणी वा संपर्क फॉर्म वरवीं दिल्ली माहिती फक्त गोंय प्रदेश काँग्रेस समितीच्या जनसंपर्का, सभा निमंत्रणां आनी मतदारसंघ मदती खातीर वापरतात.",
      termsBody:
        "हें माहितीपूर्ण पोर्टल गोंय प्रदेश काँग्रेस समिती (INC) चे अध्यक्ष गिरीश चोडणकार हांची तपासिल्ली जीवनमाहिती, धोरणात्मक प्राधान्यक्रम आनी अधिकृत संपर्क माध्यमां दाखयता.",
      legalContact: "अदीक माहिती खातीर संपर्क करात: ",
      notFoundEyebrow: "४०४ पान",
      notFoundTitle: "पान मेळ्ळें ना",
      notFoundSub:
        "तुमी सोदतात तें पान उपलब्ध ना. उपकार करून मुखेल गोंय काँग्रेस पोर्टलाचेर परत वचात.",
      backToHome: "मुखेल पानाचेर वचात",
      recordedMsgBefore: "तुमचो संदेश मतदारसंघ ",
      recordedMsgAfter: " खातीर नोंदवला आसा. आमचे GPCC समन्वयक बेगीन संपर्क करतले.",
    },
  },
};
