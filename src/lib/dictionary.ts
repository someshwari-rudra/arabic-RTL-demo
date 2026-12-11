export type Locale = "en" | "ar";

export interface ServiceItem {
  id: string;
  tag?: string;
  title: string;
  description: string;
  cta: string;
  highlights: string[];
}

export interface ProcessStep {
  number: string;
  tag?: string;
  title: string;
  description: string;
  highlights?: string[];
}

export interface SiteContent {
  meta: {
    title: string;
    description: string;
  };
  brand: {
    name: string;
    tagline: string;
  };
  nav: {
    home: string;
    services: string;
    howItWorks: string;
    contact: string;
    enquiryCta: string;
    switchLabel: string;
    switchAriaLabel: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    headline: string;
    supporting: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
    caption: string;
    pillars: [string, string, string];
  };
  services: {
    heading: string;
    intro: string;
    deliverablesLabel: string;
    items: ServiceItem[];
  };
  process: {
    heading: string;
    intro: string;
    steps: ProcessStep[];
  };
  contact: {
    heading: string;
    supporting: string;
    directLabel: string;
    phoneLabel: string;
    phoneValue: string;
    emailLabel: string;
    emailValue: string;
    addressLabel: string;
    addressValue: string;
    hoursLabel: string;
    hoursValue: string;
    form: {
      fullNameLabel: string;
      fullNamePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitButton: string;
      submittingButton: string;
      demoNotice: string;
      selectedServiceLabel: string;
      clearServiceLabel: string;
      sendAnotherLabel: string;
      errors: {
        fullNameRequired: string;
        phoneRequired: string;
        phoneInvalid: string;
        emailRequired: string;
        emailInvalid: string;
        messageRequired: string;
        submitFailed: string;
      };
      demoSuccessPrefix: string;
      demoSuccessSuffix: string;
    };
  };
  whatsapp: {
    label: string;
    ariaLabel: string;
    prefilledMessage: string;
  };
  footer: {
    description: string;
    navigationTitle: string;
    contactTitle: string;
    copyright: string;
    photoCreditLabel: string;
  };
}

