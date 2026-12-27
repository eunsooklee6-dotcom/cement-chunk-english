// ============================================================
// 시멘트 & 청크 영어 학습 앱 - 커리큘럼 데이터 (DAY 1 ~ DAY 28)
// 핵심 이론: 고빈도 기능어(시멘트) + 실전 청크(조립식 패널) 선학습
// ============================================================

const curriculumData = [
  {
    day: 1,
    week: 1,
    title: "이유와 양보의 연결",
    subtitle: "원인과 반전을 자연스럽게 잇는 핵심 시멘트",
    cementWords: ["because", "although", "unless"],
    cementDetails: [
      { word: "because", role: "이유 (~때문에)", tip: "뒤에 반드시 '주어 + 동사' 문장이 옵니다." },
      { word: "although", role: "양보 (~에도 불구하고)", tip: "although와 but은 한 문장에 절대 함께 쓰지 않아요!" },
      { word: "unless", role: "부정 조건 (~하지 않으면)", tip: "if ... not을 한 단어로 줄인 강력한 기능어입니다." }
    ],
    chunks: [
      {
        en: "only to realize",
        ko: "결국 ~라는 걸 깨닫고",
        example: "I rushed out only to realize I forgot my wallet."
      },
      {
        en: "as long as",
        ko: "~하기만 하면",
        example: "You can go as long as you finish your homework."
      },
      {
        en: "end up",
        ko: "결국 ~하게 되다",
        example: "We ended up ordering pizza because it was too late to cook."
      },
      {
        en: "make it on time",
        ko: "제시간에 도착하다",
        example: "Unless we leave right now, we won't make it on time."
      }
    ],
    quizzes: [
      {
        ko: "비가 많이 왔지만 나는 산책을 나갔다.",
        sentence: "______ it was raining heavily, I went out for a walk.",
        answer: "although",
        options: ["because", "although", "unless", "instead of"],
        tip: "although와 but은 한 문장에 같이 쓰지 마세요!"
      },
      {
        ko: "미리 예약하지 않으면 주말엔 만석이에요.",
        sentence: "______ you book in advance, it's fully booked on weekends.",
        answer: "unless",
        options: ["although", "because", "unless", "so"],
        tip: "~하지 않으면 = unless (if ~ not)"
      },
      {
        ko: "지하철이 연착되었기 때문에 회의에 늦었다.",
        sentence: "I was late for the meeting ______ the subway was delayed.",
        answer: "because",
        options: ["unless", "although", "because", "while"],
        tip: "명확한 이유(주어+동사)를 붙일 때는 because를 사용합니다."
      },
      {
        ko: "지금 출발하지 않으면 기차를 놓칠 거야.",
        sentence: "We will miss the train ______ we leave right now.",
        answer: "unless",
        options: ["because", "although", "unless", "as long as"],
        tip: "조건의 부정(~하지 않으면)은 unless 하나로 깔끔하게 연결됩니다."
      },
      {
        ko: "몸이 조금 피곤했지만 그 영화를 끝까지 봤다.",
        sentence: "______ I felt a bit tired, I watched the movie until the end.",
        answer: "although",
        options: ["although", "because", "unless", "until"],
        tip: "앞뒤 내용이 서로 반대될 때는 양보 기능어 although를 씁니다."
      }
    ],
    parallelText: [
      {
        en: "Although it was raining heavily, I decided to walk to the bakery.",
        ko: "비가 많이 내렸지만, 나는 빵집까지 걸어가기로 했다."
      },
      {
        en: "I wanted to buy fresh sourdough bread because my friend was coming over for brunch.",
        ko: "친구가 브런치를 먹으러 오기로 했기 때문에 갓 구운 사워도우 빵을 사고 싶었다."
      },
      {
        en: "When I got there, I reached into my pocket only to realize I had left my wallet at home.",
        ko: "거기에 도착해 주머니에 손을 넣었다가, 지갑을 집에 두고 왔다는 걸 깨달았다."
      },
      {
        en: "The baker smiled and said I could pay with my phone as long as I had the mobile app.",
        ko: "제빵사 분이 미소 지으며 모바일 앱만 있으면 휴대폰으로 결제할 수 있다고 말해 주었다."
      },
      {
        en: "Although my shoes were completely wet, I ended up walking home with warm bread and a big smile.",
        ko: "신발은 완전히 젖었지만, 결국 따뜻한 빵과 환한 미소를 안고 집으로 걸어 돌아왔다."
      }
    ],
    writing: {
      swap: [
        "I need to leave early because my flight lands at 3.",
        "Although I haven't finished the work, I'll go home.",
        "We can go out as long as the rain stops."
      ],
      fill: [
        "I drank warm tea this morning because",
        "Although I was tired yesterday,",
        "I opened the door only to realize"
      ]
    }
  },
  {
    day: 2,
    week: 1,
    title: "대조와 선택의 연결",
    subtitle: "두 상황을 비교하고 대안을 제시하는 시멘트",
    cementWords: ["while", "instead of", "whereas"],
    cementDetails: [
      { word: "while", role: "대조/동시 (~인 반면에 / ~하는 동안)", tip: "두 사람의 취향이나 상황을 부드럽게 대비할 때 최고입니다." },
      { word: "instead of", role: "대체 (~하는 대신에)", tip: "뒤에 명사나 동명사(-ing)가 바로 이어집니다." },
      { word: "whereas", role: "명확한 대조 (~인 반면에)", tip: "while보다 조금 더 또렷하게 차이를 비교할 때 사용해요." }
    ],
    chunks: [
      {
        en: "make sure to",
        ko: "반드시 ~하도록 하다",
        example: "Make sure to stretch before you start running."
      },
      {
        en: "turns out that",
        ko: "알고 보니 ~이다",
        example: "It turns out that drinking water helps me focus better."
      },
      {
        en: "rather than",
        ko: "~하기보다는 차라리",
        example: "I prefer walking rather than taking a crowded bus."
      },
      {
        en: "in case of",
        ko: "~할 경우를 대비해",
        example: "Keep an umbrella in your bag in case of sudden rain."
      }
    ],
    quizzes: [
      {
        ko: "커피를 마시는 대신에 따뜻한 허브티를 골랐다.",
        sentence: "______ drinking coffee, I chose warm herbal tea.",
        answer: "instead of",
        options: ["while", "instead of", "whereas", "because"],
        tip: "전치사구 instead of 뒤에는 동사원형이 아닌 -ing(동명사)나 명사가 옵니다."
      },
      {
        ko: "나는 아침형 인간인 반면에, 내 동생은 올빼미형이다.",
        sentence: "I am a morning person, ______ my brother stays up late.",
        answer: "while",
        options: ["instead of", "unless", "while", "because"],
        tip: "두 대상을 자연스럽게 대조할 때 while을 씁니다."
      },
      {
        ko: "서울은 겨울에 매우 추운 반면에, 제주는 비교적 온화하다.",
        sentence: "Seoul gets very cold in winter, ______ Jeju stays relatively mild.",
        answer: "whereas",
        options: ["instead of", "whereas", "unless", "only to"],
        tip: "객관적인 사실을 뚜렷하게 대조할 때 whereas가 잘 어울립니다."
      },
      {
        ko: "엘리베이터를 타는 대신에 계단으로 올라갔다.",
        sentence: "I took the stairs ______ taking the elevator.",
        answer: "instead of",
        options: ["while", "although", "whereas", "instead of"],
        tip: "'~하는 대신에' = instead of + -ing!"
      },
      {
        ko: "내가 저녁을 요리하는 동안, 그는 설거지를 했다.",
        sentence: "______ I was cooking dinner, he washed the dishes.",
        answer: "while",
        options: ["while", "instead of", "unless", "whereas"],
        tip: "두 동작이 동시에 일어날 때도 while을 사용합니다."
      }
    ],
    parallelText: [
      {
        en: "Instead of scrolling through my phone at night, I tried reading a paper book for twenty minutes.",
        ko: "밤에 휴대폰을 스크롤하는 대신에, 20분 동안 종이책을 읽어 보기로 했다."
      },
      {
        en: "While my friends love watching late-night dramas, I realized my eyes get tired very quickly.",
        ko: "친구들은 심야 드라마 보는 걸 좋아하는 반면에, 나는 눈이 금방 피로해진다는 걸 깨달았다."
      },
      {
        en: "It turns out that quiet reading helps me fall asleep much faster than screen time.",
        ko: "알고 보니 조용히 독서하는 것이 화면을 보는 것보다 훨씬 빨리 잠들게 도와주었다."
      },
      {
        en: "I also make sure to leave my phone outside the bedroom rather than next to my pillow.",
        ko: "또한 휴대폰을 베개 옆이 아니라 침실 밖에 두도록 꼭 신경 쓴다."
      },
      {
        en: "Whereas I used to wake up exhausted every morning, I now feel refreshed before my alarm rings.",
        ko: "예전에는 매일 아침 지친 상태로 일어났던 반면에, 이제는 알람이 울리기도 전에 개운하게 눈이 떠진다."
      }
    ],
    writing: {
      swap: [
        "I walked to work instead of taking the subway.",
        "While she prefers sweet snacks, I like salty ones.",
        "Make sure to save your file before closing the laptop."
      ],
      fill: [
        "Today I chose to rest instead of",
        "While many people enjoy busy cities,",
        "It turns out that"
      ]
    }
  },
  {
    day: 3,
    week: 1,
    title: "시간과 흐름의 연결",
    subtitle: "사건의 순서와 타이밍을 잡아주는 시멘트",
    cementWords: ["until", "as soon as", "whenever"],
    cementDetails: [
      { word: "until", role: "지속 (~할 때까지)", tip: "어떤 상태나 행동이 특정 시점까지 계속 이어질 때 씁니다." },
      { word: "as soon as", role: "즉시 (~하자마자)", tip: "앞 사건 직후 바로 다음 행동이 이어질 때 사용합니다." },
      { word: "whenever", role: "반복 (~할 때마다)", tip: "매번 반복되는 습관이나 반응을 말할 때 딱 맞습니다." }
    ],
    chunks: [
      {
        en: "by the time",
        ko: "~할 때쯤에는",
        example: "By the time we arrived at the cafe, all the window seats were taken."
      },
      {
        en: "get used to",
        ko: "~에 익숙해지다",
        example: "It took a few weeks to get used to the new schedule."
      },
      {
        en: "it takes time to",
        ko: "~하는 데 시간이 걸리다",
        example: "It takes time to build a solid daily habit."
      },
      {
        en: "no matter what",
        ko: "무슨 일이 있어도",
        example: "I study English for ten minutes every day, no matter what."
      }
    ],
    quizzes: [
      {
        ko: "집에 도착하자마자 시원한 물부터 마셨다.",
        sentence: "______ I got home, I drank a glass of cold water.",
        answer: "as soon as",
        options: ["until", "as soon as", "whenever", "although"],
        tip: "'~하자마자' = as soon as! 시간의 즉각적인 연결입니다."
      },
      {
        ko: "비가 그칠 때까지 카페에서 기다렸다.",
        sentence: "I waited at the cafe ______ the rain stopped.",
        answer: "until",
        options: ["whenever", "as soon as", "until", "unless"],
        tip: "기다림처럼 상태가 쭉 이어질 때는 until을 사용합니다."
      },
      {
        ko: "이 노래를 들을 때마다 지난여름 여행이 떠오른다.",
        sentence: "______ I hear this song, I remember last summer's trip.",
        answer: "whenever",
        options: ["until", "whenever", "because", "instead of"],
        tip: "반복되는 계기('~할 때마다')에는 whenever를 씁니다."
      },
      {
        ko: "완전히 이해할 때까지 천천히 다시 읽어 보세요.",
        sentence: "Read it again slowly ______ you understand it completely.",
        answer: "until",
        options: ["as soon as", "until", "whenever", "while"],
        tip: "목표 시점까지 계속 이어지는 행동에는 until!"
      },
      {
        ko: "결과가 나오자마자 바로 연락드릴게요.",
        sentence: "I will call you ______ the results come out.",
        answer: "as soon as",
        options: ["until", "although", "as soon as", "whereas"],
        tip: "미래의 일이라도 as soon as 뒤에는 현재시제(come)를 씁니다."
      }
    ],
    parallelText: [
      {
        en: "Whenever I start learning a new skill, I feel excited for the first three days.",
        ko: "새로운 기술을 배우기 시작할 때마다, 처음 사흘 동안은 설레는 기분이 든다."
      },
      {
        en: "However, by the time the second week begins, it is easy to lose momentum.",
        ko: "하지만 둘째 주가 시작될 때쯤에는 추진력을 잃기 쉽다."
      },
      {
        en: "It takes time to get used to a daily routine, so I decided not to rush.",
        ko: "매일의 루틴에 익숙해지는 데는 시간이 걸리므로, 서두르지 않기로 했다."
      },
      {
        en: "As soon as I finish my morning coffee, I open my English app for just ten minutes.",
        ko: "아침 커피를 마시자마자 딱 10분 동안 영어 앱을 연다."
      },
      {
        en: "I plan to keep this small habit until speaking English feels completely natural, no matter what.",
        ko: "무슨 일이 있어도 영어 말하기가 완전히 자연스럽게 느껴질 때까지 이 작은 습관을 이어갈 계획이다."
      }
    ],
    writing: {
      swap: [
        "As soon as the meeting ended, I went out for lunch.",
        "I stayed at the library until it closed at 9.",
        "Whenever I feel stressed, I go for a short walk."
      ],
      fill: [
        "As soon as I wake up in the morning,",
        "Whenever I listen to English,",
        "It takes time to"
      ]
    }
  }
];

