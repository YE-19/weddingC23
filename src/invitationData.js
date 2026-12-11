/**
 * =========================================================================
 * ملف بيانات وتفاصيل دعوة الزفاف (حنين وعبده)
 * INVITATION CONFIGURATION FILE
 * =========================================================================
 */

export const INVITATION_DATA = {
  // =========================================================================
  // 📸 قسم الصور
  // =========================================================================
  images: {
    // صورة العروسين
    couple: "/pic1.jpg",

    // صور معرض الصور (3 صور معروضة)
    gallery1: "/pic1.jpg",
    gallery2: "/pic2.jpg",
    gallery3: "/pic3.jpg",

    // صورة الأطفال في أسفل الدعوة
    children: "/children.png",

    // صورة الظرف الملكي (شاشة البداية)
    envelope: "/envelope.png",

    // صورة الستارة المخملية (أعلى البطاقة)
    curtain: "/curtain.png",

    // صورة باقة الورد (أعلى اليمين)
    bouquet: "/bouquet.png",

    // صورة الحمامة الطائرة
    dove: "/dove.png",
  },

  // ترويسة الغلاف والظرف
  envelopeHeader: "يسعدنا دعوتكم لحضور حفل زفاف",

  // الاسمان على الغلاف
  scriptNames: "حنين وعبده",

  // ترويسة الدعوة
  headerTitleAr: "حفل زفاف مبارك",

  // بيانات العريس
  groom: {
    name: "عبده",
    nameAr: "عبده",
    subtitle: "العريس"
  },

  // بيانات العروس
  bride: {
    name: "حنين",
    nameAr: "حنين",
    subtitle: "العروس"
  },

  // عبارة الدعوة الترحيبية
  welcomeMessage: "يسعدنا ويشرفنا حضوركم الكريم ومشاركتنا فرحتنا في ليلة زفافنا المباركة.",

  // معرض الصور (3 صور: pic1, pic2, pic3)
  gallery: {
    title: "معرض الصور",
    photos: [
      { id: 1, src: "/pic1.jpg", fallback: "/images/pic1.jpg", alt: "حنين وعبده" },
      { id: 2, src: "/pic2.jpg", fallback: "/images/pic2.jpg", alt: "حنين وعبده" },
      { id: 3, src: "/pic3.jpg", fallback: "/images/pic3.jpg", alt: "حنين وعبده" },
    ],
    photoMainPortrait: "/pic1.jpg",
  },

  // تفاصيل الموعد والوقت (العد التنازلي)
  schedule: {
    heading: "يُقام حفل الزفاف بمشيئة الله في تمام الساعة:",
    timeDisplay: "7:00 مساءً",
    dateDayName: "الأحد",
    dateDayNumber: "24",
    dateMonthYear: "يناير 2027",
    // تاريخ ووقت حفل الزفاف: 24 يناير 2027 الساعة 7:00 مساءً
    targetDateTime: "2027-01-24T19:00:00"
  },

  // تفاصيل المكان وخريطة الموقع (قاعة لوسيال)
  location: {
    title: "مكان الحفل",
    venueName: "قاعة لوسيال",
    address: "",
    mapUrl: "https://share.google/50PwaKtTcdbdlnag8",
    googleMapsUrl: "https://share.google/50PwaKtTcdbdlnag8",
    mapEmbedIframe: "https://maps.google.com/maps?q=%D9%82%D8%A7%D8%B9%D8%A9+%D9%84%D9%88%D8%B3%D9%8A%D8%A7%D9%84&hl=ar&z=15&output=embed",
    openMapText: "افتح الموقع على الخريطة"
  },

  // تأكيد الحضور ورسائل التهنئة للعروسين (RSVP)
  rsvp: {
    title: "تأكيد الحضور",
    subtitle: "يسعدنا تأكيد حضوركم وترك رسالة تهنئة",
    namePlaceholder: "الاسم الكامل",
    messagePlaceholder: "اكتب رسالة تهنئة جميلة لحنين وعبده...",
    submitText: "تأكيد الحضور",
    submittingText: "جاري الإرسال...",
    attendText: "✓ سأحضر بكل سرور",
    notAttendText: "✕ أعتذر عن الحضور",
    successHeading: "شكراً لكم!",
    successMessage: "تم تسجيل ردكم بكل حب لحنين وعبده ❤️",
    resetText: "إرسال رد آخر",
    errorMessage: "تعذر إرسال تأكيد الحضور. يرجى التأكد من اتصال الإنترنت أو إعدادات قاعدة البيانات."
  },

  // مسار ملف الموسيقى الرومانسية
  audioTrack: "/song.mp3",

  // شعار العلامة المائية ورابط التيك توك
  watermark: {
    logo: "/Mlogo.jpg",
    url: "https://www.tiktok.com/@moment_makerr?_r=1&_t=ZS-9C97jr8qHmn",
    alt: "Moment Maker"
  }
};
