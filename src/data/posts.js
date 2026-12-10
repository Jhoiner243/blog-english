// Entradas del blog. Para editar un post, cambia el texto de este archivo:
// cada párrafo es una cadena dentro de "body". No hace falta tocar los componentes.

export const author = {
  name: 'Jhoiner Martinez',
  program: 'Análisis y desarrollo de software',
  ficha: '3389049',
  instructor: 'Christian Vesga',
  evidence: 'GA4-240202501-AA1-EV03',
}

export const posts = [
  {
    id: 'family',
    title: 'Welcome! My family and me',
    topic: 'Family',
    date: '2026-12-01',
    emoji: '🏠',
    summary:
      'The first post of this blog: who I am, why I write in English and what my family means to me.',
    body: [
      "Hello, and welcome to my blog. My name is Jhoiner and I am studying Analysis and Development of Software at SENA. I started this blog for two reasons: to practise my English every week and to keep a record of what I am learning.",
      "Family is very important to me. We are a small and united family, and we try to spend time together every week. We usually share a meal, talk about our days and help each other with problems. When I am worried about an exam or a project, my family listens to me and gives me good advice.",
      "I have also learnt something from them about studying. My relatives do not know about programming, so when I explain my projects at home I have to use simple words. If they understand me, my idea is clear. If they do not, my idea is still confusing. It is a useful test.",
      "In my opinion, a good family is not a perfect family. It is a family that supports you when things are difficult.",
    ],
    vocab: [
      ['united', 'unido'],
      ['to share a meal', 'compartir una comida'],
      ['to give advice', 'dar un consejo'],
      ['to support someone', 'apoyar a alguien'],
      ['worried', 'preocupado'],
    ],
    grammar: 'Present simple for routines and habits: “We usually share a meal”.',
  },
  {
    id: 'hobbies',
    title: 'What I do in my free time',
    topic: 'Hobbies',
    date: '2026-12-02',
    emoji: '🎧',
    summary:
      'Music, sport and small side projects: the activities that help me rest and learn at the same time.',
    body: [
      "I have several interests. I love learning about new technologies, especially web and mobile applications. I also enjoy listening to music while I code, because it helps me to concentrate. On weekends I like to meet friends, play sports and watch videos about science and technology.",
      "My favourite hobby is building small projects. Last month I wrote a tiny program that reminds me of my deadlines, and this blog is now a project too. When something finally works, I feel proud and excited.",
      "Hobbies are also a way of learning without pressure. If I make a mistake in a personal project, nobody loses money and nobody is angry. I find the problem, I fix it and I remember the solution for the next time.",
      "What about you? Do you prefer indoor or outdoor activities, and why? I would like to read your answer.",
    ],
    vocab: [
      ['to concentrate', 'concentrarse'],
      ['to meet friends', 'reunirse con amigos'],
      ['proud', 'orgulloso'],
      ['excited', 'emocionado'],
      ['a mistake', 'un error'],
    ],
    grammar: 'Verbs of liking + -ing: “I enjoy listening”, “I like to meet friends”.',
  },
  {
    id: 'work',
    title: 'Working as a software developer in training',
    topic: 'Work',
    date: '2026-12-03',
    emoji: '💻',
    summary:
      'How my team organises a task, from the user story to the delivered feature, and why communication matters.',
    body: [
      "In my training programme we work in teams to build real software. My team is developing a system that helps groups organise their tasks and activities. Every person has a role: some people write code, another one reviews it, and the product owner decides what the team needs.",
      "Our process has clear steps. First, we read the user story and the acceptance criteria. Then we create a branch, we write the code and we run the tests. After that, a teammate reviews the code in a pull request. If the review is approved, we deploy the feature to a test server; if it is not approved, we fix the problems and try again.",
      "The most important lesson for me is that communication matters as much as programming. A clear message in the team chat can save hours of rework, and an ambiguous requirement can destroy a whole week.",
      "When I write a message to my team now, I try to follow four steps: the fact, the impact, the request and the deadline. It sounds mechanical, but my teammates answer faster and they ask fewer questions.",
    ],
    vocab: [
      ['a deadline', 'una fecha límite'],
      ['code review', 'revisión de código'],
      ['to deploy', 'desplegar'],
      ['a feature', 'una funcionalidad'],
      ['rework', 'reproceso'],
    ],
    grammar: 'First conditional for real possibilities: “If the review is approved, we deploy…”.',
  },
  {
    id: 'travel',
    title: 'A trip I would like to take',
    topic: 'Travel',
    date: '2026-12-04',
    emoji: '✈️',
    summary:
      'Where I would go if I could travel anywhere, and the places in Colombia that are still on my list.',
    body: [
      "If I could travel anywhere, I would visit Japan. I am interested in its culture, its food and its technology. I would walk through the busy streets of Tokyo, visit the old temples of Kyoto and take the fast train between the cities.",
      "Before travelling, I would need to save money, learn some basic phrases and plan the route carefully. I would also practise my English, because it is useful in airports, hotels and conversations with other travellers.",
      "Closer to home, Colombia has amazing places too: the Caribbean coast, the coffee region and the Andean mountains. Sometimes we dream about far countries and we forget what we have two hours away by bus.",
      "My plan is simple: one new place in Colombia every year, and one bigger trip when I finish my programme and start working.",
    ],
    vocab: [
      ['to save money', 'ahorrar dinero'],
      ['a route', 'una ruta'],
      ['a temple', 'un templo'],
      ['amazing', 'increíble'],
      ['the coast', 'la costa'],
    ],
    grammar: 'Second conditional for imaginary situations: “If I could travel, I would visit…”.',
  },
  {
    id: 'news',
    title: 'El Niño, water and electricity in Colombia',
    topic: 'Current events',
    date: '2026-12-05',
    emoji: '🌡️',
    summary:
      'A current topic explained with numbers: why a climate pattern in the Pacific Ocean affects our energy bills.',
    body: [
      "One topic in the news this season is the possible arrival of El Niño between 2026 and 2027. El Niño is a climate pattern that warms the surface of the Pacific Ocean and, in Colombia, it can bring less rain and higher temperatures.",
      "This matters for energy because a large part of our electricity comes from hydroelectric plants, and those plants depend on the water stored in the reservoirs. In a statement on 12 November 2026, the Ministry of Mines and Energy reported that the reservoirs were at about 74.71 %, while the goal was to stay above 80 %.",
      "The situation is not a catastrophe, but it is a warning. When there is less water, the country produces more electricity with gas and other fuels, and that is more expensive for everybody.",
      "What can we do? We can use electricity carefully, turn off the devices we are not using and follow information from official sources. Small actions are not enough alone, but they are important when millions of people do them together.",
    ],
    vocab: [
      ['a drought', 'una sequía'],
      ['a reservoir', 'un embalse'],
      ['hydroelectric', 'hidroeléctrico'],
      ['to warm', 'calentar'],
      ['to save energy', 'ahorrar energía'],
    ],
    grammar: 'Reporting a source: “The ministry reported that the reservoirs were at…”.',
    source:
      'Ministerio de Minas y Energía (2026, 12 de noviembre), reservoir levels, as reported in the press.',
  },
  {
    id: 'media',
    title: 'How to read the news without being fooled',
    topic: 'Critical thinking and media literacy',
    required: true,
    date: '2026-12-06',
    emoji: '🧠',
    summary:
      'Five questions I ask myself before believing or sharing a message on social media.',
    body: [
      "Every day we receive hundreds of messages on social networks. Some are true, some are only partly true and some are completely false. Critical thinking means asking questions before we believe something. Media literacy means understanding how a media message was made and why somebody made it.",
      "The five questions below take me about two minutes, and they have saved me from sharing false information more than once.",
    ],
    list: {
      type: 'ol',
      title: 'Five questions I ask before I share',
      items: [
        '**Who wrote it?** Is the author or the organisation real and easy to find?',
        '**What is the source?** Does the text give data, dates and links, or only opinions?',
        '**Is it recent?** An old article looks new when somebody shares it again.',
        '**Do other sources say the same?** If only one page tells the story, I am careful.',
        '**How do I feel?** If a headline makes me very angry or scared, I stop and check, because strong emotions make us share too fast.',
      ],
    },
    after: [
      "For example, when I read about El Niño, I compared a news article with the official statement of the ministry. The numbers were the same, so I felt confident about them. If they had been different, I would have used the official source.",
      "In my opinion, nobody is too intelligent to be fooled. The best protection is not intelligence; it is a habit: stop, check, then share.",
    ],
    vocab: [
      ['fake news', 'noticias falsas'],
      ['a source', 'una fuente'],
      ['reliable', 'confiable'],
      ['a headline', 'un titular'],
      ['evidence', 'evidencia'],
    ],
    grammar: 'Third conditional: “If they had been different, I would have used the official source”.',
  },
  {
    id: 'crime',
    title: 'What is the purpose of a punishment?',
    topic: 'Crime and punishment',
    required: true,
    date: '2026-12-07',
    emoji: '⚖️',
    summary:
      'Deterrence, retribution and rehabilitation: three answers to an old question, and what they mean online.',
    body: [
      "When somebody commits a crime, society responds with a punishment: a fine, community service or prison. But why do we punish? People usually give three main reasons.",
    ],
    list: {
      type: 'ul',
      title: 'Three purposes of punishment',
      items: [
        '**Deterrence:** the punishment should make people afraid of committing the crime.',
        '**Retribution:** the offender should pay for the harm caused to the victim.',
        '**Rehabilitation:** the person should learn, change and return to society as a better citizen.',
      ],
    },
    after: [
      "I believe the three ideas are important, but rehabilitation is the most useful in the long term. If a person leaves prison without education and without a job, it is easy to return to crime. If that person learns a profession, the whole community benefits.",
      "This also applies to the digital world. Cybercrimes such as stealing passwords or sharing private photos cause real harm, although the victim is behind a screen. A fair system should protect the victims, punish the offence and also teach people to use technology responsibly.",
      "What do you think? Should a first-time offender go to prison, or is community service better? There is no easy answer, but a respectful discussion helps us to understand the problem.",
    ],
    vocab: [
      ['a crime', 'un delito'],
      ['a victim', 'una víctima'],
      ['a fine', 'una multa'],
      ['community service', 'trabajo comunitario'],
      ['an offender', 'un infractor'],
    ],
    grammar: 'Modal verbs for obligation and opinion: “A fair system should protect the victims”.',
  },
]
