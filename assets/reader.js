(() => {
  'use strict';
  const paths = [
  {
    "name": "From knowledge to wisdom",
    "links": [
      "/atlas/universal-principles/universal-principles.html",
      "/atlas/mental-models/reality-wisdom-loop.html",
      "/spirit/spiritual-growth/afaq-enfus-wisdom-formation.html",
      "/spirit/spiritual-growth/harmony-with-reality.html"
    ]
  },
  {
    "name": "From intention to character",
    "links": [
      "/spirit/moral-psychology/worship-ego-nearness.html",
      "/spirit/ahlak-and-virtue/noble-character.html",
      "/spirit/moral-psychology/muhasebe.html",
      "/spirit/spiritual-growth/foci-of-transformation.html"
    ]
  },
  {
    "name": "Reading a civilization",
    "links": [
      "/atlas/global-history/historical-pattern-atlas.html",
      "/faith/islamic-intellectual-history/the-hidden-wires-of-ibn-khaldun.html",
      "/civilization/geopolitics/how-global-power-shifts.html",
      "/civilization/civilizations/typologies-of-societies.html"
    ]
  },
  {
    "name": "A closer reading of the Qur’an",
    "links": [
      "/learning/languages/arabic-balaghah.html",
      "/faith/islamic-studies/tafseer.html",
      "/faith/quran-and-hadith/kuran-ilimleri-atlasi.html",
      "/faith/quran-and-hadith/resources.html"
    ]
  },
  {
    "name": "The home we inherit",
    "links": [
      "/life/family/family-of-origin-guide.html",
      "/life/family/family-therapy.html",
      "/spirit/spiritual-growth/heavenly-home.html",
      "/life/family/family-workshops-trainer-guide.html"
    ]
  },
  {
    "name": "From curiosity to invention",
    "links": [
      "/atlas/mental-models/universal-problem-taxonomy.html",
      "/atlas/mental-models/from-problem-to-value.html",
      "/atlas/reference-guides/atlas-of-potential-breakthroughs.html",
      "/atlas/mental-models/architecture-of-experience.html"
    ]
  },
  {
    "name": "Learning to listen across faiths",
    "links": [
      "/faith/comparative-religion/shared-themes-of-religions.html",
      "/faith/comparative-religion/holiness-across-traditions.html",
      "/faith/comparative-religion/chaplaincy.html",
      "/spirit/ahlak-and-virtue/signs-of-spiritual-health.html"
    ]
  },
  {
    "name": "Seeing through Japanese eyes",
    "links": [
      "/civilization/world-cultures/japan/japan-cultural-guide.html",
      "/civilization/world-cultures/japan/japan-japanese-mind.html",
      "/civilization/world-cultures/japan/japan-philosophy-of-making.html",
      "/civilization/world-cultures/japan/japan-spiritual-japan.html"
    ]
  },
  {
    "name": "When systems fail",
    "links": [
      "/tech/devops/responsibilities.html",
      "/tech/observability/datadog.html",
      "/life/wellbeing/devops-psychological-resilience.html",
      "/tech/devops/devops-reference.html"
    ]
  },
  {
    "name": "Training the heart",
    "links": [
      "/faith/islamic-studies/science-of-the-heart.html",
      "/spirit/sufism/sufi-path-to-spirituality.html",
      "/spirit/sufism/insan-kamil.html",
      "/spirit/moral-psychology/veils-that-block-divine-guidance.html"
    ]
  },
  {
    "name": "Nature at different scales",
    "links": [
      "/atlas/reference-guides/reading-spring.html",
      "/atlas/science-and-mathematics/math-as-a-language.html",
      "/atlas/science-and-mathematics/physics-map-scales-questions.html",
      "/atlas/science-and-mathematics/thermodynamics.html"
    ]
  },
  {
    "name": "Beyond our own group",
    "links": [
      "/atlas/universal-principles/the-enduring-nature-of-tribalism.html",
      "/civilization/geopolitics/cultural-and-religious-conflict-zones.html",
      "/faith/comparative-religion/bridging-the-sects.html",
      "/civilization/social-movements/refugee-integration-guide.html"
    ]
  },
  {
    "name": "How a legal judgment takes shape",
    "links": [
      "/faith/islamic-studies/usul-hadith.html",
      "/faith/islamic-studies/usul-fiqh.html",
      "/faith/islamic-intellectual-history/mujtahid's-path.html",
      "/faith/islamic-studies/essential-books--islam.html"
    ]
  },
  {
    "name": "A community takes stock",
    "links": [
      "/civilization/social-movements/lifecycle-of-movements.html",
      "/hizmet/hizmet-vision-and-resources/community-assessment-wheel.html",
      "/hizmet/community/social-issues-and-hizmet.html",
      "/hizmet/institutions/hizmet-toplumu-stratejik-degerlendirme.html"
    ]
  },
  {
    "name": "Choosing a meaning",
    "links": [
      "/spirit/spiritual-growth/meaning-patterns.html",
      "/spirit/spiritual-growth/meaning-we-choose.html",
      "/spirit/moral-psychology/why-do-you-matter.html",
      "/spirit/moral-psychology/theology-of-vulnerability.html"
    ]
  },
  {
    "name": "Faith on the move",
    "links": [
      "/faith/comparative-religion/religions-timeline.html",
      "/atlas/global-history/islamic-history-civilization.html",
      "/faith/islamic-studies/islam-in-china.html",
      "/civilization/civilizations/atlas-of-melody-muslim-world.html"
    ]
  },
  {
    "name": "Attention during Ramadan",
    "links": [
      "/spirit/ramadan-and-practice/ramadan-as-universal-calibrator.html",
      "/spirit/ramadan-and-practice/fasting-the-mind.html",
      "/spirit/moral-psychology/spiritual-digestion-divine-presence.html",
      "/spirit/spiritual-growth/preparing-the-vessel.html"
    ]
  },
  {
    "name": "Language under pressure",
    "links": [
      "/learning/languages/world-languages.html",
      "/atlas/mental-models/global-communication-styles.html",
      "/atlas/mental-models/language-under-surveillance.html",
      "/civilization/world-cultures/influential-cultures.html"
    ]
  },
  {
    "name": "Building with AI",
    "links": [
      "/tech/ai-and-mlops/ai-field-guide.html",
      "/tech/ai-and-mlops/llm-rag-agent-and-agentic-ai.html",
      "/tech/devops/ocient.html",
      "/tech/devops/datacenter.html"
    ]
  },
  {
    "name": "Examining a difficult decision",
    "links": [
      "/atlas/mental-models/why-humans-make-bad-decisions.html",
      "/spirit/ahlak-and-virtue/moral-distortion-framework.html",
      "/spirit/spiritual-growth/prophetic-cognitive-balance.html",
      "/life/self-knowledge/internal-energy-management.html"
    ]
  }
];
  const pref = 'yb.reading.enabled', bookmark = 'yb.reading.last';
  // One curated catalog serves the homepage graph and article recommendations.
  const topicCatalog = [
    ["Balance","When does a useful practice become too much of a good thing?",["/spirit/ahlak-and-virtue/moral-distortion-framework.html","Character"],["/life/self-knowledge/internal-energy-management.html","Psychology"],["/spirit/ramadan-and-practice/ramadan-as-universal-calibrator.html","Spiritual practice"],["/life/wellbeing/devops-psychological-resilience.html","Engineering"]],
    ["Resilience","What makes recovery possible after a disruption?",["/life/wellbeing/how-body-repairs-itself.html","Biology"],["/life/wellbeing/devops-psychological-resilience.html","Engineering"],["/life/family/family-therapy.html","Family therapy"],["/civilization/social-movements/lifecycle-of-movements.html","Sociology"]],
    ["Discernment","How do we know when to trust our own judgment?",["/atlas/mental-models/why-humans-make-bad-decisions.html","Decision science"],["/atlas/mental-models/reality-wisdom-loop.html","Philosophy"],["/spirit/moral-psychology/muhasebe.html","Spiritual practice"],["/spirit/ahlak-and-virtue/moral-distortion-framework.html","Ethics"]],
    ["Listening","What changes when we listen for context as well as words?",["/atlas/mental-models/global-communication-styles.html","Communication"],["/life/family/family-of-origin-guide.html","Family life"],["/faith/comparative-religion/chaplaincy.html","Pastoral care"],["/faith/islamic-studies/tafseer.html","Qur’anic studies"]],
    ["Feedback","Which signals tell us that something needs to change?",["/tech/observability/datadog.html","Observability"],["/spirit/moral-psychology/inner-observability-dashboard.html","Self-awareness"],["/hizmet/hizmet-vision-and-resources/community-assessment-wheel.html","Community"],["/spirit/moral-psychology/muhasebe.html","Self-examination"]],
    ["Attention","What becomes visible when we stop reacting?",["/spirit/ramadan-and-practice/fasting-the-mind.html","Mental fasting"],["/life/self-knowledge/internal-energy-management.html","Energy limits"],["/tech/observability/datadog.html","Signal and noise"],["/faith/comparative-religion/chaplaincy.html","Presence"]],
    ["Judgment","When should a first impression be revised?",["/atlas/mental-models/why-humans-make-bad-decisions.html","Cognitive bias"],["/faith/islamic-studies/usul-fiqh.html","Legal reasoning"],["/spirit/moral-psychology/muhasebe.html","Self-review"],["/atlas/mental-models/reality-wisdom-loop.html","Evidence"]],
    ["Trust","What makes testimony worth relying on?",["/faith/islamic-studies/usul-hadith.html","Transmission"],["/life/family/family-therapy.html","Repairing relationships"],["/tech/ai-and-mlops/llm-rag-agent-and-agentic-ai.html","Checking sources"],["/civilization/geopolitics/international-governance.html","Institutions"]],
    ["Belonging","How can a group welcome difference?",["/atlas/universal-principles/the-enduring-nature-of-tribalism.html","Tribal loyalties"],["/civilization/social-movements/refugee-integration-guide.html","Integration"],["/hizmet/community/turkish-identity-guide.html","Identity"],["/life/family/family-of-origin-guide.html","Family roles"]],
    ["Recovery","What should be restored after a crisis?",["/life/wellbeing/how-body-repairs-itself.html","Tissue repair"],["/life/wellbeing/devops-psychological-resilience.html","On-call stress"],["/civilization/social-movements/lifecycle-of-movements.html","Renewal"],["/life/family/family-therapy.html","Family patterns"]],
    ["Power","Who gets to decide which voices count?",["/faith/comparative-religion/truth-and-power.html","Truth claims"],["/atlas/mental-models/language-under-surveillance.html","Speech"],["/civilization/geopolitics/how-global-power-shifts.html","Global shifts"],["/life/family/family-of-origin-guide.html","Inherited roles"]],
    ["Meaning","How does experience become a story we live by?",["/atlas/mental-models/architecture-of-experience.html","Perception"],["/spirit/spiritual-growth/meaning-we-choose.html","Choice"],["/faith/comparative-religion/chaplaincy.html","Suffering"],["/learning/languages/arabic-balaghah.html","Rhetoric"]],
    ["Patterns","Which repetitions reveal a deeper structure?",["/atlas/global-history/historical-pattern-atlas.html","Historical cycles"],["/atlas/science-and-mathematics/doganin-sudokusu.html","Nature"],["/arts/music/bendir-usuller.html","Rhythm"],["/life/family/family-therapy.html","Recurring conflict"]],
    ["Limits","When is a constraint productive?",["/atlas/science-and-mathematics/thermodynamics.html","Energy costs"],["/life/self-knowledge/internal-energy-management.html","Capacity"],["/civilization/world-cultures/japan/japan-philosophy-of-making.html","Craft"],["/spirit/ramadan-and-practice/ramadan-as-universal-calibrator.html","Fasting"]],
    ["Change","What must stay stable for change to last?",["/spirit/spiritual-growth/foci-of-transformation.html","Inner growth"],["/civilization/social-movements/lifecycle-of-movements.html","Movements"],["/tech/devops/ansible.html","Configuration"],["/life/family/family-workshops-trainer-guide.html","Family practice"]],
    ["Language","What can a language express that another cannot?",["/learning/languages/world-languages.html","Translation"],["/atlas/science-and-mathematics/math-as-a-language.html","Mathematics"],["/learning/languages/arabic-balaghah.html","Eloquence"],["/civilization/world-cultures/japan/japan-japanese-mind.html","Culture"]],
    ["Beauty","How does form shape what we feel?",["/arts/aesthetics/home-design-philosophies.html","Homes"],["/arts/islamic-arts/calligraphy-generator.html","Letterforms"],["/civilization/civilizations/atlas-of-melody-muslim-world.html","Melody"],["/faith/comparative-religion/holiness-across-traditions.html","Sacred space"]],
    ["Rhythm","How do repeated intervals organize a life?",["/arts/music/bendir-usuller.html","Percussion"],["/spirit/ramadan-and-practice/ramadan-as-universal-calibrator.html","Ramadan"],["/arts/music/suno-structure-extractor.html","Song structure"],["/life/self-knowledge/internal-energy-management.html","Work and rest"]],
    ["Craft","What is learned through patient repetition?",["/civilization/world-cultures/japan/japan-philosophy-of-making.html","Making"],["/arts/food/mechanics-of-cooking.html","Cooking"],["/arts/islamic-arts/calligraphy-generator.html","Calligraphy"],["/spirit/ahlak-and-virtue/noble-character.html","Character"]],
    ["Silence","When does saying less communicate more?",["/atlas/mental-models/global-communication-styles.html","Social cues"],["/faith/comparative-religion/chaplaincy.html","Accompaniment"],["/spirit/ramadan-and-practice/fasting-the-mind.html","Attention"],["/civilization/world-cultures/japan/japan-japanese-mind.html","Restraint"]],
    ["Memory","How do communities choose what survives?",["/faith/islamic-studies/usul-hadith.html","Narration"],["/atlas/global-history/global-history.html","Chronology"],["/hizmet/community/turkish-identity-guide.html","Heritage"],["/life/family/family-of-origin-guide.html","Family stories"]],
    ["Evidence","How do we test what we think we know?",["/tech/observability/datadog.html","Tracing"],["/faith/islamic-studies/usul-hadith.html","Reliability"],["/atlas/mental-models/reality-wisdom-loop.html","Observation"],["/atlas/science-and-mathematics/physics-map-scales-questions.html","Measurement"]],
    ["Scale","What changes when we zoom out?",["/atlas/science-and-mathematics/physics-map-scales-questions.html","Physics"],["/tech/devops/datacenter.html","Infrastructure"],["/civilization/geopolitics/how-global-power-shifts.html","Nations"],["/faith/comparative-religion/anthropocentrism.html","Human perspective"]],
    ["Order","How do simple rules produce complex outcomes?",["/atlas/science-and-mathematics/doganin-sudokusu.html","Natural patterns"],["/atlas/science-and-mathematics/math-as-a-language.html","Symbols"],["/tech/devops/ansible.html","Automation"],["/civilization/civilizations/typologies-of-societies.html","Social structure"]],
    ["Uncertainty","How do we act before we know enough?",["/atlas/mental-models/why-humans-make-bad-decisions.html","Decisions"],["/faith/islamic-intellectual-history/mujtahid's-path.html","Interpretation"],["/life/wellbeing/devops-psychological-resilience.html","Incidents"],["/spirit/moral-psychology/theology-of-vulnerability.html","Vulnerability"]],
    ["Purpose","How do we decide what deserves our effort?",["/spirit/moral-psychology/why-do-you-matter.html","Worth"],["/atlas/mental-models/from-problem-to-value.html","Value"],["/hizmet/hizmet-vision-and-resources/community-assessment-wheel.html","Service"],["/spirit/moral-psychology/worship-ego-nearness.html","Intention"]],
    ["Responsibility","Where does personal duty meet collective duty?",["/tech/devops/responsibilities.html","Operations"],["/spirit/ahlak-and-virtue/noble-character.html","Conduct"],["/civilization/geopolitics/international-governance.html","Governance"],["/hizmet/community/social-issues-and-hizmet.html","Community"]],
    ["Learning","How does information turn into skill?",["/faith/islamic-studies/madrasa-books.html","Curriculum"],["/learning/languages/japanese-guide.html","Language"],["/civilization/world-cultures/japan/japan-philosophy-of-making.html","Apprenticeship"],["/hizmet/hizmet-vision-and-resources/gulen-study-circle.html","Study circles"]],
    ["Wisdom","How does reflection change a decision?",["/atlas/mental-models/reality-wisdom-loop.html","Action"],["/spirit/spiritual-growth/afaq-enfus-wisdom-formation.html","Outer and inner"],["/atlas/big-questions/philosophy-big-questions.html","Philosophy"],["/spirit/spiritual-growth/prophetic-cognitive-balance.html","Balance"]],
    ["Perspective","How much of reality depends on the observer?",["/atlas/science-and-mathematics/consciousness-first-physics.html","Consciousness"],["/faith/comparative-religion/anthropocentrism.html","Human bias"],["/atlas/mental-models/global-communication-styles.html","Culture"],["/spirit/ahlak-and-virtue/moral-distortion-framework.html","Distortion"]],
    ["Conflict","What keeps disagreement from becoming division?",["/faith/comparative-religion/bridging-the-sects.html","Dialogue"],["/civilization/geopolitics/cultural-and-religious-conflict-zones.html","Fault lines"],["/life/family/family-therapy.html","Family systems"],["/atlas/universal-principles/the-enduring-nature-of-tribalism.html","Group loyalty"]],
    ["Hospitality","What makes a stranger feel at home?",["/civilization/social-movements/refugee-integration-guide.html","Arrival"],["/civilization/world-cultures/japan/japan-cultural-guide.html","Customs"],["/spirit/spiritual-growth/heavenly-home.html","Home life"],["/arts/aesthetics/home-design-philosophies.html","Living spaces"]],
    ["Identity","Which parts of ourselves do we inherit?",["/hizmet/community/turkish-identity-guide.html","Turkish identity"],["/life/family/family-of-origin-guide.html","Family scripts"],["/faith/islamic-studies/islam-in-china.html","Religious minorities"],["/civilization/world-cultures/japan/japan-japanese-mind.html","Cultural habits"]],
    ["Tradition","How can a practice travel without losing its meaning?",["/faith/islamic-studies/islam-in-china.html","China"],["/civilization/civilizations/atlas-of-melody-muslim-world.html","Musical lineages"],["/faith/quran-and-hadith/sunnet-okumalar.html","Prophetic example"],["/civilization/world-cultures/japan/japan-philosophy-of-making.html","Craft lineages"]],
    ["Interpretation","How does context change what a text means?",["/faith/islamic-studies/tafseer.html","Commentary"],["/learning/languages/arabic-balaghah.html","Figurative speech"],["/atlas/mental-models/language-under-surveillance.html","Political pressure"],["/faith/islamic-studies/usul-fiqh.html","Method"]],
    ["Inquiry","Which question should come first?",["/atlas/big-questions/philosophy-big-questions.html","Philosophy"],["/atlas/mental-models/universal-problem-taxonomy.html","Problem types"],["/faith/quran-and-hadith/kuran-ilimleri-atlasi.html","Qur’anic studies"],["/tech/ai-and-mlops/ai-field-guide.html","Artificial intelligence"]],
    ["Discovery","Where do new ideas come from?",["/atlas/reference-guides/atlas-of-potential-breakthroughs.html","Invention"],["/civilization/world-cultures/jewish-intellectual-artistic-achievement.html","Creative communities"],["/tech/ai-and-mlops/llm-rag-agent-and-agentic-ai.html","Retrieval"],["/atlas/mental-models/reality-wisdom-loop.html","Reflection"]],
    ["Repair","How can we address causes rather than symptoms?",["/life/wellbeing/how-body-repairs-itself.html","Healing"],["/life/family/family-therapy.html","Relationships"],["/tech/observability/datadog.html","Diagnostics"],["/hizmet/hizmet-vision-and-resources/community-assessment-wheel.html","Community assessment"]],
    ["Systems","Where does a local change affect the whole?",["/life/family/family-therapy.html","Families"],["/tech/devops/datacenter.html","Data centers"],["/civilization/civilizations/typologies-of-societies.html","Societies"],["/atlas/science-and-mathematics/thermodynamics.html","Energy flows"]],
    ["Adaptation","How do we adjust without losing direction?",["/civilization/social-movements/refugee-integration-guide.html","Migration"],["/life/wellbeing/devops-psychological-resilience.html","Resilience"],["/spirit/spiritual-growth/foci-of-transformation.html","Transformation"],["/civilization/social-movements/lifecycle-of-movements.html","Institutions"]],
    ["Freedom","What can a person choose under pressure?",["/atlas/mental-models/language-under-surveillance.html","Expression"],["/civilization/geopolitics/guc-konsolidasyonuna-karsi-demokratik-mucadele.html","Civic action"],["/spirit/spiritual-growth/meaning-we-choose.html","Meaning"],["/life/wellbeing/to-tame-or-to-tend.html","Self-control"]],
    ["Care","How can help preserve another person’s agency?",["/faith/comparative-religion/chaplaincy.html","Chaplaincy"],["/life/family/family-workshops-trainer-guide.html","Parenting"],["/civilization/social-movements/refugee-integration-guide.html","Support"],["/spirit/moral-psychology/theology-of-vulnerability.html","Vulnerability"]],
    ["Character","How does a repeated choice become a virtue?",["/spirit/ahlak-and-virtue/noble-character.html","Conduct"],["/spirit/ahlak-and-virtue/hane-i-saadette-ihlas.html","Sincerity"],["/hizmet/hizmet-vision-and-resources/personal-development-wheel.html","Development"],["/civilization/world-cultures/japan/japan-philosophy-of-making.html","Standards"]],
    ["Discipline","How can routine make space for growth?",["/spirit/ramadan-and-practice/ramadan-as-universal-calibrator.html","Fasting"],["/arts/music/bendir-usuller.html","Musical practice"],["/tech/devops/ansible.html","Repeatability"],["/hizmet/hizmet-vision-and-resources/personal-development-wheel.html","Self-assessment"]],
    ["Presence","What brings our attention back to this moment?",["/spirit/moral-psychology/spiritual-digestion-divine-presence.html","Awareness"],["/faith/comparative-religion/chaplaincy.html","Listening"],["/civilization/world-cultures/japan/japan-spiritual-japan.html","Sacred places"],["/atlas/mental-models/architecture-of-experience.html","Experience"]],
    ["Humility","What helps us recognize our blind spots?",["/spirit/moral-psychology/veils-that-block-divine-guidance.html","Veils"],["/atlas/mental-models/why-humans-make-bad-decisions.html","Bias"],["/faith/comparative-religion/anthropocentrism.html","Perspective"],["/spirit/moral-psychology/inner-observability-dashboard.html","Inner signals"]],
    ["Guidance","When does advice help someone grow?",["/spirit/spiritual-therapy/spiritual-guidance.html","Mentorship"],["/faith/comparative-religion/chaplaincy.html","Pastoral care"],["/hizmet/hizmet-vision-and-resources/gulen-study-circle.html","Shared study"],["/life/family/family-workshops-trainer-guide.html","Facilitation"]],
    ["Connection","What bridges distance between people?",["/atlas/mental-models/global-communication-styles.html","Conversation"],["/faith/comparative-religion/shared-themes-of-religions.html","Shared themes"],["/civilization/social-movements/refugee-integration-guide.html","Integration"],["/spirit/spiritual-growth/heavenly-home.html","Family life"]],
    ["Renewal","How does a fresh start become a lasting change?",["/spirit/ramadan-and-practice/ramadan-as-universal-calibrator.html","Ritual"],["/civilization/social-movements/lifecycle-of-movements.html","Organizations"],["/life/wellbeing/how-body-repairs-itself.html","Regeneration"],["/hizmet/institutions/hizmet-toplumu-stratejik-degerlendirme.html","Community review"]],
    ["Time","How does the timescale change our explanation?",["/atlas/global-history/global-history.html","History"],["/atlas/science-and-mathematics/thermodynamics.html","Irreversibility"],["/arts/music/bendir-usuller.html","Tempo"],["/spirit/spiritual-growth/stages-of-spiritual-journey.html","Spiritual stages"]]
  ];
  const readingThemes = [
    ["Sufi thought and practice","/faith/islamic-intellectual-history/ibn-arabi.html","/faith/islamic-studies/science-of-the-heart.html","/spirit/sufism/sufi-path-to-spirituality.html","/spirit/sufism/insan-kamil.html","/spirit/spiritual-growth/from-survival-to-baqa.html","/hizmet/hizmet-vision-and-resources/kalbin-zumrut-tepeleri-arama.html"],
    ["Comparative spiritual journeys","/spirit/spiritual-growth/stages-of-spiritual-journey.html","/spirit/sufism/sufi-path-to-spirituality.html","/faith/comparative-religion/ascension-narratives-abrahamic.html","/spirit/spiritual-growth/harmony-with-reality.html","/spirit/ahlak-and-virtue/signs-of-spiritual-health.html","/faith/comparative-religion/shared-themes-of-religions.html"],
    ["Studying religious traditions","/faith/comparative-religion/religions-timeline.html","/atlas/global-history/islamic-history-civilization.html","/atlas/global-history/european-history-civilization.html","/civilization/world-cultures/japan/japan-spiritual-japan.html","/atlas/reference-guides/polity-atlas.html"],
    ["History and social structures","/atlas/global-history/european-history-civilization.html","/atlas/global-history/modern-turkish-history-global-context.html","/atlas/global-history/historical-pattern-atlas.html","/faith/islamic-intellectual-history/the-hidden-wires-of-ibn-khaldun.html","/atlas/global-history/islamic-history-civilization.html"],
    ["Languages and cultural encounters","/civilization/world-cultures/japan/japan-factsheet.html","/civilization/world-cultures/japan/japan-cultural-guide.html","/civilization/world-cultures/japan/japan-itinerary.html","/learning/languages/japanese-guide.html","/learning/languages/survival-japanese.html"],
    ["Japanese ideas in practice","/civilization/world-cultures/japan/japan-japanese-mind.html","/civilization/world-cultures/japan/japan-philosophy-of-making.html","/civilization/world-cultures/japan/japan-cultural-guide.html","/arts/craft/the-five-arts.html"],
    ["Reliable data infrastructure","/tech/devops/ocient.html","/tech/devops/datacenter.html","/tech/observability/datadog.html","/tech/devops/ansible.html","/tech/devops/devops-reference.html"],
    ["Reasoning about reality","/atlas/big-questions/metaphysics-structured-guide.html","/atlas/big-questions/nursi-big-questions.html","/faith/islamic-studies/the-grammar-of-belief-kalam.html","/atlas/big-questions/philosophy-big-questions.html","/spirit/spiritual-growth/sovereignty-of-absent.html"],
    ["Methods of inquiry","/atlas/big-questions/map-of-the-disciplines.html","/atlas/reference-guides/reference-works-field-guide.html","/atlas/reference-guides/essential-books.html","/atlas/reference-guides/500-facts.html","/atlas/universal-principles/universal-principles.html"],
    ["Classical Islamic study","/learning/languages/arabic-balaghah.html","/faith/islamic-studies/essential-books--islam.html","/faith/islamic-studies/madrasa-books.html","/faith/quran-and-hadith/resources.html","/faith/quran-and-hadith/kuran-ilimleri-atlasi.html"],
    ["Cultural and political boundaries","/civilization/geopolitics/frontier-nations.html","/civilization/world-cultures/guide-to-the-turkic-world.html","/civilization/world-cultures/influential-cultures.html","/atlas/universal-principles/the-enduring-nature-of-tribalism.html","/civilization/social-movements/refugee-integration-guide.html"],
    ["Power and accountability","/civilization/geopolitics/erdogan-guc-konsolidasyonu.html","/civilization/geopolitics/guc-konsolidasyonuna-karsi-demokratik-mucadele.html","/faith/comparative-religion/truth-and-power.html","/civilization/geopolitics/international-governance.html"],
    ["Community reflection and renewal","/hizmet/hizmet-vision-and-resources/nerede-duruyoruz-100-soruda-hizmet.html","/hizmet/hizmet-vision-and-resources/research-library.html","/hizmet/hizmet-vision-and-resources/resources-and-toolbox.html","/hizmet/vision/gulen-gelecek-medeniyet-tasavvuru.html","/hizmet/hizmet-vision-and-resources/community-assessment-wheel.html"],
    ["Spiritual preparation and renewal","/spirit/spiritual-growth/preparing-the-vessel.html","/spirit/moral-psychology/spiritual-digestion-divine-presence.html","/faith/quran-and-hadith/which-surah-for-which-condition.html","/spirit/spiritual-growth/foci-of-transformation.html","/spirit/ahlak-and-virtue/signs-of-spiritual-health.html"],
    ["Meaning and vulnerability","/spirit/spiritual-growth/meaning-patterns.html","/spirit/spiritual-growth/meaning-we-choose.html","/spirit/moral-psychology/theology-of-vulnerability.html","/faith/comparative-religion/chaplaincy.html"],
    ["Observation and natural processes","/atlas/reference-guides/reading-spring.html","/atlas/science-and-mathematics/doganin-sudokusu.html","/life/wellbeing/how-body-repairs-itself.html","/life/wellbeing/minor-health-botherings.html"],
    ["Family relationships and clinical practice","/life/family/family-therapy.html","/life/family/family-of-origin-guide.html","/life/family/family-workshops-trainer-guide.html","/faith/comparative-religion/chaplaincy.html"],
    ["Arabic language, art and interpretation","/arts/islamic-arts/calligraphy-generator.html","/learning/languages/arabic-balaghah.html","/faith/islamic-studies/tafseer.html","/arts/craft/the-five-arts.html"]
  ];
  const keywordGroups = [
    ['wisdom','hikmet','knowledge','marifet','dikw'],
    ['character','virtue','ahlak','ahlâk','muhasebe','ego'],
    ['worship','prayer','ibadet','namaz','dua'],
    ['quran','kuran','tefsir','tafsir','surah'],
    ['civilization','medeniyet','history','tarih'],
    ['sufism','tasavvuf','spiritual','maneviyat'],
    ['kubernetes','devops','sre','observability']
  ];
  const groupNames=['wisdom','character','prayer','Qur’an','history','spirituality','infrastructure'];
  /* KNOWLEDGE:approved:START */
  const approvedIntegrations = {
  "/atlas/global-history/after-the-throne-falls.html": {
    "concepts": {
      "Change": "Removing a ruler or removing an office",
      "Order": "Belief and institutions behind public peace",
      "Power": "What force can fill and what it cannot",
      "Trust": "People whose word outlives the state"
    },
    "note": "The article compares seven collapses to ask which surviving institutions and relationships shape what follows.",
    "paths": [
      "Reading a civilization"
    ],
    "question": "When an authority deserves to fall, what should be left standing?",
    "related": [
      "/faith/comparative-religion/truth-and-power.html",
      "/faith/islamic-intellectual-history/the-hidden-wires-of-ibn-khaldun.html",
      "/atlas/global-history/modern-turkish-history-global-context.html",
      "/civilization/geopolitics/how-global-power-shifts.html"
    ]
  },
  "/atlas/global-history/global-awakening-enlightenment-movements.html": {
    "concepts": {
      "Change": "Reform and continuity",
      "Identity": "Tradition and modernity",
      "Learning": "Schools, translation and intellectual renewal",
      "Power": "Constitutional reform and the limits of authority"
    },
    "note": "Pilot: the essay explicitly compares cultural renewal, education, constitutional limits and continuity across ten movements.",
    "paths": [
      "Reading a civilization"
    ],
    "question": "How can a civilization modernize without losing its identity?",
    "related": [
      "/atlas/global-history/modern-turkish-history-global-context.html",
      "/atlas/global-history/islamic-history-civilization.html",
      "/civilization/world-cultures/jewish-intellectual-artistic-achievement.html",
      "/civilization/world-cultures/japan/japan-japanese-mind.html"
    ]
  },
  "/faith/islamic-intellectual-history/critiques-of-tradition.html": {
    "concepts": {
      "Interpretation": "Separating a text from the history of reading it",
      "Power": "How orthodoxies and colonial scholarship shape memory",
      "Renewal": "Following the direction of a tradition",
      "Tradition": "How an inheritance is formed, narrowed and renewed"
    },
    "note": "The guide compares four Muslim rereadings of the sources with historical and anthropological accounts of how tradition forms, and links to the methods of tafsir and usul that they debate.",
    "paths": [
      "A closer reading of the Qur’an"
    ],
    "question": "Who decides which parts of a tradition are worth handing on?",
    "related": [
      "/faith/islamic-studies/tafseer.html",
      "/faith/islamic-studies/usul-fiqh.html",
      "/faith/comparative-religion/truth-and-power.html",
      "/atlas/global-history/global-awakening-enlightenment-movements.html"
    ]
  },
  "/faith/islamic-studies/anadolu-irfan-atlasi-allah-insan-iliskisi.html": {
    "concepts": {},
    "note": "Anadolu İrfan Atlası’nın kaynaklı kavram ve tarih inceleme modülü.",
    "paths": [],
    "question": "Tasavvuf geleneğinde insanın Allah’ı tanıması ve O’na yakınlaşması nasıl açıklanır?",
    "related": [
      "/faith/islamic-studies/anadolu-irfan-atlasi.html"
    ]
  },
  "/faith/islamic-studies/anadolu-irfan-atlasi-ask-ve-muhabbet.html": {
    "concepts": {},
    "note": "Anadolu İrfan Atlası’nın kaynaklı kavram ve tarih inceleme modülü.",
    "paths": [],
    "question": "İlâhî aşk ve muhabbet tasavvufî terbiyede hangi rolleri üstlenir?",
    "related": [
      "/faith/islamic-studies/anadolu-irfan-atlasi.html"
    ]
  },
  "/faith/islamic-studies/anadolu-irfan-atlasi-bilgi-marifet-hakikat.html": {
    "concepts": {},
    "note": "Anadolu İrfan Atlası’nın kaynaklı kavram ve tarih inceleme modülü.",
    "paths": [],
    "question": "Tasavvuf geleneğinde bilgi, mârifet ve hakikat arasındaki ilişki nasıl anlaşılır?",
    "related": [
      "/faith/islamic-studies/anadolu-irfan-atlasi.html"
    ]
  },
  "/faith/islamic-studies/anadolu-irfan-atlasi-butuncul-gelisim.html": {
    "concepts": {
      "Connection": "Tematik gelişim boyutları arasındaki ilişkiler",
      "Purpose": "Güzergâhların kulluk, ihsan ve ahlâk bağlamı"
    },
    "note": "Tematik güzergâhlar tarihî modellerden ayrı bir editöryal sentezdir.",
    "paths": [
      "Training the heart"
    ],
    "question": "Mânevî gelişimin farklı boyutları birbirini nasıl destekler?",
    "related": [
      "/faith/islamic-studies/science-of-the-heart.html",
      "/spirit/spiritual-growth/stages-of-spiritual-journey.html"
    ]
  },
  "/faith/islamic-studies/anadolu-irfan-atlasi-ekoller-karsilastirma.html": {
    "concepts": {},
    "note": "Anadolu İrfan Atlası’nın kaynaklı kavram ve tarih inceleme modülü.",
    "paths": [],
    "question": "Tasavvuf ekolleri ortak ve farklı yaklaşımları bakımından nasıl karşılaştırılabilir?",
    "related": [
      "/faith/islamic-studies/anadolu-irfan-atlasi.html"
    ]
  },
  "/faith/islamic-studies/anadolu-irfan-atlasi-engeller.html": {
    "concepts": {
      "Discernment": "Ahlâk kavramları ile güncel ilişki risklerini ayırt etmek",
      "Limits": "Klinik teşhis ve kişisel puanlamadan kaçınmak"
    },
    "note": "Risk profilleri tarihî kavramları editöryal örneklerden ayırır.",
    "paths": [
      "From intention to character"
    ],
    "question": "Mânevî terbiyede klasik ahlâk kavramları ile çağdaş riskleri nasıl ayırt edebiliriz?",
    "related": [
      "/faith/islamic-studies/science-of-the-heart.html",
      "/spirit/moral-psychology/veils-that-block-divine-guidance.html"
    ]
  },
  "/faith/islamic-studies/anadolu-irfan-atlasi-insan-tasavvuru.html": {
    "concepts": {
      "Evidence": "Klasik metin ve ikincil kaynak ayrımı",
      "Interpretation": "Klasik metinlerde kavramların farklı anlamları"
    },
    "note": "İnsan tasavvuru farklı düşünürlerin metinleri ve kanıt statüleriyle incelenir.",
    "paths": [
      "From knowledge to wisdom"
    ],
    "question": "Tasavvuf düşünürleri insanın iç dünyasını hangi kavramlarla anlamlandırdı?",
    "related": [
      "/faith/islamic-studies/science-of-the-heart.html",
      "/spirit/sufism/insan-kamil.html"
    ]
  },
  "/faith/islamic-studies/anadolu-irfan-atlasi-kulluk-ahlak-insan-i-kamil.html": {
    "concepts": {},
    "note": "Anadolu İrfan Atlası’nın kaynaklı kavram ve tarih inceleme modülü.",
    "paths": [],
    "question": "Tasavvufî kulluk ve ahlâk anlayışı insan-ı kâmil idealine nasıl bağlanır?",
    "related": [
      "/faith/islamic-studies/anadolu-irfan-atlasi.html"
    ]
  },
  "/faith/islamic-studies/anadolu-irfan-atlasi-manevi-gelisim.html": {
    "concepts": {
      "Limits": "Modelleri evrensel bir gelişim puanına indirgememek",
      "Patterns": "Tarihî makam ve mertebe tasniflerinin karşılaştırılması"
    },
    "note": "Tarihî model tasnifleri birbirinin eşdeğeri olarak sunulmaz.",
    "paths": [
      "Training the heart"
    ],
    "question": "Tasavvuf tarihinde mânevî gelişimin mertebeleri nasıl farklı biçimlerde tasnif edildi?",
    "related": [
      "/faith/islamic-studies/science-of-the-heart.html",
      "/spirit/sufism/sufi-path-to-spirituality.html"
    ]
  },
  "/faith/islamic-studies/anadolu-irfan-atlasi-metot-rehberi.html": {
    "concepts": {
      "Discipline": "Tarihî terbiye metotlarının bağlama özgü işlevleri"
    },
    "note": "Metot profilleri tarihî uygulama ile editöryal yorumu ayırır.",
    "paths": [
      "Training the heart"
    ],
    "question": "Tasavvuf gelenekleri mânevî terbiye için hangi metotları geliştirdi?",
    "related": [
      "/faith/islamic-studies/science-of-the-heart.html"
    ]
  },
  "/faith/islamic-studies/anadolu-irfan-atlasi-meziyetler.html": {
    "concepts": {
      "Character": "Meziyet ve hâl kavramları arasındaki ayrımlar"
    },
    "note": "Altı boyutlu tasnif, klasik kavramları karşılaştırmayı destekler.",
    "paths": [
      "From intention to character"
    ],
    "question": "Tasavvufî terbiye hangi meziyetleri geliştirmeyi amaçlar?",
    "related": [
      "/faith/islamic-studies/science-of-the-heart.html",
      "/spirit/sufism/insan-kamil.html"
    ]
  },
  "/faith/islamic-studies/anadolu-irfan-atlasi-mursid-murid-rehberlik.html": {
    "concepts": {},
    "note": "Anadolu İrfan Atlası’nın kaynaklı kavram ve tarih inceleme modülü.",
    "paths": [],
    "question": "Tasavvuf geleneğinde mürşid ve mürid arasındaki rehberlik ilişkisinin ilkeleri nelerdir?",
    "related": [
      "/faith/islamic-studies/anadolu-irfan-atlasi.html"
    ]
  },
  "/faith/islamic-studies/anadolu-irfan-atlasi-tarikat-metot-matrisi.html": {
    "concepts": {
      "Evidence": "Tarikat ve metot ilişkilerinin kanıt kapsamı"
    },
    "note": "Matris tarihî ilişki kanıtlarını gösterir, üstünlük veya sıklık ölçmez.",
    "paths": [
      "Faith on the move"
    ],
    "question": "Tarikatlar ve terbiye metotları arasındaki ilişkiler hangi kaynaklarla belgelenebilir?",
    "related": [
      "/faith/islamic-studies/science-of-the-heart.html"
    ]
  },
  "/faith/islamic-studies/anadolu-irfan-atlasi-tekke-tarikat-toplum.html": {
    "concepts": {},
    "note": "Anadolu İrfan Atlası’nın kaynaklı kavram ve tarih inceleme modülü.",
    "paths": [],
    "question": "Tekkeler ve tarikatlar tarih boyunca toplumun hangi ihtiyaçlarına cevap vermiştir?",
    "related": [
      "/faith/islamic-studies/anadolu-irfan-atlasi.html"
    ]
  },
  "/faith/islamic-studies/anadolu-irfan-atlasi-terbiye-sistemleri.html": {
    "concepts": {
      "Perspective": "Farklı profillere karşılaştırmalı bakış",
      "Tradition": "Tarikatların tarihî irşad ve terbiye bağlamları"
    },
    "note": "24 tarihî profil, kaynak kapsamı belirtilerek karşılaştırılır.",
    "paths": [
      "Faith on the move"
    ],
    "question": "Tarihî tarikatların mânevî terbiye sistemleri ne bakımdan benzerlik ve farklılık gösterir?",
    "related": [
      "/faith/islamic-studies/science-of-the-heart.html"
    ]
  },
  "/faith/islamic-studies/anadolu-irfan-atlasi-varlik-alem-yaratilis.html": {
    "concepts": {},
    "note": "Anadolu İrfan Atlası’nın kaynaklı kavram ve tarih inceleme modülü.",
    "paths": [],
    "question": "Tasavvuf düşüncesi varlık, âlem ve yaratılışı hangi kavramlar üzerinden açıklar?",
    "related": [
      "/faith/islamic-studies/anadolu-irfan-atlasi.html"
    ]
  },
  "/faith/islamic-studies/anadolu-irfan-atlasi.html": {
    "concepts": {
      "Evidence": "Tarihî iddialarda kaynak ve teyit düzeyleri",
      "Tradition": "Tekke ve silsileler üzerinden tasavvuf mirasının aktarımı"
    },
    "note": "Tekke, tarikat ve şahsiyet kayıtları tarihî kaynaklarla birlikte haritalanır.",
    "paths": [
      "Reading a civilization",
      "Faith on the move"
    ],
    "question": "Anadolu’da tasavvuf kurumları, şahsiyetler ve irşad gelenekleri nasıl bir tarihî ağ oluşturdu?",
    "related": [
      "/faith/islamic-studies/science-of-the-heart.html",
      "/atlas/global-history/islamic-history-civilization.html"
    ]
  },
  "/faith/quran-and-hadith/hadis-ilimleri-atlasi.html": {
    "concepts": {
      "Evidence": "Hadisin kaynağı, isnadı ve doğrulama durumu",
      "Interpretation": "Şerh ve fıkhın metinle ilişkisi",
      "Tradition": "Klasik hadis ilimlerinin birlikte okunması"
    },
    "note": "Riyâzü’s-sâlihîn’in ilk altı bâbını ve ortak râvi kayıtlarını aynı araştırma arayüzünde birleştirir.",
    "paths": [
      "From knowledge to wisdom",
      "Training the heart"
    ],
    "question": "Riyâzü’s-sâlihîn hadislerini kırk ilim açısından nasıl okuyabiliriz?",
    "related": [
      "/faith/quran-and-hadith/kuran-ilimleri-atlasi.html",
      "/faith/islamic-studies/usul-hadith.html",
      "/faith/quran-and-hadith/hadis-ilimleri-atlasi/ravi.html"
    ]
  },
  "/faith/quran-and-hadith/hadis-ilimleri-atlasi/bab-001.html": {
    "concepts": {
      "Character": "İhlâsın davranışa yansıması",
      "Purpose": "Amellerin niyetle anlam kazanması"
    },
    "note": "İlk bâb, niyet ve ihlâsın hadislerden hareketle anlaşılmasını sağlar.",
    "paths": [
      "From intention to character"
    ],
    "question": "Hadisler niyet ile ihlâs arasındaki ilişkiyi nasıl açıklar?",
    "related": [
      "/faith/quran-and-hadith/hadis-ilimleri-atlasi.html",
      "/faith/quran-and-hadith/hadis-ilimleri-atlasi/ravi.html",
      "/faith/quran-and-hadith/hadis-ilimleri-atlasi/bab-002.html"
    ]
  },
  "/faith/quran-and-hadith/hadis-ilimleri-atlasi/bab-002.html": {
    "concepts": {
      "Recovery": "Hatanın ardından dönüş ve ıslah",
      "Renewal": "Tevbe ile ahlâkî yenilenme"
    },
    "note": "İkinci bâb tevbenin farklı örneklerini hadis ilimleriyle ilişkilendirir.",
    "paths": [
      "Training the heart"
    ],
    "question": "Tevbe hadisleri insanın değişimi ve hatadan dönüşü hakkında ne öğretir?",
    "related": [
      "/faith/quran-and-hadith/hadis-ilimleri-atlasi.html",
      "/faith/quran-and-hadith/hadis-ilimleri-atlasi/ravi.html",
      "/faith/quran-and-hadith/hadis-ilimleri-atlasi/bab-001.html",
      "/faith/quran-and-hadith/hadis-ilimleri-atlasi/bab-003.html"
    ]
  },
  "/faith/quran-and-hadith/hadis-ilimleri-atlasi/bab-003.html": {
    "concepts": {
      "Discipline": "Sabır ve iradî terbiye",
      "Resilience": "Zorluk karşısında sebat"
    },
    "note": "Üçüncü bâb sabır temalı hadisleri kaynak ve şerh panelleri üzerinden açar.",
    "paths": [
      "Training the heart"
    ],
    "question": "Sabır hadislerinde imtihan ve metanet nasıl ele alınır?",
    "related": [
      "/faith/quran-and-hadith/hadis-ilimleri-atlasi.html",
      "/faith/quran-and-hadith/hadis-ilimleri-atlasi/ravi.html",
      "/faith/quran-and-hadith/hadis-ilimleri-atlasi/bab-002.html",
      "/faith/quran-and-hadith/hadis-ilimleri-atlasi/bab-004.html"
    ]
  },
  "/faith/quran-and-hadith/hadis-ilimleri-atlasi/bab-004.html": {
    "concepts": {
      "Character": "Sıdkın ahlâkî ölçüsü",
      "Trust": "Doğru söz ve güven"
    },
    "note": "Dördüncü bâb sıdk temasını farklı rivayetlerle inceler.",
    "paths": [
      "From intention to character"
    ],
    "question": "Sıdk hadisleri doğruluk ile güven arasındaki bağı nasıl kurar?",
    "related": [
      "/faith/quran-and-hadith/hadis-ilimleri-atlasi.html",
      "/faith/quran-and-hadith/hadis-ilimleri-atlasi/ravi.html",
      "/faith/quran-and-hadith/hadis-ilimleri-atlasi/bab-003.html",
      "/faith/quran-and-hadith/hadis-ilimleri-atlasi/bab-005.html"
    ]
  },
  "/faith/quran-and-hadith/hadis-ilimleri-atlasi/bab-005.html": {
    "concepts": {
      "Attention": "İç dünyaya dikkat",
      "Presence": "Murâkabe ve ihsan bilinci"
    },
    "note": "Beşinci bâb murâkabe ve ihsan kavramlarına hadis temelli yaklaşır.",
    "paths": [
      "Training the heart"
    ],
    "question": "Murâkabe hadisleri Allah’ın huzurunda yaşama bilincini nasıl geliştirir?",
    "related": [
      "/faith/quran-and-hadith/hadis-ilimleri-atlasi.html",
      "/faith/quran-and-hadith/hadis-ilimleri-atlasi/ravi.html",
      "/faith/quran-and-hadith/hadis-ilimleri-atlasi/bab-004.html",
      "/faith/quran-and-hadith/hadis-ilimleri-atlasi/bab-006.html"
    ]
  },
  "/faith/quran-and-hadith/hadis-ilimleri-atlasi/bab-006.html": {
    "concepts": {
      "Discernment": "Takvânın seçimlere rehberliği",
      "Responsibility": "Yaşamdaki ahlâkî sorumluluk"
    },
    "note": "Altıncı bâb takvâya dair hadisleri kaynaklı okumaya açar.",
    "paths": [
      "From intention to character"
    ],
    "question": "Takvâ hadisleri günlük kararlarımıza nasıl yön verir?",
    "related": [
      "/faith/quran-and-hadith/hadis-ilimleri-atlasi.html",
      "/faith/quran-and-hadith/hadis-ilimleri-atlasi/ravi.html",
      "/faith/quran-and-hadith/hadis-ilimleri-atlasi/bab-005.html"
    ]
  },
  "/faith/quran-and-hadith/hadis-ilimleri-atlasi/ravi.html": {
    "concepts": {
      "Evidence": "Tabaka, cerh-ta‘dîl ve kaynak kaydı",
      "Trust": "Râvi değerlendirmesinde güvenilirlik"
    },
    "note": "Ortak râvi kayıtları, rivayet zincirlerinin izlenmesini kolaylaştırır.",
    "paths": [
      "From knowledge to wisdom"
    ],
    "question": "Hadis râvilerinin güvenilirliğini değerlendirirken hangi bilgiler kullanılır?",
    "related": [
      "/faith/quran-and-hadith/hadis-ilimleri-atlasi.html",
      "/faith/islamic-studies/usul-hadith.html",
      "/faith/quran-and-hadith/hadis-ilimleri-atlasi/bab-001.html"
    ]
  },
  "/hizmet/hizmet-vision-and-resources/gulen-kulliyatinda-batili-dusunurler.html": {
    "concepts": {
      "Evidence": "Every mention tied to a book, chapter and paragraph",
      "Interpretation": "How one author reads a whole foreign canon",
      "Judgment": "Appreciation and criticism of the same thinker side by side"
    },
    "note": "A passage-level index of the Western thinkers named in Gülen’s works, with identity and attribution checks.",
    "paths": [
      "Beyond our own group",
      "From knowledge to wisdom"
    ],
    "question": "Gülen, Batılı bir düşünürü ne zaman şahit, ne zaman muarız olarak anıyor?",
    "related": [
      "/hizmet/vision/gulen-gelecek-medeniyet-tasavvuru.html",
      "/hizmet/hizmet-vision-and-resources/kalbin-zumrut-tepeleri-arama.html",
      "/atlas/big-questions/philosophy-big-questions.html",
      "/atlas/big-questions/metaphysics-structured-guide.html"
    ]
  },
  "/tech/devops/incident-hypothesis-tree.html": {
    "concepts": {
      "Evidence": "Test hypotheses against logs, metrics and traces",
      "Feedback": "Use signals to confirm or rule out potential causes",
      "Systems": "Trace an incident across interconnected failure domains",
      "Uncertainty": "Prioritize testable explanations when the cause is unknown"
    },
    "note": "Pilot editorial review: the framework organizes incident investigations across failure domains, uses observability data as evidence, and supports decisions under uncertainty. When systems fail is the strongest reading path.",
    "paths": [
      "When systems fail"
    ],
    "question": "How can we systematically isolate the cause of a production incident?",
    "related": [
      "/tech/devops/responsibilities.html",
      "/tech/observability/datadog.html",
      "/tech/devops/devops-reference.html",
      "/atlas/mental-models/universal-problem-taxonomy.html"
    ]
  }
};
/* KNOWLEDGE:approved:END */
/* KNOWLEDGE:questions:START */
  const articleQuestions = {
  "/arts/aesthetics/home-design-philosophies.html": [
    "What does the layout of a home say about a good life?"
  ],
  "/arts/craft/the-five-arts.html": [
    "What did it mean to be accomplished in the four arts?"
  ],
  "/arts/food/mechanics-of-cooking.html": [
    "What changes when a cook understands heat?"
  ],
  "/arts/islamic-arts/calligraphy-generator.html": [
    "How does the shape of a name change across Arabic scripts?"
  ],
  "/atlas/big-questions/map-of-the-disciplines.html": [
    "Which discipline is best equipped to answer my question?"
  ],
  "/atlas/big-questions/metaphysics-structured-guide.html": [
    "What does it mean to say that something exists?"
  ],
  "/atlas/big-questions/philosophy-big-questions.html": [
    "What makes a question philosophical?"
  ],
  "/atlas/global-history/after-the-throne-falls.html": [
    "When an authority deserves to fall, what should be left standing?"
  ],
  "/atlas/global-history/european-history-civilization.html": [
    "Which turning points shaped modern Europe?"
  ],
  "/atlas/global-history/global-awakening-enlightenment-movements.html": [
    "How can a civilization modernize without losing its identity?"
  ],
  "/atlas/global-history/historical-pattern-atlas.html": [
    "Which parts of history really do repeat?"
  ],
  "/atlas/global-history/islamic-history-civilization.html": [
    "How did Islamic civilization change as its centers moved?"
  ],
  "/atlas/global-history/modern-turkish-history-global-context.html": [
    "How does Turkish history look alongside global events?"
  ],
  "/atlas/mental-models/architecture-of-experience.html": [
    "What makes an ordinary experience memorable?"
  ],
  "/atlas/mental-models/from-problem-to-value.html": [
    "How does a real problem become something worth building?"
  ],
  "/atlas/mental-models/global-communication-styles.html": [
    "What gets lost even when every word is translated correctly?"
  ],
  "/atlas/mental-models/language-under-surveillance.html": [
    "How does surveillance change the way people speak?"
  ],
  "/atlas/mental-models/reality-wisdom-loop.html": [
    "How can a failed prediction improve my judgment?"
  ],
  "/atlas/mental-models/universal-problem-taxonomy.html": [
    "How can I tell what kind of problem I am facing?"
  ],
  "/atlas/mental-models/why-humans-make-bad-decisions.html": [
    "Why do smart people repeat the same bad decision?"
  ],
  "/atlas/reference-guides/atlas-of-potential-breakthroughs.html": [
    "Which discoveries could open an entirely new field?"
  ],
  "/atlas/reference-guides/polity-atlas.html": [
    "How differently can societies organize religious authority?"
  ],
  "/atlas/reference-guides/reading-spring.html": [
    "Which signs of spring appear before the first flowers?"
  ],
  "/atlas/reference-guides/reference-works-field-guide.html": [
    "When should I reach for a reference work instead of a textbook?"
  ],
  "/atlas/science-and-mathematics/consciousness-first-physics.html": [
    "What would change if consciousness were fundamental?"
  ],
  "/atlas/science-and-mathematics/math-as-a-language.html": [
    "What can an equation say that a sentence cannot?"
  ],
  "/atlas/science-and-mathematics/physics-map-scales-questions.html": [
    "What changes when we look at nature on a different scale?"
  ],
  "/atlas/science-and-mathematics/thermodynamics.html": [
    "Why does the direction of heat flow matter?"
  ],
  "/atlas/universal-principles/the-enduring-nature-of-tribalism.html": [
    "Why do we excuse behavior in our own group that we condemn in others?"
  ],
  "/atlas/universal-principles/universal-principles.html": [
    "Can one principle explain patterns in very different fields?"
  ],
  "/civilization/civilizations/atlas-of-melody-muslim-world.html": [
    "What makes a melody sound familiar across borders?"
  ],
  "/civilization/civilizations/typologies-of-societies.html": [
    "What patterns distinguish one kind of society from another?"
  ],
  "/civilization/geopolitics/cultural-and-religious-conflict-zones.html": [
    "Why do some cultural boundaries become sites of conflict?"
  ],
  "/civilization/geopolitics/frontier-nations.html": [
    "What happens where two spheres of influence meet?"
  ],
  "/civilization/geopolitics/how-global-power-shifts.html": [
    "How can you tell when power is shifting between nations?"
  ],
  "/civilization/geopolitics/international-governance.html": [
    "Who can act when a problem crosses national borders?"
  ],
  "/civilization/social-movements/lifecycle-of-movements.html": [
    "What happens to a movement after its founding generation?"
  ],
  "/civilization/social-movements/refugee-integration-guide.html": [
    "When does a new country begin to feel like home?"
  ],
  "/civilization/world-cultures/influential-cultures.html": [
    "How far can a country’s influence reach beyond its borders?"
  ],
  "/civilization/world-cultures/japan/japan-cultural-guide.html": [
    "Which everyday customs reveal Japan’s social expectations?"
  ],
  "/civilization/world-cultures/japan/japan-japanese-mind.html": [
    "Which Japanese concepts are hardest to capture in English?"
  ],
  "/civilization/world-cultures/japan/japan-philosophy-of-making.html": [
    "Why does an empty space matter in Japanese design?"
  ],
  "/civilization/world-cultures/japan/japan-spiritual-japan.html": [
    "How do religious traditions coexist in everyday Japanese life?"
  ],
  "/faith/comparative-religion/ascension-narratives-abrahamic.html": [
    "Why do so many traditions tell stories of ascent?"
  ],
  "/faith/comparative-religion/bridging-the-sects.html": [
    "Where can a conversation across sectarian lines begin?"
  ],
  "/faith/comparative-religion/chaplaincy.html": [
    "What can a chaplain offer when there is no easy answer?"
  ],
  "/faith/comparative-religion/holiness-across-traditions.html": [
    "What makes a place sacred?"
  ],
  "/faith/comparative-religion/shared-themes-of-religions.html": [
    "What questions do very different faiths have in common?"
  ],
  "/faith/comparative-religion/truth-and-power.html": [
    "What happens when a theological ideal becomes a rule of government?"
  ],
  "/faith/islamic-intellectual-history/critiques-of-tradition.html": [
    "Who decides which parts of a tradition are worth handing on?"
  ],
  "/faith/islamic-intellectual-history/mujtahid's-path.html": [
    "What must a scholar learn before exercising independent judgment?"
  ],
  "/faith/islamic-intellectual-history/the-hidden-wires-of-ibn-khaldun.html": [
    "What holds a civilization together as it grows?"
  ],
  "/faith/islamic-studies/anadolu-irfan-atlasi-allah-insan-iliskisi.html": [
    "Tasavvuf geleneğinde insanın Allah’ı tanıması ve O’na yakınlaşması nasıl açıklanır?"
  ],
  "/faith/islamic-studies/anadolu-irfan-atlasi-ask-ve-muhabbet.html": [
    "İlâhî aşk ve muhabbet tasavvufî terbiyede hangi rolleri üstlenir?"
  ],
  "/faith/islamic-studies/anadolu-irfan-atlasi-bilgi-marifet-hakikat.html": [
    "Tasavvuf geleneğinde bilgi, mârifet ve hakikat arasındaki ilişki nasıl anlaşılır?"
  ],
  "/faith/islamic-studies/anadolu-irfan-atlasi-butuncul-gelisim.html": [
    "Mânevî gelişimin farklı boyutları birbirini nasıl destekler?"
  ],
  "/faith/islamic-studies/anadolu-irfan-atlasi-ekoller-karsilastirma.html": [
    "Tasavvuf ekolleri ortak ve farklı yaklaşımları bakımından nasıl karşılaştırılabilir?"
  ],
  "/faith/islamic-studies/anadolu-irfan-atlasi-engeller.html": [
    "Mânevî terbiyede klasik ahlâk kavramları ile çağdaş riskleri nasıl ayırt edebiliriz?"
  ],
  "/faith/islamic-studies/anadolu-irfan-atlasi-insan-tasavvuru.html": [
    "Tasavvuf düşünürleri insanın iç dünyasını hangi kavramlarla anlamlandırdı?"
  ],
  "/faith/islamic-studies/anadolu-irfan-atlasi-kulluk-ahlak-insan-i-kamil.html": [
    "Tasavvufî kulluk ve ahlâk anlayışı insan-ı kâmil idealine nasıl bağlanır?"
  ],
  "/faith/islamic-studies/anadolu-irfan-atlasi-manevi-gelisim.html": [
    "Tasavvuf tarihinde mânevî gelişimin mertebeleri nasıl farklı biçimlerde tasnif edildi?"
  ],
  "/faith/islamic-studies/anadolu-irfan-atlasi-metot-rehberi.html": [
    "Tasavvuf gelenekleri mânevî terbiye için hangi metotları geliştirdi?"
  ],
  "/faith/islamic-studies/anadolu-irfan-atlasi-meziyetler.html": [
    "Tasavvufî terbiye hangi meziyetleri geliştirmeyi amaçlar?"
  ],
  "/faith/islamic-studies/anadolu-irfan-atlasi-mursid-murid-rehberlik.html": [
    "Tasavvuf geleneğinde mürşid ve mürid arasındaki rehberlik ilişkisinin ilkeleri nelerdir?"
  ],
  "/faith/islamic-studies/anadolu-irfan-atlasi-tarikat-metot-matrisi.html": [
    "Tarikatlar ve terbiye metotları arasındaki ilişkiler hangi kaynaklarla belgelenebilir?"
  ],
  "/faith/islamic-studies/anadolu-irfan-atlasi-tekke-tarikat-toplum.html": [
    "Tekkeler ve tarikatlar tarih boyunca toplumun hangi ihtiyaçlarına cevap vermiştir?"
  ],
  "/faith/islamic-studies/anadolu-irfan-atlasi-terbiye-sistemleri.html": [
    "Tarihî tarikatların mânevî terbiye sistemleri ne bakımdan benzerlik ve farklılık gösterir?"
  ],
  "/faith/islamic-studies/anadolu-irfan-atlasi-varlik-alem-yaratilis.html": [
    "Tasavvuf düşüncesi varlık, âlem ve yaratılışı hangi kavramlar üzerinden açıklar?"
  ],
  "/faith/islamic-studies/anadolu-irfan-atlasi.html": [
    "Anadolu’da tasavvuf kurumları, şahsiyetler ve irşad gelenekleri nasıl bir tarihî ağ oluşturdu?"
  ],
  "/faith/islamic-studies/islam-in-china.html": [
    "How did Muslims in China express their faith in a new cultural language?"
  ],
  "/faith/islamic-studies/science-of-the-heart.html": [
    "How do you study a change that happens inside the heart?"
  ],
  "/faith/islamic-studies/tafseer.html": [
    "What should I listen for when interpreting a Qur’anic passage?"
  ],
  "/faith/islamic-studies/the-grammar-of-belief-kalam.html": [
    "What kinds of claims can reason make about belief?"
  ],
  "/faith/islamic-studies/usul-fiqh.html": [
    "How do jurists move from a source text to a legal judgment?"
  ],
  "/faith/islamic-studies/usul-hadith.html": [
    "How do scholars evaluate a report about the Prophet?"
  ],
  "/faith/quran-and-hadith/hadis-ilimleri-atlasi.html": [
    "Riyâzü’s-sâlihîn hadislerini kırk ilim açısından nasıl okuyabiliriz?"
  ],
  "/faith/quran-and-hadith/hadis-ilimleri-atlasi/bab-001.html": [
    "Hadisler niyet ile ihlâs arasındaki ilişkiyi nasıl açıklar?"
  ],
  "/faith/quran-and-hadith/hadis-ilimleri-atlasi/bab-002.html": [
    "Tevbe hadisleri insanın değişimi ve hatadan dönüşü hakkında ne öğretir?"
  ],
  "/faith/quran-and-hadith/hadis-ilimleri-atlasi/bab-003.html": [
    "Sabır hadislerinde imtihan ve metanet nasıl ele alınır?"
  ],
  "/faith/quran-and-hadith/hadis-ilimleri-atlasi/bab-004.html": [
    "Sıdk hadisleri doğruluk ile güven arasındaki bağı nasıl kurar?"
  ],
  "/faith/quran-and-hadith/hadis-ilimleri-atlasi/bab-005.html": [
    "Murâkabe hadisleri Allah’ın huzurunda yaşama bilincini nasıl geliştirir?"
  ],
  "/faith/quran-and-hadith/hadis-ilimleri-atlasi/bab-006.html": [
    "Takvâ hadisleri günlük kararlarımıza nasıl yön verir?"
  ],
  "/faith/quran-and-hadith/hadis-ilimleri-atlasi/ravi.html": [
    "Hadis râvilerinin güvenilirliğini değerlendirirken hangi bilgiler kullanılır?"
  ],
  "/faith/quran-and-hadith/kuran-ilimleri-atlasi.html": [
    "What kinds of questions do the Qur’anic sciences ask?"
  ],
  "/faith/quran-and-hadith/which-surah-for-which-condition.html": [
    "Which sūrah might speak to what I am going through today?"
  ],
  "/hizmet/community/social-issues-and-hizmet.html": [
    "Where might a service community contribute to problems in Western societies?"
  ],
  "/hizmet/hizmet-vision-and-resources/community-assessment-wheel.html": [
    "How can a community discover needs its leaders have overlooked?"
  ],
  "/hizmet/hizmet-vision-and-resources/gulen-kulliyatinda-batili-dusunurler.html": [
    "Gülen, Batılı bir düşünürü ne zaman şahit, ne zaman muarız olarak anıyor?"
  ],
  "/hizmet/hizmet-vision-and-resources/personal-development-wheel.html": [
    "Which part of my personal development have I neglected?"
  ],
  "/learning/languages/arabic-balaghah.html": [
    "How can a change in Arabic word order change the emphasis?"
  ],
  "/learning/languages/japanese-guide.html": [
    "Where should a beginner start with Japanese writing?"
  ],
  "/learning/languages/survival-japanese.html": [
    "What Japanese phrases will I actually need on arrival?"
  ],
  "/learning/languages/world-languages.html": [
    "What can languages share without sharing a common ancestor?"
  ],
  "/life/family/family-of-origin-guide.html": [
    "Which rules from childhood still govern my home?"
  ],
  "/life/family/family-therapy.html": [
    "How can a recurring family argument become a pattern of its own?"
  ],
  "/life/family/family-workshops-trainer-guide.html": [
    "How can a family workshop make room for quieter voices?"
  ],
  "/life/self-knowledge/internal-energy-management.html": [
    "Which parts of my day quietly drain my energy?"
  ],
  "/life/wellbeing/devops-psychological-resilience.html": [
    "How can an on-call engineer recover after a difficult incident?"
  ],
  "/life/wellbeing/how-body-repairs-itself.html": [
    "What happens between an injury and a healed tissue?"
  ],
  "/life/wellbeing/to-tame-or-to-tend.html": [
    "Which impulses need discipline and which need care?"
  ],
  "/spirit/ahlak-and-virtue/hane-i-saadette-ihlas.html": [
    "What does sincerity look like in the privacy of a home?"
  ],
  "/spirit/ahlak-and-virtue/moral-distortion-framework.html": [
    "How can a good intention become a moral blind spot?"
  ],
  "/spirit/ahlak-and-virtue/noble-character.html": [
    "How can I learn to notice goodness in others?"
  ],
  "/spirit/ahlak-and-virtue/signs-of-spiritual-health.html": [
    "How do different traditions recognize spiritual maturity?"
  ],
  "/spirit/moral-psychology/inner-observability-dashboard.html": [
    "What would I notice if I tracked my inner life for a week?"
  ],
  "/spirit/moral-psychology/muhasebe.html": [
    "What question should I ask myself before sleep?"
  ],
  "/spirit/moral-psychology/spiritual-digestion-divine-presence.html": [
    "Why do some insights stay with us while others disappear?"
  ],
  "/spirit/moral-psychology/theology-of-vulnerability.html": [
    "What can vulnerability teach us about dependence on God?"
  ],
  "/spirit/moral-psychology/veils-that-block-divine-guidance.html": [
    "What makes guidance hard to recognize?"
  ],
  "/spirit/moral-psychology/why-do-you-matter.html": [
    "Where does my worth come from when I am no longer useful?"
  ],
  "/spirit/moral-psychology/worship-ego-nearness.html": [
    "When does worship become a performance?"
  ],
  "/spirit/ramadan-and-practice/fasting-the-mind.html": [
    "What would it mean to fast from distraction?"
  ],
  "/spirit/ramadan-and-practice/ramadan-as-universal-calibrator.html": [
    "What does a month of fasting help us recalibrate?"
  ],
  "/spirit/spiritual-growth/afaq-enfus-wisdom-formation.html": [
    "How does knowledge become wisdom?"
  ],
  "/spirit/spiritual-growth/heavenly-home.html": [
    "Which daily habits make a home a place of spiritual rest?"
  ],
  "/spirit/spiritual-growth/meaning-patterns.html": [
    "Why do different people find meaning in different things?"
  ],
  "/spirit/spiritual-growth/meaning-we-choose.html": [
    "How much choice do we have in the meaning we give an event?"
  ],
  "/spirit/spiritual-growth/preparing-the-vessel.html": [
    "What prepares a person to receive wisdom?"
  ],
  "/spirit/spiritual-growth/prophetic-cognitive-balance.html": [
    "How did the Prophet balance different ways of thinking?"
  ],
  "/spirit/spiritual-growth/stages-of-spiritual-journey.html": [
    "How can I recognize a transition in my spiritual life?"
  ],
  "/spirit/sufism/insan-kamil.html": [
    "What does it mean to become fully human?"
  ],
  "/spirit/sufism/sufi-path-to-spirituality.html": [
    "How does one stage of the Sufi path prepare us for another?"
  ],
  "/tech/ai-and-mlops/ai-field-guide.html": [
    "What should I ask before choosing an AI model?"
  ],
  "/tech/ai-and-mlops/llm-rag-agent-and-agentic-ai.html": [
    "When does an AI assistant need tools of its own?"
  ],
  "/tech/devops/ansible.html": [
    "How can I describe a desired system state in Ansible?"
  ],
  "/tech/devops/datacenter.html": [
    "What must fit together before a datacenter rack can go live?"
  ],
  "/tech/devops/incident-hypothesis-tree.html": [
    "How can we systematically isolate the cause of a production incident?"
  ],
  "/tech/devops/ocient.html": [
    "What makes a database suitable for analysis at enormous scale?"
  ],
  "/tech/devops/responsibilities.html": [
    "Who owns a production problem when several teams are involved?"
  ],
  "/tech/observability/datadog.html": [
    "Which signal should I examine first when a service slows down?"
  ]
};
/* KNOWLEDGE:questions:END */
  const themeMembership = new Map();
  function addMembership(path,group){
    if(!themeMembership.has(path))themeMembership.set(path,[]);
    if(!themeMembership.get(path).some(g=>g.name===group.name&&g.concept===group.concept))themeMembership.get(path).push(group);
  }
  for(const [name,question,...links] of topicCatalog)
    for(const [path,lens] of links)addMembership(path,{name,lens,concept:true});
  for(const [name,...links] of readingThemes)
    for(const path of links)addMembership(path,{name,concept:false});
  // Grow existing routes and concepts without replacing their curated core readings.
  for(const [article,item] of Object.entries(approvedIntegrations)){
    for(const route of paths)if(item.paths.includes(route.name)&&!route.links.includes(article))route.links.push(article);
    for(const topic of topicCatalog)if(item.concepts[topic[0]]&&!topic.slice(2).some(([p])=>p===article))topic.push([article,item.concepts[topic[0]]]);
  }
  const editorialPeers = new Map();
  function addPeer(a,b){
    if(!editorialPeers.has(a))editorialPeers.set(a,new Set());
    editorialPeers.get(a).add(b);
  }
  for(const [path,item] of Object.entries(approvedIntegrations)){
    for(const [name,lens] of Object.entries(item.concepts))addMembership(path,{name,lens,concept:true});
    for(const name of item.paths){
      addMembership(path,{name,concept:false});
      for(const peer of paths.find(p=>p.name===name)?.links||[])addMembership(peer,{name,concept:false});
    }
    for(const peer of item.related){addPeer(path,peer);addPeer(peer,path)}
  }
  const fold=s=>String(s).normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase();
  function connections(current,pages,skip){
    const sourceTopics=themeMembership.get(current.path)||[];
    const tags=new Set((current.tags||[]).map(fold));
    function features(p) {
      const tokens=new Set([p.title,...(p.tags||[])].join(' ').toLowerCase().replace(/[’']/g,'').split(/[^\p{L}]+/u));
      return keywordGroups.map(group=>group.some(t=>tokens.has(t)));
    }
    const source=features(current);
    const candidates=pages.filter(p=>p.path!==current.path && p.path!==skip).map(p=>{
      const shared=(themeMembership.get(p.path)||[]).filter(t=>sourceTopics.some(s=>s.name===t.name));
      const curated=shared.filter(t=>t.concept);
      const themed=shared.filter(t=>!t.concept);
      const groups=features(p).flatMap((active,k)=>active && source[k]?[groupNames[k]]:[]);
      const exact=(p.tags||[]).filter(t=>tags.has(fold(t)));
      const same=p.section===current.section;
      const sameCollection=same && p.subsec && p.subsec===current.subsec;
      const explicit=editorialPeers.get(current.path)?.has(p.path);
      const score=(explicit?24:0)+curated.length*13+themed.length*12+exact.length*7+groups.length*3+(sameCollection?3:0);
      const bridge=curated[0], reading=themed[0];
      const reason=explicit?'Editorial connection':bridge?'Concept · '+bridge.name+' · '+bridge.lens:reading?'Reading theme · '+reading.name:exact.length?'Shared tag · '+exact[0]:groups.length?'Theme · '+groups.join(', '):'Collection · '+p.subsec;
      return {p,score,reason,explicit,concept:bridge?.name,curated:shared.length>0,direct:!!(explicit||themed.length||exact.length||sameCollection),same};
    }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score||a.p.path.localeCompare(b.p.path));
    // Preserve a close subject match, then offer a genuinely supported cross-disciplinary bridge.
    const chosen=[];
    const add=hit=>{if(hit && !chosen.includes(hit))chosen.push(hit)};
    add(candidates.find(x=>x.same && x.direct)||candidates.find(x=>x.same && x.curated)||candidates[0]);
    add(candidates.find(x=>!x.same && x.curated && !chosen.includes(x)));
    add(candidates.find(x=>x.same && x.direct && !chosen.includes(x)));
    for(const hit of candidates){if(chosen.length>=3)break;add(hit)}
    return chosen;
  }
  function related(current,pages,skip){
    return connections(current,pages,skip).map(x=>x.p);
  }
  function link(p, label) {
    const a=document.createElement('a');
    a.href=p.path;
    a.textContent=label + p.title.replace(/&amp;/g,'&');
    return a;
  }
  function conceptGraph(pages) {
    const host=document.getElementById('concepts');
    if(!host)return;
    const list=host.querySelector('.concept-list');
    const topics=topicCatalog;
    const el=(tag,text,cls)=>{
      const n=document.createElement(tag);
      if(text)n.textContent=text;
      if(cls)n.className=cls;
      return n;
    };
    const byPath=new Map(pages.map(p=>[p.path,p]));
    // Rebuild all panels from the canonical catalog, including approved new lenses.
    for(const b of list.children)document.getElementById(b.getAttribute('aria-controls'))?.remove();
    const items=[];
    for(const [name,question,...links] of topics){
      if(!links.every(([path])=>byPath.has(path)))continue;
      items.push({name,question,links,paths:links.map(([path])=>path)});
    }
    const id=item=>'concept-'+item.name.toLowerCase();
    for(const item of items){
      if(!item.panel)continue;
      for(const b of item.panel.querySelectorAll('[data-start]')){
        b.dataset.mapAction='article_branch';b.dataset.mapPath=b.dataset.start;b.dataset.mapConcept=item.name;
        b.setAttribute('aria-label',b.textContent.trim()+' from '+(byPath.get(b.dataset.start)?.title||'article'));
      }
    }
    const select=el('select');
    select.setAttribute('aria-label','All concepts');
    for(const item of [...items].sort((a,b)=>a.name.localeCompare(b.name)))
      select.add(new Option(item.name,id(item)));
    const picker=el('div',null,'kg-picker');
    const prev=el('button','←'),next=el('button','→');
    prev.setAttribute('aria-label','Previous concept');
    next.setAttribute('aria-label','Next concept');
    picker.append(prev,select,next);
    const visual=el('div',null,'kg-network');
    const related=el('div',null,'kg-related');
    const heading=el('h3','Knowledge Graph');
    heading.tabIndex=-1;
    const intro=el('p',items.length+' concepts · '+items.reduce((n,item)=>n+item.paths.length,0)+' article links. Select a branch to explore an article or follow a shared idea.');
    host.prepend(heading,intro,picker,visual,related);
    list.remove();
    let active;
    function show(item){
      active=item;
      select.value=id(item);
      for(const other of items)if(other.panel)other.panel.hidden=other!==item;
      if(!item.panel){
        const panel=el('div',null,'concept-panel');
        panel.id=id(item);
        const lenses=el('div',null,'lenses');
        for(const [path,angle] of item.links){
          const page=byPath.get(path),box=el('div',null,'lens');
          const anchor=link(page,'');
          anchor.dataset.concept=item.name;
          const start=el('button','Map connections ↓');
          start.dataset.start=path;
          start.dataset.mapAction='article_branch';start.dataset.mapPath=path;start.dataset.mapConcept=item.name;
          start.setAttribute('aria-label',start.textContent+' from '+page.title);
          box.append(el('small',page.section),el('p',angle),anchor,start);
          lenses.append(box);
        }
        panel.append(el('h3',item.question),lenses);
        host.append(panel);
        item.panel=panel;
      }
      visual.classList.toggle('kg-expanded',item.paths.length!==4);
      visual.innerHTML=item.paths.length!==4?'':'<svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M18 21 Q50 21 50 50 T82 79 M82 21 Q50 21 50 50 T18 79" fill="none" stroke="#ba9654" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>';
      const hub=el('strong',item.name);
      visual.append(hub);
      related.replaceChildren();
      const added=new Set();
      item.paths.forEach((path,i)=>{
        const card=item.panel.querySelectorAll('.lens')[i];
        const title=card.querySelector('a').textContent.replace(/ ↗$/,'');
        const branch=el('button',null,'kg-node');
        branch.append(el('small',card.querySelector('small').textContent),document.createTextNode(' '),el('span',title));
        branch.dataset.start=path;
        branch.dataset.mapAction='article_branch';branch.dataset.mapPath=path;branch.dataset.mapConcept=item.name;
        branch.title='Map connections from '+title;
        visual.append(branch);
        for(const other of items){
          if(other===item||added.has(other)||!other.paths.includes(path))continue;
          added.add(other);
          const bridge=el('button',other.name+' ↗');
          bridge.title='Shared article: '+title;
          bridge.dataset.mapAction='concept_bridge';bridge.dataset.mapConcept=other.name;
          bridge.onclick=()=>{go(other);heading.focus()};
          related.append(bridge);
        }
      });
      related.prepend(el('small','Connected concepts'));

    }
    function go(item){
      show(item);
      if(location.hash!=='#'+id(item))history.pushState(history.state,'','#'+id(item));
    }
    function restore(){
      const item=items.find(v=>'#'+id(v)===location.hash);
      show(item||items[0]);
      if(item)host.scrollIntoView({block:'start'});
    }
    select.onchange=()=>{
      const item=items.find(v=>id(v)===select.value);
      if(!item)return;
      go(item);
      document.dispatchEvent(new CustomEvent('yb-map-select',{detail:item.name}));
    };
    for(const [btn,step] of [[prev,-1],[next,1]])btn.onclick=()=>{
      select.selectedIndex=(select.selectedIndex+step+items.length)%items.length;
      select.onchange();
    };
    host.addEventListener('click',e=>{
      const start=e.target.closest('[data-start]');
      if(!start)return;
      const section=document.getElementById('km-section'),article=document.getElementById('km-article');
      section.value='';
      section.dispatchEvent(new Event('change'));
      article.value=start.dataset.start;
      article.dispatchEvent(new Event('change'));
      const graph=document.getElementById('km-graph');
      graph.scrollIntoView({block:'center'});
      graph.querySelector('a')?.focus({preventScroll:true});
    });
    restore();
    window.addEventListener('hashchange',restore);
  }
  function installMap(pages){
    const byId=id=>document.getElementById(id);
    const map=byId('knowledge-map');
    if(!map || !pages.length)return;
    const category=byId('km-section'),article=byId('km-article'),back=byId('km-back'),graph=byId('km-graph');
    const trail=[];
    const title=p=>p.title.replace(/&amp;/g,'&');
    const group=p=>p.section || 'Other';
    for(const section of [...new Set(pages.map(group))].sort())category.add(new Option(section,section));
    let current;
    function draw(p,remember=true,filter=category.value){
      if(current && p!==current && remember)trail.push({p:current,filter:currentFilter});
      if(filter && group(p)!==filter)filter=group(p);
      currentFilter=category.value=filter;
      current=p;
      back.disabled=!trail.length;
      article.replaceChildren();
      for(const item of pages.filter(a=>!filter || group(a)===filter).sort((a,b)=>title(a).localeCompare(title(b)))){
        article.add(new Option(title(item),item.path));
      }
      article.value=p.path;
      const root=document.createElement('div'),branches=document.createElement('div');
      root.className='km-root';branches.className='km-branches';
      const section=document.createElement('small');
      section.textContent=group(p)+' · Open article ↗';
      const rootLink=link(p,'');
      rootLink.dataset.mapAction='open_article';rootLink.dataset.mapPath=p.path;
      root.append(section,rootLink);
      let hits=connections(p,pages);
      if(!hits.length) hits=pages.filter(a=>a!==p && group(a)===group(p)).slice(0,3).map(a=>({p:a,reason:'Same section · '+group(a)}));
      for(const hit of hits){
        const leaf=document.createElement('div'),button=document.createElement('button'),reason=document.createElement('small');
        leaf.className='km-leaf';
        reason.textContent=hit.reason;
        button.type='button';
        button.dataset.mapAction='follow_connection';button.dataset.mapPath=hit.p.path;
        if(hit.concept)button.dataset.mapConcept=hit.concept;
        button.append(reason,title(hit.p)+' →');
        button.onclick=()=>{draw(hit.p);rootFocus()};
        leaf.append(button);branches.append(leaf);
      }
      graph.replaceChildren(root,branches);
    }
    function rootFocus(){graph.querySelector('a').focus({preventScroll:true})}
    let currentFilter='';
    category.onchange=()=>draw(pages.find(p=>!category.value || group(p)===category.value));
    article.onchange=()=>draw(pages.find(p=>p.path===article.value));
    back.onclick=()=>{const last=trail.pop();if(last)draw(last.p,false,last.filter)};
    draw(pages.find(p=>p.path===paths[1].links[0])||pages[0]);
    map.hidden=false;
    conceptGraph(pages);
    if(location.hash==='#knowledge-map')map.scrollIntoView({block:'start'});
  }
  function installShelf(pages,current,home) {
    const tr=document.documentElement.lang.startsWith('tr');
    const t=(en,tu)=>tr?tu:en;
    const key='yb.library.v1', prefKey='yb.display.v1';
    const root=document.documentElement;
    const host=document.createElement('div');
    host.id='yb-shelf';
    const ui=host.attachShadow({mode:'open'});
    ui.innerHTML=`
      <style>
        :host{all:initial;position:fixed;right:clamp(12px,2vw,28px);bottom:calc(14px + env(safe-area-inset-bottom));z-index:2147483644;font:15px/1.45 system-ui;color:#183d35}
        *{box-sizing:border-box}
        button,input{font:inherit;color:inherit}
        button{cursor:pointer;min-height:42px;padding:8px 12px;border:1px solid #a5bcb0;background:transparent;border-radius:10px}
        button:hover{border-color:currentColor}
        button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid #c48d37;outline-offset:2px}
        button[aria-pressed=true]{background:#17483d;color:white;border-color:#386257}
        .quick-actions{display:flex;flex-direction:column;align-items:stretch;gap:6px;width:max-content;margin-left:auto}
        #quickFocus,#launch,#subscribeQuick{display:flex;align-items:center;justify-content:center;gap:6px;min-height:44px;padding:9px 15px;border:1px solid #386257;border-radius:24px;background:#17483d;color:white;font:600 14px/1.3 system-ui;text-decoration:none;box-shadow:0 2px 9px #0002;white-space:nowrap;cursor:pointer}
        #quickFocus:hover,#launch:hover,#subscribeQuick:hover{border-color:#a5bcb0;background:#245c4e}
        #quickFocus svg,#launch svg,#subscribeQuick svg{display:none}
        @media(max-width:600px){
          :host{white-space:nowrap}
          dialog{white-space:normal}
          #quickFocus,#launch,#subscribeQuick{width:44px;height:44px;padding:10px;border-radius:50%;box-shadow:0 2px 8px #0002}
          #quickFocus span,#launch span,#subscribeQuick span{display:none}
          #quickFocus svg,#launch svg,#subscribeQuick svg{display:block;width:22px;height:22px}
        }
        dialog{position:fixed;inset:auto clamp(10px,2vw,28px) calc(12px + env(safe-area-inset-bottom)) auto;margin:0;width:min(390px,calc(100vw - 20px));max-width:none;max-height:85dvh;overflow:auto;overscroll-behavior:contain;border:1px solid #a5bcb0;border-radius:18px;background:#fffdf7;color:#173e35;padding:18px;box-shadow:0 10px 40px #0003}
        dialog::backdrop{background:#091c1938}
        dialog[data-color=night]{background:#15241f;color:#f4ecda;color-scheme:dark}
        dialog[data-color=sepia]{background:#f8ebce;color:#483421}
        h2{font:600 23px Georgia,serif;margin:0}
        h3{font-size:16px;margin:16px 0 6px}
        .row,li{display:flex;align-items:center;gap:7px;justify-content:space-between}
        .group{display:flex;gap:6px;flex-wrap:wrap}
        .group button{flex:1;padding-inline:6px}
        #save,#focus,input{width:100%;margin-top:10px}
        input{background:transparent;padding:9px;border:1px solid #a5bcb0;border-radius:8px}
        small{display:block;margin:7px 0;font-size:13px}
        ul{list-style:none;margin:0;padding:0}
        li{border-top:1px solid #81988966;padding:8px 0;font-size:14px}
        li a{color:inherit;text-underline-offset:3px;overflow-wrap:anywhere}
        li button{min-width:40px}
        #status:empty{display:none}
        #annotate{display:block;margin:0 0 8px auto;background:#ffe094;color:#302711;box-shadow:0 2px 12px #0002;font-weight:600}
        #annotate[hidden],[hidden]{display:none!important}
        #notebook{width:100%;margin-top:10px}
        #editor textarea{display:block;width:100%;min-height:100px;resize:vertical;font:inherit;color:inherit;background:transparent;border:1px solid #94aa9d;border-radius:8px;padding:10px;margin:.6rem 0}
        .excerpt{padding:.6rem .8rem;border-left:3px solid #c59432;margin:.55rem 0;background:#c5943214;overflow-wrap:anywhere;white-space:pre-wrap;max-height:10rem;overflow:auto}
        #entries section{border-top:1px solid #879e9544;padding:12px 0}
        #entries a{color:inherit;font-weight:600}
        #entries p{white-space:pre-wrap;overflow-wrap:anywhere}
        #entries button{font-size:13px}
        #commitNote{background:#17483d;color:white}
        #noteInfo{font-size:14px}
        @media print{:host{display:none!important}}
      </style>
      <div class="quick-actions" role="region" aria-label="${t('Reading shortcuts','Okuma kısayolları')}">
        <button id="quickFocus" type="button"></button>
        <button id="launch" aria-haspopup="dialog"></button>
        <a id="subscribeQuick" href="/subscribe.html" aria-label="${t('Subscribe','Abone ol')}" title="${t('Subscribe to new articles','Yeni yazılara abone ol')}"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/></svg><span>${t('✉ Subscribe','✉ Abone ol')}</span></a>
      </div>
      <dialog aria-labelledby="title">
        <div class="row"><h2 id="title">${t('My Library','Kütüphanem')}</h2><button id="close" aria-label="${t('Close','Kapat')}">✕</button></div>
        <div id="options">
          <button id="save"></button>
          <h3>${t('Text size','Yazı boyutu')}</h3>
          <div class="group" id="sizes"></div>
          <h3>${t('Page theme','Sayfa teması')}</h3>
          <div class="group" id="themes"></div>
          <button id="focus"></button>
        </div>
        <button id="notebook"></button>
        <h3 id="total"></h3>
        <small>${t('Saved only in this browser.','Yalnızca bu tarayıcıya kaydedilir.')}</small>
        <input type="search" aria-label="${t('Search favorites','Favorilerde ara')}" placeholder="${t('Search favorites…','Favorilerde ara…')}">
        <p id="status" role="status"></p>
        <ul></ul>
      </dialog>
      <button id="annotate" hidden>${t('Highlight + note','İşaretle ve not al')}</button>
      <dialog id="notes" aria-labelledby="notesHeading">
        <div class="row"><h2 id="notesHeading">${t('My notes','Notlarım')}</h2><button id="done" aria-label="${t('Close notes','Notları kapat')}">✕</button></div>
        <small>${t('Stored only in this browser. Select article text to save a passage.','Yalnızca bu tarayıcıya kaydedilir. Alıntı için yazıdan metin seçin.')}</small>
        <div id="editor" hidden>
          <div class="excerpt" dir="auto"></div>
          <label>${t('Personal note','Kişisel not')}<textarea maxlength="5000" dir="auto"></textarea></label>
          <div class="group"><button id="commitNote">${t('Save','Kaydet')}</button><button id="cancelNote">${t('Cancel','Vazgeç')}</button></div>
        </div>
        <p id="noteInfo" role="status"></p>
        <div id="noteList">
          <button id="newNote">${t('Add an article note','Yazıya not ekle')}</button>
          <input id="noteQuery" type="search" placeholder="${t('Search notes and passages…','Not ve alıntılarda ara…')}" aria-label="${t('Search notes','Notlarda ara')}">
          <div id="entries"></div>
        </div>
      </dialog>`;
    document.body.append(host);
    root.classList.add("yb-quick-subscribe");
    document.dispatchEvent(new Event("yb-quick-actions-ready"));
    const $=s=>ui.querySelector(s);
    const modal=$('dialog'), launch=$('#launch'), search=$('input');
    $('#options').hidden=!!home;
    const style=document.createElement('style');
    style.textContent=`
      @media screen {
        ::highlight(yb-passage){background-color:#ffdf85;color:#2c2315}
        html.yb-focus .ynb-breadcrumb,html.yb-focus .yb-reading{display:none!important}
        html[data-yb-size] #main-content :is(p,li,blockquote,.card-core,.section-inner,.collector-prompt,.nuance-box):not(nav *,button *,footer *,svg *){font-size:var(--yb-size)!important;line-height:1.7!important}
        html[data-yb-color="night"]{--yb-paper:#15201e;--yb-ink:#eeeade;--yb-link:#a4dbc8;--yb-rule:#50615a;color-scheme:dark}
        html[data-yb-color="sepia"]{--yb-paper:#f5e8ca;--yb-ink:#473422;--yb-link:#6a4118;--yb-rule:#bba780;color-scheme:light}
        html[data-yb-color],html[data-yb-color] body,html[data-yb-color] #main-content,
        html[data-yb-color] #main-content :is(article,section,header,footer,aside,main,.virtue-card,.card-core,.section-content,.section-inner,.view,.panel,.intro,.mushaf,.switch,.article-body,.card,.note,.content,.collector-prompt,.nuance-box,.card-header,.toolbar,.hero,.wrap,.container,.pref-body,.major-section,.yb-reading,p,blockquote,table,tr,th,td,ul,ol,li,details,summary,pre,code,button,select,input,textarea,h1,h2,h3,h4,h5,h6):not(svg *,figure *,[role="img"] *) {
          background-color:var(--yb-paper)!important;color:var(--yb-ink)!important;border-color:var(--yb-rule)!important
        }
        html[data-yb-color] #main-content :is(h1,h2,h3,header,.hero,.card-header){background-image:none!important;-webkit-text-fill-color:currentColor!important}
        html[data-yb-color] #main-content :is(p,li,h1,h2,h3,h4,.card-header,.mushaf,.panel,.section-inner,.switch,.hero) :is(span,strong,em,small,label,b,i):not(svg *,figure *){color:inherit!important;background-color:transparent!important}
        html[data-yb-color] #main-content :is(.card-title,.card-arabic,.card-number,.card-body,.section-toggle,.pref-tagline,.intro,.hero-sub){color:var(--yb-ink)!important;background:var(--yb-paper)!important}
        html[data-yb-color] #main-content a{color:var(--yb-link)!important;text-decoration:underline}
        html[data-yb-color] #main-content :is(.active,[aria-current="true"],button:hover){color:var(--yb-paper)!important;background:var(--yb-ink)!important}
      }
      @media print{#yb-shelf{display:none!important}}
    `;
    if(current) document.head.append(style);
    const read=(k,def)=>{try{return JSON.parse(localStorage.getItem(k))??def}catch{return def}};
    function write(k,data){
      try{localStorage.setItem(k,JSON.stringify(data));$('#status').textContent='';return true}
      catch{$('#status').textContent=t('Could not save. Check browser storage.','Kaydedilemedi. Tarayıcı depolamasını kontrol edin.');return false}
    }
    const sizes=['16','100','21','24'];
    const themes=['original','sepia','night'];
    let size='100',color='original',focused=false;
    function choices(id,values,names,select){
      values.forEach((value,k)=>{
        const btn=document.createElement('button');
        btn.textContent=names[k];
        btn.dataset.value=value;
        btn.onclick=()=>{select(value);write(prefKey,{size,color});apply()};
        $(id).append(btn);
      });
    }
    choices('#sizes',sizes,['16 px',t('Default','Normal'),'21 px','24 px'],v=>size=v);
    choices('#themes',themes,[t('Original','Özgün'),t('Sepia','Sepya'),t('Night','Gece')],v=>color=v);
    function apply(){
      if(!current) return;
      if(size==='100'){delete root.dataset.ybSize;root.style.removeProperty('--yb-size')}
      else{
        root.dataset.ybSize=size;
        root.style.setProperty('--yb-size',size+'px');
      }
      if(color==='original') delete root.dataset.ybColor;
      else root.dataset.ybColor=color;
      modal.dataset.color=color;
      for(const b of ui.querySelectorAll('button[data-value]')){
        b.setAttribute('aria-pressed',String([size,color].includes(b.dataset.value)));
      }
    }
    function syncDisplay(){
      const prefs=read(prefKey,{});
      size=sizes.includes(prefs.size)?prefs.size:'100';
      color=themes.includes(prefs.color)?prefs.color:'original';
      apply();
    }
    function readerButton(button,label,path){
      button.setAttribute('aria-label',label.replace(/^[☆⛶] /,''));
      button.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg><span></span>';
      button.querySelector('span').textContent=label;
    }
    function focusMode(on){
      focused=on;
      readerButton(quick,on?t('Exit focus','Çık'):t('⛶ Focus','⛶ Odak'),
        on?'M3 8h5V3M16 3v5h5M3 16h5v5M16 21v-5h5':'M3 8V3h5M16 3h5v5M3 16v5h5M16 21h5v-5');
      quick.setAttribute('aria-pressed',String(on));
      quick.title=on?t('Exit focus (Esc)','Odaktan çık (Esc)'):t('Full screen','Tam ekran');
      root.classList.toggle('yb-focus',on);
      $('#focus').textContent=on?t('Exit focus mode','Odaktan çık'):t('Focus mode','Odak modu');
      $('#focus').setAttribute('aria-pressed',String(on));
      readerButton(launch,home?t('☆ My Library','☆ Kütüphanem'):t('Aa · Library','Aa · Kitaplık'),
        'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20');
      launch.title=launch.getAttribute('aria-label');
    }
    const quick=$('#quickFocus');
    const fullscreen=()=>document.fullscreenElement||document.webkitFullscreenElement;
    const focusKey='yb.focus.v1';
    const remembered=()=>{try{return sessionStorage.getItem(focusKey)==='yes'}catch{return false}};
    function remember(on){try{if(on)sessionStorage.setItem(focusKey,'yes');else sessionStorage.removeItem(focusKey)}catch{}}
    // A same-origin child is hosted by the already-fullscreen document. Normal page
    // navigation inside it does not terminate the browser's fullscreen session.
    const inFocusFrame=()=>{try{return window.frameElement?.id==='yb-focus-frame' && parent.location.origin===location.origin}catch{return false}};
    let ownsScreen=false, focusFrame=null, frameUrl='', leaving=false, suspended=[];
    const articlePaths=new Set(pages.map(p=>{try{return decodeURIComponent(p.path)}catch{return p.path}}));
    function internalPage(url){
      if(url.origin!==location.origin)return false;
      let path;try{path=decodeURIComponent(url.pathname)}catch{return false}
      return articlePaths.has(path)||path==='/'||path==='/index.html'||/^\/(arts|atlas|civilization|faith|hizmet|learning|life|spirit|tech)(\/(index\.html)?)?$/.test(path);
    }
    function frameDestination(){
      if(focusFrame){try{
        const href=focusFrame.contentWindow.location.href;
        if(new URL(href).origin===location.origin)return href;
      }catch{}}
      return frameUrl;
    }
    function endFocus(keep=false){
      const destination=frameDestination();
      const hadFrame=!!focusFrame;
      if(focusFrame){focusFrame.remove();focusFrame=null}
      for(const node of suspended)node.inert=false;
      suspended=[];
      frameUrl='';
      focusMode(false);
      remember(keep);
      if(ownsScreen&&fullscreen()===root){
        ownsScreen=false;
        const exit=document.exitFullscreen||document.webkitExitFullscreen;
        if(exit)try{Promise.resolve(exit.call(document)).catch(()=>{})}catch{}
      }
      ownsScreen=false;
      if(hadFrame && destination && destination!==location.href){
        leaving=true;
        // Return to the selected document as a normal top-level page.
        location.assign(destination);
      }
    }
    function syncScreen(){
      if(ownsScreen&&!fullscreen()){
        ownsScreen=false;
        endFocus(leaving);
      }
    }
    document.addEventListener('fullscreenchange',syncScreen);
    document.addEventListener('webkitfullscreenchange',syncScreen);
    window.addEventListener('yb-focus-exit',()=>{if(focusFrame)endFocus()});
    window.addEventListener('pagehide',()=>{leaving=true});
    window.addEventListener('pageshow',()=>{leaving=false;if(!focusFrame)focusMode(inFocusFrame()||remembered())});
    function openFocusPage(url){
      frameUrl=url.href;
      const frame=document.createElement('iframe');
      frame.id='yb-focus-frame';
      frame.title=t('Article in focus mode','Odak modunda makale');
      frame.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;background:#f7f3ec;z-index:2147483647';
      frame.src=url.href;
      focusFrame=frame;
      frame.addEventListener('load',()=>{
        if(focusFrame!==frame)return;
        try{
          const next=new URL(frame.contentWindow.location.href);
          if(next.origin!==location.origin)throw Error('External page');
          frameUrl=next.href;
          if(!frame.contentDocument?.getElementById('main-content'))throw Error('Page unavailable');
          frame.contentWindow.focus();
        }catch{
          // If framing is blocked or a page cannot load, keep the reading preference
          // and use ordinary navigation rather than trapping the visitor.
          endFocus(true);
        }
      });
      document.querySelector('.ynb-hamburger[aria-expanded="true"]')?.click();
      suspended=[...document.body.children,...document.querySelectorAll('.ynb-dropdown,.ynb-drawer')].filter(node=>!node.inert);
      for(const node of suspended)node.inert=true;
      document.body.append(frame);
    }
    // Only intercept ordinary, same-tab site-navigation clicks. Modified clicks,
    // downloads, hashes, and external destinations keep normal browser behavior.
    document.addEventListener('click',e=>{
      if(!focused||inFocusFrame()||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      const a=e.target.closest?.('a[href]');
      if(!a||a.hasAttribute('download')||(a.target&&a.target!=='_self'))return;
      let url;try{url=new URL(a.href,location.href)}catch{return}
      if(!internalPage(url)||(url.pathname===location.pathname&&url.search===location.search))return;
      if(ownsScreen&&fullscreen()===root&&a.closest('.ynb-nav,.ynb-dropdown,.ynb-drawer')){
        e.preventDefault();
        openFocusPage(url);
      }else leaving=true;
    });
    function toggleFocus(){
      if(modal.open)modal.close();
      if(inFocusFrame()){
        parent.dispatchEvent(new Event('yb-focus-exit'));
        return;
      }
      if(focused){endFocus();return}
      focusMode(true);
      remember(true);
      const enter=root.requestFullscreen||root.webkitRequestFullscreen;
      if(!enter||fullscreen())return;
      ownsScreen=true;
      try{
        Promise.resolve(enter.call(root)).catch(()=>{ownsScreen=false});
      }catch{ownsScreen=false}
    }
    quick.onclick=$('#focus').onclick=toggleFocus;
    document.addEventListener('keydown',e=>{
      if(e.key==='Escape' && focused && !modal.open && !$('#notes').open)toggleFocus();
    });
    const catalog=new Map(pages.map(p=>[p.path,p]));
    function saved(){
      const data=read(key,[]);
      return Array.isArray(data)?[...new Set(data.filter(path=>typeof path==='string'))]:[];
    }
    function toggle(path){
      const items=saved();
      if(write(key,items.includes(path)?items.filter(v=>v!==path):[path,...items])) render();
    }
    function render(){
      const items=saved().map(path=>catalog.get(path)).filter(Boolean);
      if(current){
        const on=items.includes(current);
        $('#save').textContent=on?t('★ Saved · Remove','★ Kaydedildi · Kaldır'):t('☆ Add to favorites','☆ Favorilere ekle');
        $('#save').setAttribute('aria-pressed',String(on));
      }
      const fold=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/ı/g,'i').replace(/['’]/g,'');
      const q=fold(search.value.trim());
      const matches=items.filter(p=>fold([p.title,p.section,...(p.tags||[])].join(' ')).includes(q));
      $('#total').textContent=t('Favorites','Favoriler')+' ('+items.length+')';
      search.hidden=!items.length;
      const list=$('ul');
      list.replaceChildren();
      if(!matches.length){
        list.textContent=items.length?t('No matches.','Eşleşme bulunamadı.'):t('Open an article and choose Aa · Library to save it here.','Bir yazıda Aa · Kitaplık menüsünden favorilere ekleyin.');
      }
      for(const p of matches){
        const row=document.createElement('li');
        const remove=document.createElement('button');
        remove.textContent='×';
        remove.setAttribute('aria-label',t('Remove ','Kaldır ')+p.title);
        remove.onclick=()=>{toggle(p.path);(search.hidden?$('#close'):search).focus()};
        row.append(link(p,''),remove);
        list.append(row);
      }
    }
    $('#save').onclick=()=>toggle(current.path);
    search.oninput=render;
    launch.onclick=()=>{search.value='';render();modal.showModal()};
    $('#close').onclick=()=>modal.close();
    modal.onclick=e=>{if(e.target===modal){
      const r=modal.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) modal.close();
    }};
    window.addEventListener('storage',()=>{syncDisplay();render()});
    window.addEventListener('pageshow',()=>{syncDisplay();render()});
    // Use CSS ranges so highlighting cannot change the article's DOM or break its controls.
    function initNotes(){
      const notes=$('#notes'), editor=$('#editor'), list=$('#noteList'), info=$('#noteInfo');
      const annotate=$('#annotate'), input=$('#noteQuery'), field=$('textarea');
      const main=document.getElementById('main-content'), storageKey='yb.notes.v1';
      const atlas=current?.path.endsWith('/kuran-ilimleri-atlasi.html');
      const items=()=>{const a=read(storageKey,[]);return Array.isArray(a)?a.filter(n=>n && catalog.has(n.path) && typeof n.text==='string' && typeof n.quote==='string'):[]};
      const supports=!!(window.CSS?.highlights && window.Highlight);
      const fold=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/ı/g,'');
      const excluded='script,style,nav,button,input,textarea,select,form,footer,.yb-reading,#saved-entries,#atlas-search,[contenteditable]';
      let selected=null, draft=null;
      function source(){
        const walker=document.createTreeWalker(main,NodeFilter.SHOW_TEXT);
        const nodes=[];
        let text='', node;
        while((node=walker.nextNode())){
          if(!node.length || node.parentElement.closest(excluded)) continue;
          nodes.push({node,start:text.length});
          text+=node.data;
        }
        return {nodes,text};
      }
      function locate(n,src){
        if(!n.quote) return;
        let at=src.text.indexOf(n.quote);
        if(at<0) return;
        if(src.text.indexOf(n.quote,at+1)!==-1){
          const key=n.before+n.quote+n.after;
          const pos=src.text.indexOf(key);
          if(pos<0 || src.text.indexOf(key,pos+1)!==-1) return;
          at=pos+n.before.length;
        }
        const end=at+n.quote.length;
        const a=src.nodes.find(x=>x.start+x.node.length>at);
        const b=src.nodes.find(x=>x.start+x.node.length>=end);
        if(!a || !b) return;
        const r=new Range();
        r.setStart(a.node,at-a.start);
        r.setEnd(b.node,end-b.start);
        return r;
      }
      function redraw(){
        const all=items();
        $('#notebook').textContent=t('My notes','Notlarım')+' ('+all.length+')';
        if(!current || !supports) return;
        const mine=all.filter(n=>n.path===current.path && n.quote);
        CSS.highlights.delete('yb-passage');
        if(!mine.length) return;
        const src=source();
        const ranges=mine.map(n=>locate(n,src)).filter(Boolean);
        CSS.highlights.set('yb-passage',new Highlight(...ranges));
      }
      function save(rows){
        try{localStorage.setItem(storageKey,JSON.stringify(rows));}
        catch{info.textContent=t('Unable to save. Check browser storage.','Kaydedilemedi. Tarayıcı depolamasını kontrol edin.');return false}
        redraw();
        return true;
      }
      function jump(n){
        if(!n.quote){notes.close();window.scrollTo(0,0);return}
        const r=locate(n,source());
        if(!r){info.textContent=t('Passage not found in this view. Your copy is still here.','Alıntı bu görünümde bulunamadı. Kopyanız korunuyor.');return}
        const el=r.startContainer.parentElement;
        for(let e=el;e && e!==main;e=e.parentElement){
          if(e.tagName==='DETAILS') e.open=true;
          if(e.matches('.section-content:not(.open)') && e.previousElementSibling?.matches('.section-toggle')) e.previousElementSibling.click();
        }
        if(!r.getClientRects().length){info.textContent=t('Clear article filters to see this passage.','Alıntıyı görmek için filtreleri temizleyin.');return}
        notes.close();
        window.scrollTo({top:scrollY+r.getBoundingClientRect().top-innerHeight*.32,behavior:'instant'});
        if(!supports){const s=window.getSelection();s.removeAllRanges();s.addRange(r)}
      }
      function edit(row){
        draft=row;
        list.hidden=true;
        editor.hidden=false;
        info.textContent='';
        $('.excerpt').textContent=row.quote;
        $('.excerpt').hidden=!row.quote;
        field.value=row.text;
        field.focus();
      }
      function renderNotes(){
        const q=fold(input.value.trim()), box=$('#entries');
        box.replaceChildren();
        const filtered=items().filter(n=>fold([n.text,n.quote,catalog.get(n.path).title].join(' ')).includes(q));
        if(!filtered.length) box.textContent=t('No notes to display.','Gösterilecek not yok.');
        for(const n of filtered){
          const article=catalog.get(n.path);
          const row=document.createElement('section');
          const title=link(article,'');
          if(n.panel && /^#(?:s\d+-|[fi])\d+$/.test(n.panel)) title.hash=n.panel;
          else if(n.quote) title.hash='yb-note-'+n.id;
          if(current===article && !n.panel) title.onclick=e=>{e.preventDefault();jump(n)};
          row.append(title);
          for(const text of [n.quote,n.text]){
            if(!text) continue;
            const p=document.createElement('p');
            if(text===n.quote)p.className='excerpt';
            p.dir='auto';p.textContent=text;row.append(p);
          }
          const buttons=document.createElement('div');buttons.className='group';
          const change=document.createElement('button'),del=document.createElement('button');
          change.textContent=t('Edit','Düzenle');
          change.onclick=()=>edit(n);
          del.textContent=t('Delete','Sil');
          del.onclick=()=>{
            if(!del.dataset.confirm){del.dataset.confirm='yes';del.textContent=t('Confirm deletion','Silmeyi onayla');return}
            if(save(items().filter(x=>x.id!==n.id)))renderNotes();
          };
          buttons.append(change,del);row.append(buttons);box.append(row);
        }
      }
      function showNotes(){
        modal.close();
        notes.dataset.color=color;
        input.value='';info.textContent='';
        editor.hidden=true;list.hidden=false;
        $('#newNote').hidden=!current;
        renderNotes();notes.showModal();
      }
      function blank(){
        return {id:crypto.randomUUID(),path:current.path,panel:atlas?location.hash:'',text:'',quote:'',before:'',after:''};
      }
      $('#notebook').onclick=showNotes;
      $('#newNote').onclick=()=>edit(blank());
      $('#done').onclick=()=>notes.close();
      $('#cancelNote').onclick=()=>{editor.hidden=true;list.hidden=false;info.textContent='';renderNotes()};
      input.oninput=renderNotes;
      $('#commitNote').onclick=()=>{
        const text=field.value.trim();
        if(!text && !draft.quote){info.textContent=t('Write a note first.','Önce bir not yazın.');return}
        if(!save([{...draft,text},...items().filter(n=>n.id!==draft.id)]))return;
        input.value='';editor.hidden=true;list.hidden=false;
        info.textContent=t('Saved in this browser.','Bu tarayıcıya kaydedildi.');
        renderNotes();
      };
      if(current){
        document.addEventListener('selectionchange',()=>{
          if(notes.open || modal.open)return;
          const selection=window.getSelection();
          selected=null;annotate.hidden=true;
          if(!selection?.rangeCount || selection.isCollapsed)return;
          const range=selection.getRangeAt(0);
          if(!main.contains(range.commonAncestorContainer))return;
          if(range.startContainer.parentElement?.closest(excluded) || range.endContainer.parentElement?.closest(excluded))return;
          if(!range.toString().trim())return;
          selected=range.cloneRange();annotate.hidden=false;
        });
        annotate.onpointerdown=e=>e.preventDefault();
        annotate.onclick=()=>{
          const range=selected;
          if(!range)return;
          annotate.hidden=true;selected=null;
          const quote=range.toString();
          const src=source();
          const first=src.nodes.find(x=>x.node===range.startContainer);
          const pos=first ? first.start+range.startOffset : src.text.indexOf(quote);
          window.getSelection().removeAllRanges();
          showNotes();
          if(quote.length>3000 || pos<0 || src.text.slice(pos,pos+quote.length)!==quote){
            info.textContent=t('Select up to 3,000 characters of uninterrupted article text.','Yazıdan en fazla 3.000 karakterlik kesintisiz metin seçin.');return;
          }
          const n={...blank(),quote,before:src.text.slice(Math.max(0,pos-40),pos),after:src.text.slice(pos+quote.length,pos+quote.length+40)};
          if(!locate(n,src)){info.textContent=t('Select a longer, distinct passage.','Daha uzun ve ayırt edici bir bölüm seçin.');return}
          edit(n);
        };
        const openSaved=()=>{
          const n=items().find(x=>x.path===current.path && location.hash==='#yb-note-'+x.id);
          if(n) {showNotes();jump(n)}
        };
        window.addEventListener('hashchange',openSaved);
        if(location.hash.startsWith('#yb-note-'))document.fonts.ready.then(openSaved);
        if(atlas) new MutationObserver(redraw).observe(main,{childList:true});
      }
      window.addEventListener('storage',e=>{if(e.key===storageKey){redraw();renderNotes()}});
      window.addEventListener('pageshow',redraw);
      redraw();
    }
    initNotes();
    focusMode(inFocusFrame()||remembered());
    syncDisplay();
    render();
  }
  async function init() {
    const main=document.getElementById('main-content');
    if(!main) return;
    const home=document.getElementById('reader-settings');
    const data=home && typeof readIndex==='function' ? await readIndex() :
      await fetch('/assets/search-index.json').then(r=>r.ok?r.json():null);
    if(!Array.isArray(data)) return;
    const pages=data.filter(p=>p.url.startsWith('https://yasirbilgin.com/'))
      .map(p=>({...p,path:new URL(p.url).pathname})).filter(p=>!p.path.startsWith('//'));
    // Browsers and incoming links can encode the same pathname differently.
    const decoded=path=>{try{return decodeURIComponent(path)}catch{return path}};
    const find=path=>pages.find(p=>decoded(p.path)===decoded(path));
    if(home) installMap(pages);
    const sectionPage=/^\/(arts|atlas|civilization|faith|hizmet|learning|life|spirit|tech)\/(index\.html)?$/.test(location.pathname);
    if(home || sectionPage || find(location.pathname)){
      try{installShelf(pages,find(location.pathname),home||sectionPage)}
      catch(error){console.warn('Library unavailable', error.message)}
    }
    if(home) {
      const box=document.getElementById('remember-reading');
      const resume=document.getElementById('resume-reading');
      function refresh(){
        resume.hidden=true;
        resume.replaceChildren();
        box.checked=localStorage.getItem(pref)==='yes';
        if(!box.checked) return;
        const saved=JSON.parse(localStorage.getItem(bookmark)||'null');
        const article=find(saved?.path);
        if(!article || !Number.isFinite(saved.ratio) || saved.ratio>=1) return;
        const a=link(article,'Continue reading · ');
        a.hash='yb-read-'+Math.round(saved.ratio*10000);
        a.append(' · '+Math.round(saved.ratio*100)+'%');
        resume.append(a);
        resume.hidden=false;
      }
      refresh();
      home.hidden=false;
      box.addEventListener('change',()=>{
        try{
          if(box.checked) localStorage.setItem(pref,'yes');
          else {localStorage.removeItem(pref);localStorage.removeItem(bookmark);}
          refresh();
        }catch{box.checked=false;document.getElementById('reading-notice').textContent=' Browser storage unavailable.'}
      });
      window.addEventListener('pageshow',refresh);
      window.addEventListener('focus',refresh);
      window.addEventListener('storage',refresh);
      return;
    }
    const current=find(location.pathname);
    if(!current) return;
    const path=paths.find(p=>p.links.includes(current.path));
    const step=path?.links.indexOf(current.path);
    const next=path && find(path.links[step+1]);
    const tr=document.documentElement.lang.startsWith('tr');
    // Keep the static editorial block as a no-JavaScript fallback, but render its
    // reviewed links in the shared discovery panel when the catalog is available.
    const editorialBlocks=[...main.querySelectorAll('.yb-reading-links[data-editorial-links="true"]')];
    const editorialGroups=editorialBlocks.map(source=>({
      source,
      title:source.querySelector('strong')?.textContent.trim()||source.getAttribute('aria-label'),
      links:[...source.querySelectorAll('a[href]')].map(a=>({
        p:find(new URL(a.href).pathname), label:a.textContent.trim(), href:a.getAttribute('href')
      }))
    })).filter(g=>g.links.length&&g.links.every(x=>x.p&&x.label));
    const editorial=new Set(Array.from(document.querySelectorAll('.yb-reading-links a[href]'),a=>new URL(a.href).pathname));
    const picks=connections(current,pages.filter(p=>!editorial.has(p.path)),next?.path);
    const integration=approvedIntegrations[current.path];
    const questionList=integration?[integration.question]:(articleQuestions[current.path]||[]);
    const articleConcepts=[...new Set((themeMembership.get(current.path)||[]).filter(t=>t.concept).map(t=>t.name))];
    const morePaths=paths.filter(p=>p!==path&&p.links.includes(current.path)).map(p=>p.name);
    if(questionList.length || articleConcepts.length || path || picks.length || editorialGroups.length){
      const block=document.createElement('div');
      block.setAttribute('role','complementary');
      block.setAttribute('aria-label',tr?'Okuma önerileri':'Reading suggestions');
      block.className='yb-reading';
      const t=(en,tu)=>tr?tu:en;
      const el=(tag,cls,text)=>{
        const node=document.createElement(tag);
        if(cls)node.className=cls;
        if(text!==undefined)node.textContent=text;
        return node;
      };
      const header=el('div','yb-discovery-header');
      const heading=el('h2','yb-discovery-title',t('Continue exploring','Keşfetmeye devam et'));
      header.append(heading);
      const share=el('button','yb-share-button');
      share.type='button';
      const native=typeof navigator.share==='function';
      share.append(el('span','yb-share-symbol',native?'↗':'⧉'));
      share.firstChild.setAttribute('aria-hidden','true');
      share.append(el('span','',native?t('Share article','Yazıyı paylaş'):t('Copy article link','Bağlantıyı kopyala')));
      header.append(share);
      block.append(header);
      const status=el('span','yb-share-status');
      status.setAttribute('role','status');
      block.append(status);
      share.onclick=async()=>{
        const url=location.origin+location.pathname;
        try{
          if(native)await navigator.share({title:current.title,url});
          else {await navigator.clipboard.writeText(url);status.textContent=t('Link copied','Bağlantı kopyalandı')}
          document.dispatchEvent(new CustomEvent('yb-share',{detail:native?'link':'copy'}));
        }catch(err){if(err.name!=='AbortError')status.textContent=url}
      };
      if(path){
        const route=el('div','yb-route-card');
        const top=el('div','yb-route-top');
        top.append(el('span','yb-discovery-label',t('Reading path','Okuma rotası')));
        const title=el('div','yb-route-title',path.name+' · '+(step+1)+' / '+path.links.length);
        top.append(title);route.append(top);
        const track=el('div','yb-route-progress');
        track.setAttribute('aria-hidden','true');
        for(let i=0;i<path.links.length;i++)track.append(el('span',i<=step?'yb-route-filled':''));
        route.append(track);
        const actions=el('div','yb-route-actions');
        if(next) {
          const onward=link(next,'');
          onward.className='yb-next-link';
          onward.dataset.route=path.name;
          onward.dataset.step=String(step+2);
          const nextLabel=el('span','yb-discovery-label',t('Next in this path','Rotadaki sonraki yazı'));
          onward.prepend(nextLabel);
          actions.append(onward);
        }
        const all=link({path:'/#reading-paths',title:t('All reading paths','Tüm okuma rotaları')},'');
        all.className='yb-all-paths';
        actions.append(all);route.append(actions);block.append(route);
      }
      if(questionList.length || articleConcepts.length || morePaths.length){
        const explore=el('div','yb-explore-group');
        for(const question of questionList){
          const inquiry=link({path:'/#inquiries',title:question},'');
          inquiry.className='yb-question-link';
          inquiry.prepend(el('span','yb-discovery-label',t('Explore by question','Soruyla keşfet')));
          explore.append(inquiry);
        }
        if(morePaths.length){
          const extra=el('div','yb-chip-group');
          extra.append(el('h3','yb-discovery-label',t('Other reading paths','Diğer okuma rotaları')));
          const chips=el('div','yb-chips');
          for(const name of morePaths){
            const a=link({path:'/#reading-paths',title:name},'');
            a.className='yb-chip';chips.append(a);
          }
          extra.append(chips);explore.append(extra);
        }
        if(articleConcepts.length){
          const group=el('div','yb-chip-group');
          group.append(el('h3','yb-discovery-label',t('Explore concepts','Kavramları keşfet')));
          const chips=el('div','yb-chips');
          for(const name of articleConcepts.sort((a,b)=>a.localeCompare(b))){
            const a=link({path:'/#concept-'+name.toLowerCase(),title:name},'');
            a.className='yb-chip';
            a.dataset.mapAction='from_article';a.dataset.mapConcept=name;
            chips.append(a);
          }
          group.append(chips);explore.append(group);
        }
        block.append(explore);
      }
      const cardFor=(p,kind,concept,reason,label)=>{
        const a=link(p,'');
        a.className='yb-related-card';
        a.dataset.relatedKind=kind;
        if(concept)a.dataset.relatedConcept=concept;
        a.replaceChildren(el('span','yb-related-section',p.section),
          el('span','yb-related-title',label||a.textContent));
        if(reason)a.append(el('small','yb-connection-reason',reason));
        return a;
      };
      for(const group of editorialGroups){
        const section=el('div','yb-related-group yb-editorial-group');
        section.append(el('h3','yb-related-heading',group.title||t('Recommended reading','Önerilen okumalar')));
        const cards=el('div','yb-related-grid');
        for(const {p,label} of group.links)cards.append(cardFor(p,'editorial',null,null,label));
        section.append(cards);block.append(section);
      }
      if(picks.length){
        const relatedGroup=el('div','yb-related-group');
        relatedGroup.append(el('h3','yb-related-heading',t('Related articles','İlgili yazılar')));
        const cards=el('div','yb-related-grid');
        for(const hit of picks){
          cards.append(cardFor(hit.p,hit.explicit?'editorial':hit.concept?'concept':hit.curated?'reading_theme':'metadata',
            hit.concept,hit.explicit?(hit.concept?'Concept · '+hit.concept:null):hit.reason));
        }
        relatedGroup.append(cards);
        block.append(relatedGroup);
      }
      const subscribe=el('div','yb-subscribe-invite');
      const invitation=el('div','yb-subscribe-copy');
      invitation.append(el('strong','',t('Never miss a new article','Yeni yazıları kaçırmayın')),
        el('span','',t('Follow new publications.','Yeni yayınları takip edin.')));
      const subscribeLink=el('a','yb-subscribe-link',t('Subscribe','Abone ol'));
      subscribeLink.href='/subscribe.html';subscribeLink.dataset.subscribePlacement='article';
      subscribe.append(invitation,subscribeLink);
      block.append(subscribe);
      const style=document.createElement('style');
      style.textContent=`
        #main-content .yb-reading {
          --yb-d-bg:#f6f3eb;--yb-d-card:#fffdf8;--yb-d-ink:#28291f;
          --yb-d-muted:#5c645b;--yb-d-border:#cfd7cc;--yb-d-accent:#245e4d;
          --yb-d-tint:#e6eee5;--yb-d-hover:#dbe9dd;
          display:block;position:static;box-sizing:border-box;
          width:min(calc(100% - 2rem),48rem);max-width:100%;margin:3rem auto 2rem;
          padding:clamp(1rem,3.5vw,1.75rem);border:1px solid var(--yb-d-border);
          border-radius:16px;background:var(--yb-d-bg);color:var(--yb-d-ink);
          text-align:left;font:400 15px/1.5 system-ui,sans-serif;clear:both;
          overflow-wrap:anywhere;
        }
        @media(prefers-color-scheme:dark){
          #main-content .yb-reading{--yb-d-bg:#1a211e;--yb-d-card:#222c27;--yb-d-ink:#f0efe7;--yb-d-muted:#b9c7bc;--yb-d-border:#46564c;--yb-d-accent:#b2ddc7;--yb-d-tint:#293b31;--yb-d-hover:#344b3d}
        }
        html[data-yb-color="night"] #main-content .yb-reading{--yb-d-bg:#15201e;--yb-d-card:#202e27;--yb-d-ink:#eeeade;--yb-d-muted:#b9c7bc;--yb-d-border:#50615a;--yb-d-accent:#a4dbc8;--yb-d-tint:#263a31;--yb-d-hover:#33493d}
        html[data-yb-color="sepia"] #main-content .yb-reading{--yb-d-bg:#f5e8ca;--yb-d-card:#fbf0d8;--yb-d-ink:#473422;--yb-d-muted:#675139;--yb-d-border:#bba780;--yb-d-accent:#6a4118;--yb-d-tint:#ebdbb3;--yb-d-hover:#e4d0a0}
        #main-content .yb-reading *{box-sizing:border-box;min-width:0}
        #main-content .yb-reading :is(h2,h3){color:var(--yb-d-ink);margin:0;letter-spacing:normal;text-transform:none;text-align:left;background:transparent;border:0;padding:0}
        #main-content .yb-reading :is(h2,h3)::before,#main-content .yb-reading :is(h2,h3)::after{content:none}
        #main-content .yb-reading .yb-discovery-title{font:600 clamp(1.35rem,3vw,1.7rem)/1.2 'Playfair Display',Georgia,serif}
        #main-content .yb-reading .yb-discovery-header{display:flex;align-items:center;justify-content:space-between;gap:.75rem;flex-wrap:wrap;margin:0 0 1.1rem}
        #main-content .yb-reading .yb-share-button{display:inline-flex;align-items:center;justify-content:center;gap:.45rem;max-width:100%;min-height:44px;padding:.5rem .75rem;background:transparent;color:var(--yb-d-accent);border:1px solid var(--yb-d-border);border-radius:9px;font:600 .8rem/1.3 system-ui,sans-serif;cursor:pointer;white-space:normal}
        #main-content .yb-reading .yb-share-symbol{font-size:1.1rem;line-height:1}
        #main-content .yb-reading .yb-share-status{display:block;font-size:.8rem;color:var(--yb-d-muted);overflow-wrap:anywhere}
        #main-content .yb-reading .yb-share-status:empty{margin:0;height:0}
        #main-content .yb-reading a{color:var(--yb-d-accent);text-decoration:none;overflow-wrap:anywhere;transition:background-color .16s,border-color .16s;box-shadow:none}
        #main-content .yb-reading a::before{content:none}
        #main-content .yb-reading :is(a,button):focus-visible{outline:2px solid var(--yb-d-accent);outline-offset:3px}
        #main-content .yb-reading :is(a,button):hover{border-color:var(--yb-d-accent)}
        #main-content .yb-reading .yb-route-card{background:var(--yb-d-tint);border:1px solid var(--yb-d-border);border-radius:11px;padding:1rem;margin-bottom:1rem}
        #main-content .yb-reading .yb-discovery-label{display:block;font:650 .72rem/1.4 system-ui,sans-serif;letter-spacing:.075em;text-transform:uppercase;color:var(--yb-d-muted);margin:0 0 .3rem}
        #main-content .yb-reading .yb-route-title{font-weight:650;color:var(--yb-d-ink)}
        #main-content .yb-reading .yb-route-progress{display:flex;gap:4px;margin:.75rem 0 .5rem}
        #main-content .yb-reading .yb-route-progress span{flex:1;height:5px;border-radius:8px;background:var(--yb-d-border)}
        #main-content .yb-reading .yb-route-progress .yb-route-filled{background:var(--yb-d-accent)}
        #main-content .yb-reading .yb-route-actions{display:flex;align-items:center;justify-content:space-between;gap:.3rem 1rem;flex-wrap:wrap}
        #main-content .yb-reading .yb-next-link{flex:1 1 220px;display:block;padding:.55rem 0;font-size:.95rem;font-weight:650;min-height:44px}
        #main-content .yb-reading .yb-all-paths,#main-content .yb-reading .yb-graph-link{display:inline-flex;align-items:center;min-height:44px;font-size:.83rem;font-weight:650;text-decoration:underline;text-underline-offset:3px}
        #main-content .yb-reading .yb-all-paths::after,#main-content .yb-reading .yb-graph-link::after,#main-content .yb-reading .yb-next-link::after{content:' →';margin-left:.2rem}
        #main-content .yb-reading .yb-explore-group{display:grid;gap:1rem;margin-bottom:1.25rem}
        #main-content .yb-reading .yb-question-link{display:block;padding:.9rem 2.5rem .9rem 1rem;position:relative;border:1px solid var(--yb-d-border);border-left:3px solid var(--yb-d-accent);border-radius:9px;background:var(--yb-d-card);font:600 1.04rem/1.45 'Source Serif 4',Georgia,serif;color:var(--yb-d-ink)}
        #main-content .yb-reading .yb-question-link::after{content:'→';position:absolute;right:1rem;top:50%;transform:translateY(-50%);color:var(--yb-d-accent);font:600 1.1rem/1 system-ui}
        #main-content .yb-reading .yb-chips{display:flex;flex-wrap:wrap;gap:.4rem}
        #main-content .yb-reading .yb-chip{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:.4rem .85rem;border:1px solid var(--yb-d-border);border-radius:999px;background:var(--yb-d-card);font-size:.83rem;font-weight:600}
        #main-content .yb-reading .yb-chip:hover,#main-content .yb-reading .yb-question-link:hover,#main-content .yb-reading .yb-related-card:hover{background:var(--yb-d-hover)}
        #main-content .yb-reading .yb-related-group + .yb-related-group{margin-top:1rem}
        #main-content .yb-reading-links[data-yb-integrated="true"]{display:none!important}
        #main-content .yb-reading .yb-related-heading{font:650 1.05rem/1.4 system-ui,sans-serif;margin:0 0 .65rem}
        #main-content .yb-reading .yb-related-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,185px),1fr));gap:.65rem}
        #main-content .yb-reading .yb-related-card{display:flex;flex-direction:column;gap:.4rem;padding:.85rem;min-height:100%;position:relative;background:var(--yb-d-card);border:1px solid var(--yb-d-border);border-radius:10px;color:var(--yb-d-ink)}
        #main-content .yb-reading .yb-related-section{color:var(--yb-d-accent);font-size:.72rem;font-weight:650;letter-spacing:.04em}
        #main-content .yb-reading .yb-related-title{font:600 .98rem/1.4 'Source Serif 4',Georgia,serif}
        #main-content .yb-reading .yb-connection-reason{display:block;margin-top:auto;font:400 .75rem/1.4 system-ui,sans-serif;color:var(--yb-d-muted)}
        #main-content .yb-reading .yb-related-card::after{content:'↗';align-self:flex-end;color:var(--yb-d-accent);font:600 .95rem/1 system-ui}
        #main-content .yb-reading .yb-graph-link{margin-top:.45rem}
        html[data-yb-color] #main-content .yb-reading a{color:var(--yb-d-accent)!important;text-decoration:none}
        html[data-yb-color] #main-content .yb-reading :is(.yb-question-link,.yb-related-card){color:var(--yb-d-ink)!important}
        html[data-yb-color] #main-content .yb-reading :is(.yb-all-paths,.yb-graph-link){text-decoration:underline}
        #main-content .yb-reading .yb-subscribe-invite{display:flex;align-items:center;justify-content:space-between;gap:.75rem;flex-wrap:wrap;margin-top:1.25rem;padding-top:1rem;border-top:1px solid var(--yb-d-border)}
        #main-content .yb-reading .yb-subscribe-copy{display:grid;gap:.1rem;color:var(--yb-d-ink)}
        #main-content .yb-reading .yb-subscribe-copy span{font-size:.83rem;color:var(--yb-d-muted)}
        #main-content .yb-reading .yb-subscribe-link{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:.5rem .85rem;border:1px solid var(--yb-d-accent);border-radius:8px;background:var(--yb-d-card);font-weight:650;font-size:.83rem}
        #main-content .yb-reading .yb-subscribe-link::after{content:' →';margin-left:.35rem}
        #main-content .yb-reading .yb-subscribe-link:hover{background:var(--yb-d-hover)}
        @media(max-width:480px){
          #main-content .yb-reading .yb-subscribe-link{width:100%}
          #main-content .yb-reading{width:calc(100% - 1.25rem);margin:2rem auto 1.5rem}
          #main-content .yb-reading .yb-related-grid{grid-template-columns:1fr}
          #main-content .yb-reading .yb-related-card{padding:.8rem 2.15rem .8rem .85rem}
          #main-content .yb-reading .yb-related-card::after{position:absolute;right:.85rem;top:1rem}
        }
        @media(prefers-reduced-motion:reduce){#main-content .yb-reading a{transition:none}}
        @media print{#main-content .yb-reading{display:none!important}}
      `;
      document.head.append(style);
      const footer=main.querySelector('footer');
      if(footer && footer.parentElement===main) footer.before(block);
      else main.append(block);
      for(const group of editorialGroups)group.source.dataset.ybIntegrated='true';
    }
    // Panel state is already addressed by the atlas URL.
    if(current.path.endsWith('/kuran-ilimleri-atlasi.html')) return;
    const range=()=>document.documentElement.scrollHeight-innerHeight;
    const target=location.hash.match(/^#yb-read-(\d{1,5})$/);
    if(target && Number(target[1])===10000){
      history.replaceState(history.state,'',location.pathname+location.search);
      window.scrollTo(0,0);
    }
    if(target && Number(target[1])<10000){
      await document.fonts.ready;
      requestAnimationFrame(()=>window.scrollTo(0,Math.max(0,range())*Number(target[1])/10000));
    }
    let timer, moved=false;
    function save(){
      if(!moved || range()<300) return;
      moved=false;
      try{
        if(localStorage.getItem(pref)!=='yes') return;
        const ratio=Math.min(1,Math.max(0,scrollY/range()));
        if(ratio===1){
          if(JSON.parse(localStorage.getItem(bookmark)||'null')?.path===current.path) localStorage.removeItem(bookmark);
          return;
        }
        if(ratio>=.02) localStorage.setItem(bookmark,JSON.stringify({path:current.path,ratio}));
      }catch{}
    }
    window.addEventListener('scroll',()=>{moved=true;clearTimeout(timer);timer=setTimeout(save,400)},{passive:true});
    window.addEventListener('pagehide',()=>{clearTimeout(timer);save()});
  }
  function start(){init().catch(e=>console.warn('Reading tools unavailable',e.message))}
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start);
  else start();
})();