// 28일 전체 로드맵 메타데이터 (DAY 1~3은 학습 가능, DAY 4~28은 확장 슬롯)
const curriculumRoadmap = [
  { day: 1, week: 1, title: "이유와 양보의 연결", cementPreview: "because · although · unless" },
  { day: 2, week: 1, title: "대조와 선택의 연결", cementPreview: "while · instead of · whereas" },
  { day: 3, week: 1, title: "시간과 흐름의 연결", cementPreview: "until · as soon as · whenever" },
  { day: 4, week: 1, title: "목적과 결과의 연결", cementPreview: "so that · therefore · in order to" },
  { day: 5, week: 1, title: "조건과 가정의 연결", cementPreview: "even if · provided that · otherwise" },
  { day: 6, week: 1, title: "추가와 강조의 연결", cementPreview: "besides · moreover · in fact" },
  { day: 7, week: 1, title: "1주차 실전 복습 & 종합 조립", cementPreview: "Week 1 Review" },

  { day: 8, week: 2, title: "전치사로 공간 그리기", cementPreview: "across · through · beyond" },
  { day: 9, week: 2, title: "전치사로 기준 잡기", cementPreview: "according to · despite · due to" },
  { day: 10, week: 2, title: "관계사로 문장 길게 늘이기", cementPreview: "which · where · what" },
  { day: 11, week: 2, title: "원인과 영향 표현하기", cementPreview: "since · as a result · lead to" },
  { day: 12, week: 2, title: "비교와 정도 조절하기", cementPreview: "as ~ as · far more · barely" },
  { day: 13, week: 2, title: "예외와 한계 짚어내기", cementPreview: "except for · apart from · at least" },
  { day: 14, week: 2, title: "2주차 실전 복습 & 종합 조립", cementPreview: "Week 2 Review" },

  { day: 15, week: 3, title: "부드러운 요청과 제안", cementPreview: "would rather · might as well" },
  { day: 16, week: 3, title: "추측과 확신의 강도 조절", cementPreview: "must have · might be · bound to" },
  { day: 17, week: 3, title: "의견 제시와 전환", cementPreview: "on the other hand · after all" },
  { day: 18, week: 3, title: "경험과 습관의 뉘앙스", cementPreview: "used to · tend to · happen to" },
  { day: 19, week: 3, title: "상황 요약과 핵심 정리", cementPreview: "in short · overall · basically" },
  { day: 20, week: 3, title: "감정과 태도의 연결", cementPreview: "fortunately · honestly · surprisingly" },
  { day: 21, week: 3, title: "3주차 실전 복습 & 종합 조립", cementPreview: "Week 3 Review" },

  { day: 22, week: 4, title: "스토리텔링 시간 전환", cementPreview: "meanwhile · eventually · right after" },
  { day: 23, week: 4, title: "문제 해결과 대안 제시", cementPreview: "in that case · regardless of" },
  { day: 24, week: 4, title: "비즈니스·일상 설득 문장", cementPreview: "as far as · in terms of" },
  { day: 25, week: 4, title: "뉘앙스 살리는 강조 구문", cementPreview: "not only ~ but also · it is ~ that" },
  { day: 26, week: 4, title: "자연스러운 대화 이어가기", cementPreview: "speaking of · by the way · come to think of it" },
  { day: 27, week: 4, title: "긴 문장 호흡 조절하기", cementPreview: "whether ~ or · no matter how" },
  { day: 28, week: 4, title: "28일 완성 파이널 챌린지", cementPreview: "Final Master Review" }
];