export const dictionary: Record<Locale, SiteContent> = {
  en: {
    meta: {
      title: "Insurance Services — Reliable Services. Thoughtfully Delivered.",
      description:
        "Professional insurance and business advisory solutions designed around your individual and corporate requirements.",
    },
    brand: {
      name: "Insurance Services",
      tagline: "Advisory & Client Protection",
    },
    nav: {
      home: "Home",
      services: "Services",
      howItWorks: "How It Works",
      contact: "Contact",
      enquiryCta: "Send Enquiry",
      switchLabel: "العربية",
      switchAriaLabel: "Switch language to Arabic",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
    },
    hero: {
      headline: "Reliable Services. Thoughtfully Delivered.",
      supporting:
        "Professional solutions designed around your needs. We make every step simple, clear and dependable.",
      primaryCta: "Explore Our Services",
      secondaryCta: "Talk to Our Team",
      imageAlt:
        "Curved architectural glass facade of a contemporary corporate tower",
      caption:
        "Structured guidance for individuals and organizations.",
      pillars: ["Advisory", "Protection", "Continuity"],
    },
    services: {
      heading: "What We Do",
      intro:
        "Three core insurance practices built around clarity, dependable coverage, and direct advisor support.",
      deliverablesLabel: "Key scope",
      items: [
        {
          id: "personal-protection",
          tag: "01",
          title: "Personal & Family Protection",
          description:
            "Life, health, and personal asset coverage tailored around your household priorities with clear, transparent policy terms.",
          cta: "Enquire now",
          highlights: ["Life & Health", "Clear Terms"],
        },
        {
          id: "business-support",
          tag: "02",
          title: "Business & Corporate Coverage",
          description:
            "Comprehensive commercial, liability, and group health programs designed to safeguard your operations and workforce.",
          cta: "Discuss coverage",
          highlights: ["Commercial Risk", "Continuity"],
        },
        {
          id: "consulting-assistance",
          tag: "03",
          title: "Advisory & Claims Support",
          description:
            "Independent policy audits, renewal benchmarking, and hands-on claims coordination whenever you need guidance.",
          cta: "Request guidance",
          highlights: ["Policy Audit", "Direct Advisor"],
        },
      ],
    },
    process: {
      heading: "How It Works",
      intro:
        "Seven clear stages from your first conversation to policy placement, claims advocacy, and annual renewal.",
      steps: [
        {
          number: "01",
          tag: "01 · Discovery",
          title: "Share Your Requirements",
          description:
            "Start with a brief enquiry or direct call to outline your personal, family, or corporate protection goals.",
          highlights: ["Direct bilingual intake", "No obligation review"],
        },
        {
          number: "02",
          tag: "02 · Audit",
          title: "Risk & Policy Review",
          description:
            "We examine your existing policies and operational exposure to spot coverage gaps or duplicate terms.",
          highlights: ["Gap identification", "Exposure mapping"],
        },
        {
          number: "03",
          tag: "03 · Structuring",
          title: "Tailored Coverage Design",
          description:
            "Our advisors structure a clear recommendation aligned to your budget, obligations, and risk appetite.",
          highlights: ["Custom benefit tiers", "Plain-language summary"],
        },
        {
          number: "04",
          tag: "04 · Comparison",
          title: "Market Benchmarking",
          description:
            "We benchmark vetted insurers side by side on terms, exclusions, and service responsiveness.",
          highlights: ["Side-by-side matrix", "Transparent pricing"],
        },
        {
          number: "05",
          tag: "05 · Placement",
          title: "Documentation & Onboarding",
          description:
            "Once approved, we coordinate underwriting, policy issuance, and smooth member onboarding.",
          highlights: ["Fast-track issuance", "Dedicated account setup"],
        },
        {
          number: "06",
          tag: "06 · Support",
          title: "Hands-On Claims Advocacy",
          description:
            "When a claim arises, our desk manages documentation and insurer follow-ups through settlement.",
          highlights: ["Document preparation", "Timely escalation"],
        },
        {
          number: "07",
          tag: "07 · Continuity",
          title: "Proactive Annual Renewals",
          description:
            "Ahead of every renewal cycle, we re-evaluate your coverage so protection stays current without interruption.",
          highlights: ["Advance renewal alerts", "Year-round guidance"],
        },
      ],
    },
    contact: {
      heading: "Let's Talk About Your Requirements",
      supporting:
        "Have a question or need assistance? Send us your details and our team will get back to you.",
      directLabel: "Direct Desk",
      phoneLabel: "Phone",
      phoneValue: "+971 4 000 0192",
      emailLabel: "Email",
      emailValue: "info@insurance.example",
      addressLabel: "Office (Demo)",
      addressValue: "Gate Precinct, Bldg 4, Dubai",
      hoursLabel: "Hours",
      hoursValue: "Sun–Thu, 09:00–18:00",
      form: {
        fullNameLabel: "Full Name",
        fullNamePlaceholder: "Tariq Al Mansoori",
        phoneLabel: "Phone Number",
        phonePlaceholder: "+971 50 000 0192",
        emailLabel: "Email Address",
        emailPlaceholder: "name@company.example",
        messageLabel: "Message",
        messagePlaceholder: "Your enquiry",
        submitButton: "Send Enquiry",
        submittingButton: "Sending…",
        demoNotice:
          "Demo mode: logged with a reference ID; no email sent.",
        selectedServiceLabel: "Regarding",
        clearServiceLabel: "Clear",
        sendAnotherLabel: "Send another enquiry",
        errors: {
          fullNameRequired: "Please enter your full name.",
          phoneRequired: "Please enter a phone number.",
          phoneInvalid:
            "Please enter a valid phone number (7 to 18 digits).",
          emailRequired: "Please enter an email address.",
          emailInvalid:
            "Please enter a valid email address such as name@company.example.",
          messageRequired: "Please include a short message about your enquiry.",
          submitFailed:
            "Unable to record the demo enquiry right now. Please try again.",
        },
        demoSuccessPrefix: "Demo enquiry recorded under reference",
        demoSuccessSuffix:
          ". Because this is a design demonstration without a live mail server, no email was sent.",
      },
    },
    whatsapp: {
      label: "WhatsApp",
      ariaLabel: "Start a WhatsApp enquiry",
      prefilledMessage:
        "Hello Insurance Services team, I would like to discuss my requirements.",
    },
    footer: {
      description:
        "Advisory and protection for individuals and businesses.",
      navigationTitle: "Navigation",
      contactTitle: "Contact",
      copyright: "© 2026 Insurance Services. Design demo.",
      photoCreditLabel: "Photo:",
    },
  },
  ar: {
    meta: {
      title: "Insurance Services — خدمات موثوقة. نقدمها بكل عناية.",
      description:
        "حلول احترافية في التأمين والاستشارات المؤسسية مصممة لتلبية احتياجات الأفراد والشركات بوضوح وموثوقية.",
    },
    brand: {
      name: "Insurance Services",
      tagline: "خدمات التأمين والاستشارات",
    },
    nav: {
      home: "الرئيسية",
      services: "خدماتنا",
      howItWorks: "كيف نعمل",
      contact: "تواصل معنا",
      enquiryCta: "أرسل طلبك",
      switchLabel: "English",
      switchAriaLabel: "Switch language to English",
      openMenu: "فتح قائمة التنقل",
      closeMenu: "إغلاق قائمة التنقل",
    },
    hero: {
      headline: "خدمات موثوقة. نقدمها بكل عناية.",
      supporting:
        "حلول احترافية مصممة لتلبية احتياجاتك. نجعل كل خطوة بسيطة وواضحة وموثوقة.",
      primaryCta: "اكتشف خدماتنا",
      secondaryCta: "تحدث مع فريقنا",
      imageAlt: "واجهة زجاجية معمارية منحنية لبرج شركات حديث",
      caption: "توجيه منظم للأفراد والمؤسسات.",
      pillars: ["استشارات", "حماية", "استمرارية"],
    },
    services: {
      heading: "خدماتنا",
      intro:
        "ثلاثة مسارات تأمينية متخصصة مصممة بوضوح لتمنحك تغطية موثوقة وإرشاداً مباشراً.",
      deliverablesLabel: "نطاق الخدمة",
      items: [
        {
          id: "personal-protection",
          tag: "٠١",
          title: "حماية الأفراد والعائلات",
          description:
            "تغطيات عملية للحياة والصحة والممتلكات الشخصية مصممة بعناية لتلائم أولويات أسرتك بشروط واضحة.",
          cta: "استفسر الآن",
          highlights: ["الحياة والصحة", "شروط واضحة"],
        },
        {
          id: "business-support",
          tag: "٠٢",
          title: "تأمين الشركات والأعمال",
          description:
            "حلول تأمين تجارية ومسؤوليات مهنية وبرامج رعاية صحية جماعية تصون استمرارية مؤسستك وفريقك.",
          cta: "ناقش تغطية شركتك",
          highlights: ["المخاطر التجارية", "استمرارية الأعمال"],
        },
        {
          id: "consulting-assistance",
          tag: "٠٣",
          title: "الاستشارات ودعم المطالبات",
          description:
            "مراجعة مستقلة للوثائق، ومقارنة عروض التجديد، ومتابعة مباشرة للمطالبات متى احتجت إلى المساندة.",
          cta: "اطلب استشارة",
          highlights: ["مراجعة الوثائق", "مستشار مباشر"],
        },
      ],
    },
    process: {
      heading: "كيف نعمل",
      intro:
        "سبع خطوات واضحة من المحادثة الأولى وحتى إصدار الوثائق ودعم المطالبات والتجديد المستمر.",
      steps: [
        {
          number: "01",
          tag: "٠١ · الاستكشاف",
          title: "شاركنا احتياجاتك",
          description:
            "ابدأ بطلب سريع أو اتصال مباشر لتوضيح أهداف الحماية الشخصية أو العائلية أو المؤسسية.",
          highlights: ["استقبال ثنائي اللغة", "تقييم أولي دون التزام"],
        },
        {
          number: "02",
          tag: "٠٢ · المراجعة",
          title: "تقييم المخاطر والوثائق",
          description:
            "ندرس وثائقك الحالية ومجالات التعرض التشغيلي لكشف أي فجوات أو تداخل في التغطية.",
          highlights: ["تحديد فجوات التغطية", "تحليل المخاطر"],
        },
        {
          number: "03",
          tag: "٠٣ · الهيكلة",
          title: "تصميم التغطية المناسبة",
          description:
            "يعدّ مستشارونا توصية واضحة ومخصصة توازن بين مستوى الحماية والميزانية.",
          highlights: ["فئات تغطية مرنة", "ملخص بلغة واضحة"],
        },
        {
          number: "04",
          tag: "٠٤ · المقارنة",
          title: "مقارنة عروض السوق",
          description:
            "نقارن عروض شركات التأمين المعتمدة جنباً إلى جنب من حيث الشروط والاستثناءات وسرعة الاستجابة.",
          highlights: ["مقارنة شاملة", "تسعير شفاف"],
        },
        {
          number: "05",
          tag: "٠٥ · التفعيل",
          title: "إصدار الوثائق والتسجيل",
          description:
            "بعد اعتماد العرض، ننسق إجراءات الاكتتاب وإصدار الوثائق وتسجيل المستفيدين بسلاسة.",
          highlights: ["إصدار سريع", "تهيئة حساب مخصص"],
        },
        {
          number: "06",
          tag: "٠٦ · المساندة",
          title: "دعم ومتابعة المطالبات",
          description:
            "عند حدوث أي مطالبة، يتولى فريقنا تجهيز المستندات والمتابعة المباشرة حتى إتمام التسوية.",
          highlights: ["إعداد المستندات", "تصعيد ومتابعة فورية"],
        },
        {
          number: "07",
          tag: "٠٧ · الاستمرارية",
          title: "التجديدات والمتابعة السنوية",
          description:
            "قبل كل موعد تجديد، نعيد تقييم محفظتك لضمان استمرارية الحماية دون انقطاع وبأفضل الشروط.",
          highlights: ["تنبيهات مبكرة للتجديد", "إرشاد طوال العام"],
        },
      ],
    },
    contact: {
      heading: "تواصل معنا",
      supporting:
        "هل لديك سؤال أو تحتاج إلى مساعدة؟ أرسل لنا تفاصيلك وسيتواصل معك فريقنا.",
      directLabel: "التواصل المباشر",
      phoneLabel: "الهاتف",
      phoneValue: "+971 4 000 0192",
      emailLabel: "البريد الإلكتروني",
      emailValue: "info@insurance.example",
      addressLabel: "المكتب (تجريبي)",
      addressValue: "ساحة البوابة، مبنى ٤، دبي",
      hoursLabel: "ساعات العمل",
      hoursValue: "الأحد – الخميس، 09:00 – 18:00",
      form: {
        fullNameLabel: "الاسم الكامل",
        fullNamePlaceholder: "طارق المنصوري",
        phoneLabel: "رقم الهاتف",
        phonePlaceholder: "+971 50 000 0192",
        emailLabel: "البريد الإلكتروني",
        emailPlaceholder: "name@company.example",
        messageLabel: "رسالتك",
        messagePlaceholder:
          "اكتب نبذة مختصرة عن متطلباتك.",
        submitButton: "إرسال الطلب",
        submittingButton: "جاري تسجيل الطلب…",
        demoNotice:
          "وضع العرض التجريبي: يتم تسجيل الطلب برقم مرجعي دون إرسال بريد فعلي.",
        selectedServiceLabel: "بخصوص",
        clearServiceLabel: "إزالة",
        sendAnotherLabel: "إرسال طلب آخر",
        errors: {
          fullNameRequired: "يرجى إدخال الاسم الكامل.",
          phoneRequired: "يرجى إدخال رقم الهاتف.",
          phoneInvalid: "يرجى إدخال رقم هاتف صحيح (من 7 إلى 18 رقماً).",
          emailRequired: "يرجى إدخال البريد الإلكتروني.",
          emailInvalid:
            "يرجى إدخال بريد إلكتروني صحيح مثل name@company.example.",
          messageRequired: "يرجى كتابة رسالة مختصرة حول طلبك.",
          submitFailed:
            "تعذر تسجيل الطلب التجريبي في الوقت الحالي. يرجى المحاولة مرة أخرى.",
        },
        demoSuccessPrefix: "تم تسجيل الطلب التجريبي برقم مرجعي",
        demoSuccessSuffix:
          ". نظراً لكون هذا الموقع عرضاً تصميمياً دون خادم بريد فعلي، لم يتم إرسال أي رسالة بريدية.",
      },
    },
    whatsapp: {
      label: "واتساب",
      ariaLabel: "بدء محادثة استفسار عبر واتساب",
      prefilledMessage:
        "مرحباً فريق Insurance Services، أود مناقشة احتياجاتي والاستفسار عن خدماتكم.",
    },
    footer: {
      description:
        "خدمات استشارية وحلول حماية مصممة للأفراد والشركات الباحثة عن الوضوح والموثوقية.",
      navigationTitle: "روابط سريعة",
      contactTitle: "بيانات التواصل (تجريبية)",
      copyright: "© 2026 Insurance Services. نموذج عرض تصميمي للعملاء.",
      photoCreditLabel: "الصورة:",
    },
  },
};
