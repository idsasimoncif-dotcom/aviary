/* ==========================================================================
   Aviary La Plume — Internationalization (FR <-> AR) & RTL Engine
   ========================================================================== */

(() => {
  "use strict";

  const LANG_KEY = "alp_lang";

  // Exact French -> Arabic dictionary covering every visible string across all 5 pages
  const FR_TO_AR = {
    // Document titles
    "Aviary La Plume — La Communauté des Passionnés": "Aviary La Plume — مجتمع الشغوفين",
    "À propos — Aviary La Plume": "من نحن — Aviary La Plume",
    "Événements — Aviary La Plume": "الفعاليات — Aviary La Plume",
    "Ressources & Guides — Aviary La Plume": "المصادر والأدلة — Aviary La Plume",
    "Contact — Aviary La Plume": "اتصل بنا — Aviary La Plume",

    // Navigation
    "Accueil": "الرئيسية",
    "À propos": "من نحن",
    "Communauté": "المجتمع",
    "Événements": "الفعاليات",
    "Ressources": "المصادر",
    "Contact": "اتصل بنا",
    "Forum de discussions": "منتدى النقاشات",
    "Groupes & Clubs régionaux": "المجموعات والنوادي الإقليمية",
    "Membres actifs": "الأعضاء النشطون",
    "Galerie photos": "معرض الصور",
    "Rejoindre la communauté": "انضم إلى المجتمع",
    "Rejoindre la communauté →": "← انضم إلى المجتمع",

    // Hero (Home)
    "Espace Communauté": "فضاء المجتمع",
    "La Communauté": "مجتمع",
    "des Passionnés": "الشغوفين",
    "Échangez, apprenez et partagez avec des milliers d’amoureux du Phyrrura Molina chez Aviary La Plume. Ensemble, faisons grandir notre passion.":
      "تواصل وتعلّم وشارك تجربتك مع آلاف محبي البيرورا مولينا.\nمعاً نصنع مجتمعاً ملهماً لعشاق الطيور في كل مكان.",
    "Rechercher": "بحث",
    "Tout": "الكل",
    "Soins & Santé": "العناية والصحة",
    "Alimentation": "التغذية",
    "Comportement": "السلوك",
    "Habitat": "المسكن والقفص",
    "Partage d'expériences": "تجارب الأعضاء",
    "Créer un sujet": "إنشاء موضوع",
    "Explorer le forum": "تصفح المنتدى",

    // Stats Bar
    "Pays représentés": "دولة ممثلة",
    "Messages": "رسالة ومشاركة",
    "Groupes locaux": "مجموعة محلية",
    "Une passion": "شغف",
    "qui nous unit": "يجمعنا",

    // Forum Section
    "LE FORUM DE LA COMMUNAUTÉ": "منتدى المجتمع",
    "Discussions Récentes du Forum": "أحدث نقاشات المنتدى",
    "Les derniers échanges et conseils de nos membres": "آخر التبادلات والنصائح من أعضائنا",
    "Voir tout le forum": "عرض كل المنتدى",
    "Réduire le forum": "عرض أقل",
    "Réinitialiser": "إعادة تعيين",
    "Voir le sujet": "عرض الموضوع",
    "Aucune discussion trouvée.": "لم يتم العثور على أي نقاش.",
    "Essayez un autre mot-clé ou créez un nouveau sujet pour lancer la discussion !": "جرّب كلمة بحث أخرى أو أنشئ موضوعاً جديداً لبدء النقاش!",

    // Forum Seed Threads
    "Quelle alimentation pour un jeune Phyrrura en hiver ?": "ما هي التغذية المناسبة لفرخ بيرورا في الشتاء؟",
    "Mon conure de 6 mois semble bouder ses légumes d'hiver, des idées ?": "ببغائي ذو الـ 6 أشهر يرفض خضروات الشتاء، هل لديكم أفكار؟",
    "Mon conure mordille mes doigts : comment réagir ?": "ببغائي يعضّ أصابعي: كيف أتصرف؟",
    "Il mordille doucement puis pince plus fort en jouant, vos conseils ?": "يعضّ برفق ثم يقرص بقوة أثناء اللعب، ما نصائحكم؟",
    "Quels fruits et légumes frais donner au quotidien ?": "ما الفواكه والخضروات الطازجة المناسبة يومياً؟",
    "Voici une liste des aliments préférés de mes oiseaux, qu'en pensez-vous ?": "إليكم قائمة الأطعمة المفضلة لدى طيوري، ما رأيكم؟",
    "Idées d'aménagement pour une grande volière intérieure": "أفكار لتجهيز قفص طيران داخلي كبير",
    "Partagez vos photos d'enrichissement et de branches naturelles !": "شاركونا صوركم للألعاب والأغصان الطبيعية!",
    "Première année avec deux Phyrrura : mon bilan !": "السنة الأولى مع زوج من البيرورا: خلاصة تجربتي!",
    "Entre rires, bêtises et complicité, voici ce que j'aurais aimé savoir dès le début.": "بين المرح والانسجام، إليكم ما تمنيت معرفته منذ البداية.",
    "il y a 2h": "منذ ساعتين",
    "il y a 4h": "منذ 4 ساعات",
    "il y a 6h": "منذ 6 ساعات",
    "il y a 1 jour": "منذ يوم",
    "il y a 2 jours": "منذ يومين",
    "il y a 1h": "منذ ساعة",
    "il y a 42 min": "منذ 42 د",
    "il y a 3h": "منذ 3 ساعات",
    "il y a 5h": "منذ 5 ساعات",
    "il y a 20h": "منذ 20 ساعة",
    "à l'instant": "الآن",
    "Vous": "أنت",

    // Groups & Members
    "Groupes & Clubs Régionaux": "المجموعات والنوادي الإقليمية",
    "Rejoignez des passionnés près de chez vous": "انضم إلى شغوفين بالقرب منك",
    "Voir tous les groupes": "عرض جميع المجموعات",
    "Phyrrura Club Île-de-France": "نادي بيرورا إيل دو فرانس",
    "Paris & Île-de-France": "باريس وإيل دو فرانس",
    "Passionnés Phyrrura Sud & Occitanie": "شغوفو بيرورا الجنوب وأوكسيتاني",
    "Toulouse & Sud": "تولوز والجنوب",
    "Rejoindre le groupe": "انضم للمجموعة",
    "Membre ✓": "عضو ✓",
    "Membres Actifs": "الأعضاء النشطون",
    "Nos contributeurs les plus engagés": "أكثر المساهمين تفاعلاً لدينا",
    "Expert Conseil": "خبير استشاري",
    "Éleveuse Passionnée": "مربية شغوفة",
    "Modérateur": "مشرف",
    "Modérateur Principal": "مشرف رئيسي",
    "384 messages": "384 مشاركة",
    "295 messages": "295 مشاركة",
    "412 messages": "412 مشاركة",
    "Suivre": "متابعة",
    "Suivi ✓": "تتم المتابعة ✓",

    // Gallery
    "GALERIE PHOTOS": "معرض الصور",
    "Partages de la Communauté": "مشاركات المجتمع",
    "Les plus beaux moments partagés par nos membres en image": "أجمل اللحظات المصورة التي شاركها أعضاؤنا",
    "Voir toute la galerie": "عرض المعرض الكامل",

    // CTA Banner
    "Rejoignez la plus grande communauté de passionnés !": "انضم إلى أكبر مجتمع للشغوفين بالطيور!",
    "Créez votre profil gratuitement dès aujourd’hui pour échanger, partager vos photos et participer aux événements.":
      "أنشئ ملفك مجاناً اليوم للتبادل ومشاركة صورك والمشاركة في الفعاليات.",
    "Créer mon profil": "إنشاء ملفي",
    "Créer mon profil →": "← إنشاء ملفي",

    // Footer
    "Partage • Protection • Entraide": "مشاركة • حماية • تعاون",
    "Suivez-nous": "تابعونا",
    "© 2026 Aviary La Plume. Tous droits réservés.": "جميع الحقوق محفوظة \u2066© 2026 Aviary La Plume\u2069",
    "Politique de confidentialité": "سياسة الخصوصية",
    "Conditions d’utilisation": "شروط الاستخدام",

    // Modals
    "Créer un nouveau sujet": "إنشاء موضوع جديد",
    "Partagez une question, un conseil ou votre expérience avec les membres du forum.": "شارك سؤالاً أو نصيحة أو تجربتك مع أعضاء المنتدى.",
    "Titre du sujet": "عنوان الموضوع",
    "Catégorie": "التصنيف",
    "Votre message": "رسالتك",
    "Votre pseudo": "الاسم المستعار",
    "Annuler": "إلغاء",
    "Publier le sujet": "نشر الموضوع",
    "Créez votre profil gratuitement pour discuter sur le forum, suivre les membres et rejoindre des clubs près de chez vous.":
      "أنشئ ملفك مجاناً للمشاركة في المنتدى ومتابعة الأعضاء والانضمام إلى النوادي القريبة منك.",
    "Créez votre profil gratuitement chez Aviary La Plume.": "أنشئ ملفك مجاناً في Aviary La Plume.",
    "Nom complet ou pseudo": "الاسم الكامل أو المستعار",
    "Adresse e-mail": "البريد الإلكتروني",
    "Votre région": "منطقتك",
    "Plus tard": "لاحقاً",
    "Ajouter une réponse": "إضافة رد",
    "Publier la réponse": "نشر الرد",

    // WhatsApp widget
    "En ligne • Répond vite": "متصل الآن • يرد سريعاً",
    "Bonjour ! 👋 Une question sur nos Phyrrura Molina, nos événements ou nos guides ? Écrivez-nous directement sur WhatsApp !":
      "مرحباً! 👋 هل لديك سؤال حول طيور البيرورا مولينا أو فعالياتنا أو أدلتنا؟ راسلنا مباشرة عبر واتساب!",
    "À l'instant": "الآن",

    // ABOUT PAGE
    "NOTRE HISTOIRE": "قصتنا",
    "À propos d’Aviary La Plume": "من نحن — Aviary La Plume",
    "Née d’une passion sincère pour les Phyrrura Molina, notre communauté réunit éleveurs éthiques, vétérinaires conseillers et amoureux des oiseaux dans 18 pays.":
      "وُلد مجتمعنا من شغف حقيقي بطائر البيرورا مولينا، ليجمع المربين المسؤولين والأطباء البيطريين ومحبي الطيور في 18 دولة.",
    "NOTRE MISSION": "رسالتنا",
    "Un espace bienveillant pour échanger et protéger": "فضاء ودّي للتبادل والحماية",
    "Chez": "في",
    ", nous sommes convaincus qu’un oiseau heureux commence par un humain bien informé. Depuis notre création, nous partageons des conseils vérifiés sur la nutrition, le comportement, l’enrichissement et la santé des conures à joues vertes.":
      "، نؤمن بأن الطائر السعيد يبدأ بمربٍ واعٍ ومطّلع. منذ انطلاقنا، نشارك نصائح موثوقة حول التغذية والسلوك والإثراء البيئي وصحة الكونيور.",
    "Chaque jour, des milliers de membres publient leurs retours d’expérience, organisent des rencontres locales et accompagnent les nouveaux adoptants pas à pas.":
      "يومياً، ينشر آلاف الأعضاء تجاربهم وينظمون لقاءات محلية ويرافقون المربين الجدد خطوة بخطوة.",
    "Découvrir nos guides →": "← استكشف أدلتنا",
    "Nous contacter": "تواصل معنا",
    "NOS VALEURS": "قيمنا",
    "Les piliers d’Aviary La Plume": "ركائز Aviary La Plume",
    "Partage & pédagogie": "المشاركة والتعليم",
    "Des guides clairs, un forum respectueux et des réponses concrètes basées sur l’expérience terrain et l’observation quotidienne.":
      "أدلة واضحة ومنتدى محترم وإجابات عملية مبنية على التجربة الميدانية والملاحظة اليومية.",
    "Protection & éthique": "الحماية والأخلاق",
    "Nous défendons l’adoption responsable, le respect du bien-être animal et la lutte contre le commerce illégal d’oiseaux exotiques.":
      "ندافع عن التبني المسؤول واحترام رفاهية الطيور ومكافحة التجارة غير القانونية.",
    "Entraide locale": "التعاون المحلي",
    "Plus de 35 groupes régionaux pour rencontrer d’autres passionnés, échanger du matériel et s’entraider pendant les vacances.":
      "أكثر من 35 مجموعة محلية للتعارف وتبادل المستلزمات والمساعدة أثناء السفر.",
    "L’ÉQUIPE & MODÉRATION": "الفريق والإشراف",
    "Les passionnés derrière la communauté": "الشغوفون خلف هذا المجتمع",
    "Spécialiste du comportement et de la nutrition des conures depuis plus de 10 ans.": "متخصص في سلوك وتغذية الكونيور منذ أكثر من 10 سنوات.",
    "Accompagne les familles dans la mise en place de volières naturelles et sécurisées.": "يرافق العائلات في إعداد أقفاص طيران طبيعية وآمنة.",
    "Veille à la bienveillance des échanges et anime nos ateliers mensuels en ligne.": "يشرف على جودة النقاشات ويقدّم ورشاتنا الشهرية عبر الإنترنت.",
    "Prêt à rejoindre l’aventure Aviary La Plume ?": "هل أنت مستعد للانضمام إلى رحلة Aviary La Plume؟",
    "Créez votre profil gratuitement et accédez au forum, aux clubs régionaux et à nos guides pratiques.":
      "أنشئ ملفك مجاناً واحصل على وصول كامل للمنتدى والنوادي الإقليمية والأدلة العملية.",

    // EVENTS PAGE
    "AGENDA DE LA COMMUNAUTÉ": "أجندة المجتمع",
    "Événements & Rencontres": "الفعاليات واللقاءات",
    "Retrouvez les ateliers pratiques, conférences en ligne et rassemblements régionaux organisés partout par Aviary La Plume.":
      "اطّلع على الورش العملية والندوات الإلكترونية واللقاءات الإقليمية التي تنظمها Aviary La Plume.",
    "Prochains rendez-vous": "المواعيد القادمة",
    "Réservez votre place en un clic": "احجز مقعدك بنقرة واحدة",
    "Rencontres": "اللقاءات",
    "Ateliers": "الورش",
    "En ligne": "عن بُعد",
    "Expositions": "المعارض",
    "Rencontre": "لقاء",
    "Atelier": "ورشة",
    "Exposition": "معرض",
    "Jan": "يناير",
    "Fév": "فبراير",
    "Café-passionnés Phyrrura Île-de-France": "لقاء شغوفي بيرورا في إيل دو فرانس",
    "Échanges conviviaux autour de l'alimentation hivernale et partage d'astuces entre membres parisiens.": "نقاش ودّي حول تغذية الشتاء وتبادل النصائح بين الأعضاء.",
    "📍 Paris 12e • 14h30 – 17h30": "📍 باريس 12 • 14:30 – 17:30",
    "Webinaire : Comprendre et apaiser les mordillements": "ندوة عبر الإنترنت: فهم وتهدئة سلوك العضّ",
    "Session interactive Q&R avec Youssef El Amine pour renforcer la complicité avec votre conure.": "جلسة أسئلة وأجوبة تفاعلية مع يوسف الأمين لتعزيز علاقتك بببغائك.",
    "💻 Visioconférence gratuite • 20h00": "💻 لقاء مرئي مجاني • 20:00",
    "Atelier DIY : Jouets de foraging naturels": "ورشة عمل: صناعة ألعاب البحث عن الطعام",
    "Fabriquez 3 jouets stimulants et 100 % sûrs avec du bois de noisetier, raphia et carton brut.": "اصنع 3 ألعاب آمنة ومحفّزة من الخشب الطبيعي والرافيا والكرتون.",
    "📍 Toulouse • Salle des associations": "📍 تولوز • قاعة الجمعيات",
    "Salon Printemps des Oiseaux Exotiques": "معرض الربيع للطيور النادرة",
    "Stand Aviary La Plume, démonstrations d'aménagement de volières et rencontres d'éleveurs éthiques.": "جناح Aviary La Plume مع عروض تجهيز الأقفاص ولقاءات مع مربين مسؤولين.",
    "📍 Lyon Eurexpo • 09h30 – 18h00": "📍 ليون إكسبو • 09:30 – 18:00",
    // Guide Reader Modal dynamic strings
    "Guide complet de l'alimentation du Phyrrura Molina": "الدليل الشامل لتغذية طائر البيرورا مولينا",
    "Lecture 6 min • Mis à jour par Youssef El Amine": "6 دقائق قراءة • محدّث بواسطة يوسف الأمين",
    "Base quotidienne (60 %)": "الوجبة الأساسية اليومية (60%)",
    "Extrudés de qualité adaptés aux petits conures, sans colorants artificiels ni sucres ajoutés.": "حبيبات غذائية عالية الجودة مخصصة للكونيور بدون ألوان صناعية أو سكر مضاف.",
    "Légumes & fruits frais (30 %)": "الخضروات والفواكه الطازجة (30%)",
    "Poivron rouge, carotte, courgette, brocoli, courge, grenade, pomme (sans pépins) et baies en petite quantité.": "فلفل أحمر، جزر، كوسة، بروكلي، قرع، رمان، تفاح بدون بذور وتوت بكمية معتدلة.",
    "Graines & friandises (10 %)": "البذور والمكافآت (10%)",
    "Utilisées principalement pour l'apprentissage positif et le renforcement (tournesol noir, millet).": "تُستخدم أساساً للتدريب الإيجابي والمكافأة مثل بذور دوار الشمس والدخن.",
    "Aliments strictement interdits": "أطعمة ممنوعة تماماً",
    "Avocat, chocolat, caféine, alcool, oignon, ail, persil en grande quantité et noyaux de fruits.": "الأفوكادو، الشوكولاتة، الكافيين، الكحول، البصل، الثوم، البقدونس بكثرة وبذور الفواكه.",
    // Forum body text translations
    "Bonjour à tous ! Mon jeune Phyrrura Molina de 6 mois refuse les courges et les brocolis depuis qu'il fait plus froid. Il mange bien ses extrudés et quelques graines, mais j'aimerais qu'il continue à manger des légumes frais chaque jour. Avez-vous des astuces de préparation (tièdes, râpés, en brochette) ?":
      "مرحباً بالجميع! فرخي ذو الـ 6 أشهر يرفض القرع والبروكلي منذ بداية البرد. يأكل حبيباته جيداً وبعض البذور، لكنني أريد أن يستمر في تناول الخضار الطازجة يومياً. هل لديكم حيل في التحضير؟",
    "Essaie de couper la courge en petits dés légèrement tiédis à la vapeur. Les jeunes conures adorent la texture fondante et la couleur orange !":
      "جرّب تقطيع القرع إلى مكعبات صغيرة دافئة قليلاً على البخار. صغار الكونيور تعشق القوام الطري واللون البرتقالي!",
    "La brochette suspendue près de son perchoir préféré marche à tous les coups chez moi, surtout avec un petit morceau de pomme tout en haut pour attirer sa curiosité.":
      "تعليق الخضار على سيخ بجانب مجثمه المفضل ينجح دائماً، خاصة مع قطعة تفاح صغيرة في الأعلى لجذب فضوله.",
    // Mobile event location formatting
    "Participer →": "← مشاركة",
    "Participer": "مشاركة",
    "Inscrit ✓": "مسجّل ✓",

    // RESOURCES PAGE
    "BIBLIOTHÈQUE PRATIQUE": "المكتبة العملية",
    "Ressources & Guides de Soins": "المصادر وأدلة العناية",
    "Des fiches claires et vérifiées pour accompagner votre Phyrrura Molina au quotidien : nutrition, santé, comportement et aménagement.":
      "ملفات واضحة وموثوقة لمرافقة طائر البيرورا مولينا يومياً: التغذية، الصحة، السلوك والمسكن.",
    "Nos guides essentiels": "أدلتنا الأساسية",
    "Cliquez sur un guide pour le lire en entier": "انقر على أي دليل لقراءته كاملاً",
    "Lire →": "← قراءة",
    "Guide complet de l'alimentation du Phyrrura": "الدليل الشامل لتغذية البيرورا",
    "Proportions idéales entre extrudés, légumes frais, fruits de saison et liste des aliments interdits.": "النسب المثالية بين الحبيبات والخضروات الطازجة والفواكه وقائمة الأطعمة الممنوعة.",
    "6 min de lecture": "6 دقائق قراءة",
    "Calendrier de santé & signaux d'alerte": "جدول الصحة وعلامات الإنذار",
    "Pesée hebdomadaire, hygiène du plumage, fréquence des bains et symptômes qui nécessitent un vétérinaire.": "الوزن الأسبوعي، نظافة الريش، الاستحمام والأعراض التي تستدعي زيارة البيطري.",
    "5 min de lecture": "5 دقائق قراءة",
    "Aménager une volière sûre et stimulante": "تجهيز قفص طيران آمن ومحفّز",
    "Dimensions minimales, essences de bois naturels sans danger et astuces d'enrichissement anti-ennui.": "الأبعاد الموصى بها، الأخشاب الطبيعية الآمنة وأفكار الإثراء لمنع الملل.",
    "7 min de lecture": "7 دقائق قراءة",
    "Apprivoisement & gestion des mordillements": "الترويض والتعامل مع العضّ",
    "Comprendre le langage du bec, rediriger en douceur et instaurer une routine de sommeil apaisante.": "فهم لغة المنقار والتوجيه بلطف وبناء روتين نوم هادئ.",
    "Checklist : bien préparer l'arrivée d'un conure": "قائمة التحضير لاستقبال كونيور جديد",
    "Sécurisation de la maison, premiers jours au calme et choix du vétérinaire aviaire.": "تأمين المنزل، الأيام الأولى بهدوء واختيار طبيب بيطري مختص بالطيور.",
    "4 min de lecture": "4 دقائق قراءة",
    "Accueillir son premier couple de Phyrrura": "استقبال أول زوج من البيرورا",
    "Quarantaine de 30 jours, présentation progressive et vérification de la traçabilité responsable.": "الحجر الصحي لمدة 30 يوماً، التعارف التدريجي والتأكد من المصدر الموثوق.",
    "8 min de lecture": "8 دقائق قراءة",

    // CONTACT PAGE
    "RESTONS EN LIEN": "لنبقَ على تواصل",
    "Contactez Aviary La Plume": "تواصل مع Aviary La Plume",
    "Une question, un partenariat, un club local à référencer ou besoin d’un conseil ? Notre équipe vous répond avec plaisir.":
      "هل لديك سؤال أو طلب شراكة أو رغبة في إدراج نادي محلي؟ فريقنا يسعد بالرد عليك.",
    "E-mail": "البريد الإلكتروني",
    "Téléphone": "الهاتف",
    "WhatsApp direct": "واتساب مباشر",
    "Cliquez sur le bouton vert en bas à droite pour démarrer une discussion instantanée.": "انقر على الزر الأخضر أسفل اليمين لبدء محادثة فورية.",
    "Horaires de réponse": "أوقات الرد",
    "Lundi – Samedi : 09h00 – 19h00": "الإثنين – السبت: 09:00 – 19:00",
    "Communauté internationale": "مجتمع دولي",
    "18 pays représentés • 35+ groupes régionaux actifs": "18 دولة ممثلة • أكثر من 35 مجموعة نشطة",
    "Envoyer un message": "أرسل رسالة",
    "Nous répondons généralement sous 24 heures ouvrées.": "نرد عادة خلال 24 ساعة عمل.",
    "Nom complet": "الاسم الكامل",
    "Sujet": "الموضوع",
    "Question générale sur le Phyrrura Molina": "سؤال عام حول البيرورا مولينا",
    "Rejoindre ou créer un groupe régional": "الانضمام أو إنشاء مجموعة إقليمية",
    "Partenariat / Événement": "شراكة / فعالية",
    "Signaler un souci sur le forum": "الإبلاغ عن مشكلة في المنتدى",
    "Envoyer le message →": "← إرسال الرسالة",
    "QUESTIONS FRÉQUENTES": "الأسئلة الشائعة",
    "FAQ rapide": "أجوبة سريعة",
    "L’inscription sur Aviary La Plume est-elle gratuite ?": "هل التسجيل في Aviary La Plume مجاني؟",
    "Oui ! L’accès au forum, aux guides de soins, à la galerie photos et aux groupes régionaux est entièrement gratuit.":
      "نعم! الوصول إلى المنتدى وأدلة العناية ومعرض الصور والمجموعات الإقليمية مجاني بالكامل.",
    "Comment créer un club régional dans ma ville ?": "كيف أنشئ نادياً محلياً في مدينتي؟",
    "Écrivez-nous via le formulaire ci-dessus en sélectionnant « Rejoindre ou créer un groupe régional » et nos modérateurs valideront votre espace local.":
      "راسلنا عبر النموذج أعلاه واختر «الانضمام أو إنشاء مجموعة إقليمية» وسيعتمد مشرفونا مساحتك المحلية.",
    "Mes conseils santé remplacent-ils un vétérinaire aviaire ?": "هل تغني نصائح الصحة عن الطبيب البيطري المختص بالطيور؟",
    "Non : nos guides et retours de membres sont informatifs. En cas de symptôme inquiétant, consultez rapidement un vétérinaire spécialisé en oiseaux / NAC.":
      "لا: أدلتنا وتجارب الأعضاء إرشادية فقط. عند ظهور أعراض مقلقة يُرجى مراجعة طبيب بيطري مختص بالطيور فوراً.",
  };

  // Attribute translations (placeholders, aria-labels, titles)
  const ATTR_FR_TO_AR = {
    "Rechercher un sujet, un groupe, un membre...": "ابحث عن موضوع أو مجموعة أو عضو...",
    "Écrivez votre message...": "اكتب رسالتك...",
    "Ex : Comment habituer mon conure aux légumes verts ?": "مثال: كيف أعوّد ببغائي على الخضروات؟",
    "Décrivez votre situation ou partagez vos astuces...": "اشرح حالتك أو شارك نصائحك...",
    "Ex : Camille D.": "مثال: ليلى م.",
    "Ex : Léa Martin": "مثال: سارة بن علي",
    "Ex : Paris, Toulouse, Lyon...": "مثال: باريس، الرباط، دبي...",
    "Votre nom": "اسمك الكامل",
    "Expliquez-nous comment nous pouvons vous aider...": "أخبرنا كيف يمكننا مساعدتك...",
    "Partagez votre avis ou votre conseil...": "شارك رأيك أو نصيحتك...",
    "Rechercher": "بحث",
    "Rechercher dans la communauté": "بحث في المجتمع",
    "Ouvrir le menu": "فتح القائمة",
    "Fermer": "إغلاق",
    "Retour en haut": "العودة للأعلى",
    "Retour en haut de la page": "العودة إلى أعلى الصفحة",
    "Ouvrir le chat WhatsApp": "فتح محادثة واتساب",
    "Fermer le chat WhatsApp": "إغلاق محادثة واتساب",
    "Discuter sur WhatsApp": "محادثة عبر واتساب",
    "vous@exemple.fr": "you@example.com",
    "lea@exemple.fr": "sara@example.com",
    "Aviary La Plume - Accueil": "Aviary La Plume - الرئيسية",
  };

  // Pattern translations for dynamic counter text nodes
  const PATTERNS = [
    { re: /^(\d+)\s*réponses?$/, fn: (_, n) => { const v = parseInt(n, 10); return v === 0 ? "0 ردود" : v <= 10 ? `${n} ردود` : `${n} رداً`; } },
    { re: /^(\d+)\s*vues?$/, fn: (_, n) => `${n} مشاهدة` },
    { re: /^(\d[\d\s]*)\s*membres\s*•\s*(\d+)\s*événements$/, fn: (_, m, e) => { const ev = parseInt(e, 10); const word = ev >= 3 && ev <= 10 ? "فعاليات" : "فعالية"; return `\u2066${m.trim()}\u2069 عضو • ${e} ${word}`; } },
    { re: /^inscrits$/, fn: () => `مسجّل` },
    { re: /^(\d+)\s*inscrits$/, fn: (_, n) => `${n} مسجّل` },
    { re: /^Réponses\s*\((\d+)\)$/, fn: (_, n) => `الردود (${n})` },
    { re: /^Membres actifs$/, fn: () => `الأعضاء النشطون` },
    { re: /^Ouverture de WhatsApp\.\.\.$/, fn: () => `جاري فتح واتساب...` },
    { re: /^Votre sujet a été publié sur le forum !$/, fn: () => `تم نشر موضوعك في المنتدى بنجاح!` },
    { re: /^Réponse ajoutée avec succès !$/, fn: () => `تمت إضافة ردك بنجاح!` },
    { re: /^35\+ groupes locaux sont disponibles après inscription !$/, fn: () => `أكثر من 35 مجموعة محلية متاحة بعد التسجيل!` },
    { re: /^Bienvenue (.+) chez Aviary La Plume ! 🎉$/, fn: (_, n) => `مرحباً ${n} في Aviary La Plume! 🎉` },
    { re: /^Retrouvez Aviary La Plume sur (.+)\.$/, fn: (_, s) => `تابع Aviary La Plume على ${s}.` },
    { re: /^Vous suivez désormais (.+)\.$/, fn: (_, n) => `أصبحت تتابع ${n}.` },
    { re: /^Vous ne suivez plus (.+)\.$/, fn: (_, n) => `ألغيت متابعة ${n}.` },
    { re: /^Bienvenue dans « (.+) » !$/, fn: (_, g) => `مرحباً بك في «${g}»!` },
    { re: /^Vous avez quitté « (.+) »\.$/, fn: (_, g) => `غادرت «${g}».` },
    { re: /^Inscription confirmée : « (.+) » !$/, fn: (_, ev) => `تم تأكيد تسجيلك في: «${ev}»!` },
    { re: /^Inscription annulée pour « (.+) »\.$/, fn: (_, ev) => `تم إلغاء تسجيلك في: «${ev}».` },
    { re: /^Merci (.*) ! Votre message a bien été envoyé à Aviary La Plume\.$/, fn: (_, n) => `شكراً ${n}! تم إرسال رسالتك إلى Aviary La Plume بنجاح.` },
    { re: /^(\d+) sujets? trouvés? \((.+)\)$/, fn: (_, n) => `تم العثور على ${n} موضوع` },
  ];

  // Store original French values so toggling back restores cleanly
  const textOrig = new WeakMap();
  const attrOrig = new WeakMap();

  let currentLang = localStorage.getItem(LANG_KEY) === "ar" ? "ar" : "fr";
  let isApplying = false;

  function translateString(fr) {
    if (!fr) return fr;
    const trimmed = fr.trim();
    if (!trimmed) return fr;
    if (FR_TO_AR[trimmed]) {
      return fr.replace(trimmed, FR_TO_AR[trimmed]);
    }
    if (ATTR_FR_TO_AR[trimmed]) {
      return fr.replace(trimmed, ATTR_FR_TO_AR[trimmed]);
    }
    for (const p of PATTERNS) {
      if (p.re.test(trimmed)) {
        return fr.replace(trimmed, trimmed.replace(p.re, p.fn));
      }
    }
    // Partial safe replacement for "membres • X événements" split text node
    if (/membres\s*•\s*(\d+)\s*événements/.test(trimmed)) {
      return fr.replace(/membres\s*•\s*(\d+)\s*événements/, (_, e) => {
        const ev = parseInt(e, 10);
        return `عضو • ${e} ${ev >= 3 && ev <= 10 ? "فعاليات" : "فعالية"}`;
      });
    }
    return fr;
  }

  function applyTranslations(root = document.body) {
    if (!root || isApplying) return;
    isApplying = true;
    try {
      // Translate <title>
      if (!attrOrig.has(document.head)) attrOrig.set(document.head, { title: document.title });
      const origTitle = attrOrig.get(document.head).title;
      document.title = currentLang === "ar" ? (FR_TO_AR[origTitle] || origTitle) : origTitle;

      // Walk text nodes
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          const p = node.parentElement;
          if (!p) return NodeFilter.FILTER_REJECT;
          const tag = p.tagName;
          if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT") return NodeFilter.FILTER_REJECT;
          if (p.hasAttribute("data-no-i18n")) return NodeFilter.FILTER_REJECT;
          return node.nodeValue && node.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
        },
      });

      let node;
      while ((node = walker.nextNode())) {
        if (!textOrig.has(node)) {
          textOrig.set(node, node.nodeValue);
        }
        const orig = textOrig.get(node);
        node.nodeValue = currentLang === "ar" ? translateString(orig) : orig;
      }

      // Translate attributes
      const attrNames = ["placeholder", "aria-label", "title"];
      const elements = root.querySelectorAll("[placeholder], [aria-label], [title]");
      elements.forEach((el) => {
        if (el.hasAttribute("data-no-i18n")) return;
        let saved = attrOrig.get(el);
        if (!saved) {
          saved = {};
          attrOrig.set(el, saved);
        }
        attrNames.forEach((attr) => {
          if (!el.hasAttribute(attr)) return;
          if (!(attr in saved)) {
            saved[attr] = el.getAttribute(attr);
          }
          const origVal = saved[attr];
          if (currentLang === "ar") {
            el.setAttribute(attr, translateString(origVal));
          } else {
            el.setAttribute(attr, origVal);
          }
        });
      });

      // Update lang switcher button states
      document.querySelectorAll(".lang-switch-btn").forEach((btn) => {
        const isAr = currentLang === "ar";
        btn.querySelector('[data-lang-opt="fr"]')?.classList.toggle("active", !isAr);
        btn.querySelector('[data-lang-opt="ar"]')?.classList.toggle("active", isAr);
        btn.setAttribute("aria-label", isAr ? "Passer en français" : "التبديل إلى العربية");
      });
    } finally {
      isApplying = false;
    }
  }

  function setLanguage(lang) {
    currentLang = lang === "ar" ? "ar" : "fr";
    localStorage.setItem(LANG_KEY, currentLang);
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
    applyTranslations(document.body);
    window.dispatchEvent(new CustomEvent("alp:langchange", { detail: { lang: currentLang } }));
  }

  // Inject FR | عربي toggle right into .header-actions on every page
  function injectLangToggle() {
    const actions = document.querySelector(".header-actions");
    if (!actions || document.getElementById("langToggleBtn")) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "langToggleBtn";
    btn.className = "lang-switch-btn";
    btn.setAttribute("data-no-i18n", "");
    btn.setAttribute("title", "FR / العربية");
    btn.innerHTML = `
      <span class="lang-opt ${currentLang === "fr" ? "active" : ""}" data-lang-opt="fr">FR</span>
      <span class="lang-sep" aria-hidden="true">|</span>
      <span class="lang-opt ${currentLang === "ar" ? "active" : ""}" data-lang-opt="ar">عربي</span>
    `;

    btn.addEventListener("click", () => {
      setLanguage(currentLang === "fr" ? "ar" : "fr");
    });

    actions.insertBefore(btn, actions.firstChild);
  }

  // Expose API
  window.alpLang = () => currentLang;
  window.alpSetLang = setLanguage;
  window.alpTranslate = (fr) => (currentLang === "ar" ? translateString(fr) : fr);
  window.alpApplyTranslations = applyTranslations;

  // Apply dir/lang immediately before paint to prevent flash
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";

  document.addEventListener("DOMContentLoaded", () => {
    injectLangToggle();
    applyTranslations(document.body);
  });

  // Also observe dynamic modal/forum renders when Arabic is active
  let timer = null;
  const observer = new MutationObserver(() => {
    if (isApplying || currentLang !== "ar") return;
    clearTimeout(timer);
    timer = setTimeout(() => applyTranslations(document.body), 20);
  });
  document.addEventListener("DOMContentLoaded", () => {
    observer.observe(document.body, { childList: true, subtree: true });
  });
})();
