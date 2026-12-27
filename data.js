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
  },
  {
    day: 4,
    week: 1,
    title: "시간의 앞뒤와 직전 표현",
    subtitle: "이미 일어난 일과 막 시작할 일을 잇는 시멘트",
    cementWords: ["before", "already", "just"],
    cementDetails: [
      { word: "before", role: "선후 (~하기 전에)", tip: "뒤에 '주어 + 동사'나 동명사(-ing)를 붙여 사건의 순서를 잡습니다." },
      { word: "already", role: "완료 (이미, 벌써)", tip: "예상보다 빨리 끝난 일을 강조할 때 동사 앞이나 문장 끝에 둡니다." },
      { word: "just", role: "직후/막 (방금, 막)", tip: "방금 끝낸 일이나 바로 지금 하려는 행동에 생동감을 더해 줍니다." }
    ],
    chunks: [
      {
        en: "I'm about to",
        ko: "막 ~하려던 참이야",
        example: "I'm about to leave the office, so I'll call you in ten minutes."
      },
      {
        en: "before I knew it",
        ko: "어느새, 정신 차려 보니",
        example: "I started reading one chapter, and before I knew it, two hours had passed."
      },
      {
        en: "on my way to",
        ko: "~로 가는 길에",
        example: "I grabbed a warm latte on my way to the morning meeting."
      },
      {
        en: "right before",
        ko: "바로 ~ 직전에",
        example: "She sent me a quick message right before the train departed."
      }
    ],
    quizzes: [
      {
        ko: "집을 나서기 전에 창문이 닫혔는지 확인했다.",
        sentence: "I checked the windows ______ leaving the house.",
        answer: "before",
        options: ["before", "already", "until", "usually"],
        tip: "'~하기 전에'는 before 뒤에 동명사(-ing)나 문장을 붙여 씁니다."
      },
      {
        ko: "내가 도착했을 때 친구들은 이미 저녁을 주문한 뒤였다.",
        sentence: "When I arrived, my friends had ______ ordered dinner.",
        answer: "already",
        options: ["before", "already", "just", "until"],
        tip: "예상보다 먼저 완료된 상황에는 already(이미, 벌써)를 사용합니다."
      },
      {
        ko: "방금 이메일을 보냈으니 잠시 후에 확인해 보세요.",
        sentence: "I ______ sent the email, so please check your inbox in a moment.",
        answer: "just",
        options: ["until", "before", "just", "usually"],
        tip: "'방금 막 ~했다'는 동사 앞에 just를 붙여 자연스럽게 표현합니다."
      },
      {
        ko: "비행기가 이륙하기 바로 직전에 안전벨트를 맸다.",
        sentence: "I fastened my seatbelt right ______ the plane took off.",
        answer: "before",
        options: ["already", "before", "just", "until"],
        tip: "right before = '바로 ~ 직전에'로 덩어리째 익혀두면 편해요."
      },
      {
        ko: "커피를 마시려던 참인데 벌써 9시가 되었네.",
        sentence: "I'm about to drink my coffee, and it is ______ nine o'clock.",
        answer: "already",
        options: ["before", "until", "already", "hardly ever"],
        tip: "시간이 벌써 이렇게 되었다고 느낄 때 already를 씁니다."
      }
    ],
    parallelText: [
      {
        en: "I'm about to head out for my morning walk, and the street is already bright with sunlight.",
        ko: "막 아침 산책을 나가려던 참인데, 거리는 벌써 햇살로 환하다."
      },
      {
        en: "I just finished a quick cup of water before putting on my sneakers.",
        ko: "운동화를 신기 전에 방금 물 한 잔을 가볍게 마셨다."
      },
      {
        en: "On my way to the park, I bumped into my neighbor who had already walked two laps.",
        ko: "공원으로 가는 길에, 이미 두 바퀴를 돌고 온 이웃과 마주쳤다."
      },
      {
        en: "We started chatting about our favorite podcasts, and before I knew it, thirty minutes had flown by.",
        ko: "좋아하는 팟캐스트 이야기를 나누기 시작했는데, 어느새 30분이 훌쩍 지나 있었다."
      },
      {
        en: "Right before saying goodbye, we promised to meet again earlier tomorrow morning.",
        ko: "작별 인사를 나누기 바로 직전에, 내일 아침에는 조금 더 일찍 다시 만나기로 약속했다."
      }
    ],
    writing: {
      swap: [
        "I'm about to cook dinner because I'm starving.",
        "She had already finished the report before the deadline.",
        "I started watching short clips, and before I knew it, it was midnight."
      ],
      fill: [
        "Right now, I'm about to",
        "Before I go to bed tonight,",
        "I was enjoying the moment, and before I knew it,"
      ]
    }
  },
  {
    day: 5,
    week: 1,
    title: "시간 소요와 지속의 연결",
    subtitle: "얼마나 걸리고 언제까지 이어지는지 말하는 시멘트",
    cementWords: ["until", "still", "yet"],
    cementDetails: [
      { word: "until", role: "지속 (~할 때까지)", tip: "어떤 상태나 행동이 특정 시점까지 계속 이어질 때 사용합니다." },
      { word: "still", role: "계속 (여전히, 아직도)", tip: "예전부터 이어진 상태가 지금도 변함없이 계속될 때 씁니다." },
      { word: "yet", role: "미완료 (아직 ~않다)", tip: "부정문이나 의문문 끝에 붙여 '아직 안 끝났음'을 표현합니다." }
    ],
    chunks: [
      {
        en: "it takes ~ to",
        ko: "~하는 데 [시간/노력]이 걸리다",
        example: "It takes ten minutes to walk from my home to the subway station."
      },
      {
        en: "for a while",
        ko: "잠시 동안, 한동안",
        example: "Let's sit by the window and rest for a while."
      },
      {
        en: "so far",
        ko: "지금까지는",
        example: "So far, this week's English routine has been really enjoyable."
      },
      {
        en: "take a break",
        ko: "잠시 쉬다",
        example: "You've been studying for two hours, so you should take a break."
      }
    ],
    quizzes: [
      {
        ko: "날씨가 맑아질 때까지 실내에서 기다리기로 했다.",
        sentence: "We decided to wait indoors ______ the weather clears up.",
        answer: "until",
        options: ["until", "still", "yet", "already"],
        tip: "특정 시점까지 행동이 계속 이어질 때는 until을 사용합니다."
      },
      {
        ko: "벌써 밤 11시인데 그는 여전히 책상 앞에서 공부하고 있다.",
        sentence: "It's already 11 p.m., and he is ______ studying at his desk.",
        answer: "still",
        options: ["yet", "still", "until", "before"],
        tip: "'여전히, 아직도' 진행 중임을 강조할 때는 still을 씁니다."
      },
      {
        ko: "아직 점심을 못 먹어서 배가 조금 고파요.",
        sentence: "I haven't eaten lunch ______, so I'm a little hungry.",
        answer: "yet",
        options: ["still", "until", "yet", "already"],
        tip: "부정문(haven't) 끝에서 '아직 ~하지 않았다'는 yet이 담당합니다."
      },
      {
        ko: "점심을 다 먹을 때까지 휴대폰을 보지 않기로 했다.",
        sentence: "I decided not to check my phone ______ I finish lunch.",
        answer: "until",
        options: ["yet", "still", "already", "until"],
        tip: "~할 때까지(계속 유지) = until!"
      },
      {
        ko: "그 영화 벌써 봤어? 아니면 아직 안 봤어?",
        sentence: "Have you watched that movie ______, or are you saving it for the weekend?",
        answer: "yet",
        options: ["until", "yet", "still", "just"],
        tip: "의문문 끝의 yet은 '벌써/아직 ~했니?'라는 자연스러운 확인 표현입니다."
      }
    ],
    parallelText: [
      {
        en: "It takes about twenty minutes to brew a good pot of tea and set up my desk.",
        ko: "좋은 차 한 주전자를 우리고 책상을 정돈하는 데 약 20분이 걸린다."
      },
      {
        en: "I haven't finished all of my tasks yet, so I plan to stay focused until noon.",
        ko: "아직 할 일을 다 끝내지 못해서, 정오까지는 집중을 유지할 계획이다."
      },
      {
        en: "Even though the morning has been busy, I still feel calm and energized.",
        ko: "아침이 바빴는데도, 나는 여전히 차분하고 활력이 넘친다."
      },
      {
        en: "It takes patience to build a new skill, so I remind myself to take a break for a while.",
        ko: "새로운 기술을 익히는 데는 인내가 필요하므로, 잠시 쉬어 가자고 스스로에게 말해 준다."
      },
      {
        en: "So far, keeping a steady pace works much better than rushing until midnight.",
        ko: "지금까지는 자정까지 무리해서 서두르는 것보다 꾸준한 속도를 지키는 편이 훨씬 잘 통한다."
      }
    ],
    writing: {
      swap: [
        "It takes fifteen minutes to drive to the grocery store.",
        "I haven't replied to her message yet.",
        "He is still practicing the piano until his mom calls him."
      ],
      fill: [
        "It takes about ten minutes to",
        "I haven't finished my goal yet, but I still",
        "I will keep practicing until"
      ]
    }
  },
  {
    day: 6,
    week: 1,
    title: "인칭 대명사와 빈도 습관",
    subtitle: "나와 우리의 일상 빈도를 생생하게 말하는 시멘트",
    cementWords: ["usually", "hardly ever", "myself"],
    cementDetails: [
      { word: "usually", role: "높은 빈도 (보통, 대개)", tip: "일반동사 앞, be동사 뒤에 두어 평소 습관을 말합니다." },
      { word: "hardly ever", role: "거의 없음 (거의 ~않다)", tip: "not 없이도 이미 부정 의미를 담고 있어 '거의 안 한다'는 뜻이 됩니다." },
      { word: "myself", role: "재귀 대명사 (나 스스로/직접)", tip: "주어(I)와 대상이 같거나 '직접 했다'고 강조할 때 씁니다. (we → ourselves)" }
    ],
    chunks: [
      {
        en: "by myself",
        ko: "혼자 힘으로, 혼자서",
        example: "I usually enjoy having quiet coffee by myself on Sunday mornings."
      },
      {
        en: "every once in a while",
        ko: "가끔씩, 이따금",
        example: "We hardly ever eat out, but we treat ourselves every once in a while."
      },
      {
        en: "used to",
        ko: "예전에는 ~하곤 했다",
        example: "I used to skip breakfast, but now I make a smoothie myself."
      },
      {
        en: "look after",
        ko: "~을 돌보다, 챙기다",
        example: "She always reminds us to look after ourselves during busy weeks."
      }
    ],
    quizzes: [
      {
        ko: "나는 보통 아침 7시에 일어나서 스트레칭을 한다.",
        sentence: "I ______ wake up at seven and stretch for five minutes.",
        answer: "usually",
        options: ["usually", "hardly ever", "myself", "yet"],
        tip: "평소 습관('보통, 대개')은 일반동사 앞에 usually를 씁니다."
      },
      {
        ko: "그는 너무 바빠서 평일에는 TV를 거의 보지 않는다.",
        sentence: "He is so busy that he ______ watches TV on weekdays.",
        answer: "hardly ever",
        options: ["usually", "already", "hardly ever", "myself"],
        tip: "hardly ever는 not을 붙이지 않고 그대로 '거의 ~하지 않는다'는 뜻입니다."
      },
      {
        ko: "도움 없이 내가 직접 그 선반을 조립했다.",
        sentence: "I assembled the bookshelf all by ______ without any help.",
        answer: "myself",
        options: ["ourselves", "myself", "usually", "hardly ever"],
        tip: "주어가 I일 때 '혼자서/직접'은 myself(by myself)를 씁니다."
      },
      {
        ko: "바쁜 날일수록 우리 스스로를 잘 챙겨야 한다.",
        sentence: "On busy days, we need to look after ______ even more.",
        answer: "ourselves",
        options: ["myself", "ourselves", "usually", "until"],
        tip: "주어가 we일 때 재귀대명사는 ourselves입니다."
      },
      {
        ko: "나는 예전에는 커피를 거의 안 마셨는데 요즘은 자주 마신다.",
        sentence: "I ______ drank coffee before, but these days I love it.",
        answer: "hardly ever",
        options: ["usually", "myself", "hardly ever", "already"],
        tip: "빈도가 거의 0에 가까울 때는 hardly ever가 가장 자연스럽습니다."
      }
    ],
    parallelText: [
      {
        en: "I usually spend Saturday mornings cleaning my room and making breakfast by myself.",
        ko: "나는 보통 토요일 아침을 방을 청소하고 혼자 아침을 만들어 먹으며 보낸다."
      },
      {
        en: "I used to order delivery food almost every weekend, so I hardly ever used my kitchen.",
        ko: "예전에는 거의 매 주말 배달 음식을 시켜 먹곤 해서 주방을 거의 쓰지 않았다."
      },
      {
        en: "Now my sister and I enjoy cooking healthy meals for ourselves and sharing recipes.",
        ko: "이제는 동생과 내가 우리 스스로를 위해 건강한 식사를 요리하고 레시피를 나누는 걸 즐긴다."
      },
      {
        en: "We hardly ever buy sugary snacks anymore, though we visit a nice bakery every once in a while.",
        ko: "우리는 이제 단 간식을 거의 사지 않지만, 가끔씩 분위기 좋은 빵집에 들르곤 한다."
      },
      {
        en: "Learning to look after myself has made my weekends feel much warmer and calmer.",
        ko: "나 스스로를 돌보는 법을 배우면서 주말이 훨씬 더 따뜻하고 차분하게 느껴진다."
      }
    ],
    writing: {
      swap: [
        "I usually listen to podcasts while walking by myself.",
        "We hardly ever go to the movies on weekday nights.",
        "I made this pasta myself, and it tastes great."
      ],
      fill: [
        "On weekends, I usually",
        "I hardly ever",
        "Every once in a while, I treat myself to"
      ]
    }
  },
  {
    day: 7,
    week: 1,
    title: "1주차 총복습 · 시간과 나만의 루틴",
    subtitle: "기능어와 핵심 청크 3대장을 한 번에 조립하는 날",
    cementWords: ["before", "already", "until", "usually"],
    cementDetails: [
      { word: "before / until", role: "시간의 경계 (~전 / ~까지)", tip: "사건의 앞뒤는 before, 상태의 지속은 until로 구분합니다." },
      { word: "already / yet", role: "완료 여부 (이미 / 아직)", tip: "긍정문 완료는 already, 부정·의문문 미완료는 yet!" },
      { word: "usually / myself", role: "습관과 주체 (보통 / 나 스스로)", tip: "내 일상을 말할 때 빈도어와 인칭·재귀대명사를 함께 묶어 보세요." }
    ],
    chunks: [
      {
        en: "I'm about to",
        ko: "막 ~하려던 참이야",
        example: "I'm about to finish my Week 1 review and celebrate."
      },
      {
        en: "it takes ~ to",
        ko: "~하는 데 [시간/노력]이 걸리다",
        example: "It takes just ten minutes a day to keep my English alive."
      },
      {
        en: "before I knew it",
        ko: "어느새, 나도 모르게",
        example: "Before I knew it, I had already completed seven full days of practice."
      },
      {
        en: "by myself",
        ko: "혼자 힘으로",
        example: "Now I can build natural English sentences by myself."
      }
    ],
    quizzes: [
      {
        ko: "어느새 내가 벌써 1주차 학습을 끝냈다니 믿기지 않는다.",
        sentence: "Before I knew it, I had ______ finished the first week.",
        answer: "already",
        options: ["already", "until", "yet", "hardly ever"],
        tip: "예상보다 빠르게 완료된 성취를 강조할 때는 already!"
      },
      {
        ko: "잠자리에 들기 전에 오늘 배운 청크를 한 번씩 소리 내어 읽는다.",
        sentence: "I read today's chunks out loud ______ going to bed.",
        answer: "before",
        options: ["until", "before", "already", "yet"],
        tip: "'~하기 전에' + 동명사(-ing) = before going to bed."
      },
      {
        ko: "자연스럽게 입에서 나올 때까지 같은 문장을 세 번 따라 말한다.",
        sentence: "I repeat the same sentence three times ______ it feels natural.",
        answer: "until",
        options: ["before", "usually", "until", "just"],
        tip: "목표 상태에 도달할 때까지 계속 이어지는 행동은 until!"
      },
      {
        ko: "나는 보통 아침에 커피를 마시면서 10분 동안 영어를 공부한다.",
        sentence: "I ______ study English for ten minutes with my morning coffee.",
        answer: "usually",
        options: ["yet", "until", "usually", "before"],
        tip: "규칙적인 일상 루틴에는 빈도어 usually가 딱 맞습니다."
      },
      {
        ko: "예전에는 혼자서 영작을 거의 못 했지만 이제는 자신감이 생겼다.",
        sentence: "I ______ wrote English sentences by myself before, but now I feel confident.",
        answer: "hardly ever",
        options: ["already", "hardly ever", "until", "yet"],
        tip: "과거에 '거의 ~하지 않았다'는 hardly ever로 자연스럽게 표현합니다."
      }
    ],
    parallelText: [
      {
        en: "I'm about to wrap up my very first week of studying English with cement words and chunks.",
        ko: "시멘트 기능어와 청크로 영어를 공부한 첫 주를 막 마무리하려던 참이다."
      },
      {
        en: "At first, I thought it takes hours to practice properly, so I usually felt overwhelmed.",
        ko: "처음에는 제대로 연습하는 데 몇 시간씩 걸린다고 생각해서 보통 부담을 느끼곤 했다."
      },
      {
        en: "However, I just spent ten focused minutes each morning before checking my phone.",
        ko: "하지만 휴대폰을 확인하기 전에 매일 아침 딱 10분만 집중해서 투자했다."
      },
      {
        en: "Before I knew it, I had already practiced seven days in a row by myself.",
        ko: "어느새 나 혼자 힘으로 벌써 7일 연속 연습을 해내 있었다."
      },
      {
        en: "I haven't mastered everything yet, but I will keep going until speaking feels effortless.",
        ko: "아직 모든 것을 완벽히 익히진 못했지만, 말하기가 술술 나올 때까지 계속 나아갈 것이다."
      }
    ],
    writing: {
      swap: [
        "I'm about to start my second week with more confidence.",
        "It takes only ten minutes to review today's chunks by myself.",
        "Before I knew it, English had already become part of my daily routine."
      ],
      fill: [
        "Before I knew it, I had already",
        "It takes a little courage to",
        "I usually practice until"
      ]
    }
  },
  {
    day: 8,
    week: 2,
    title: "함께와 없이 — with / without",
    subtitle: "무엇을 챙기고 무엇을 빼는지 깔끔하게 연결하는 시멘트",
    cementWords: ["with", "without"],
    cementDetails: [
      { word: "with", role: "함께/수단 (~와 함께, ~을 가지고)", tip: "사람, 물건, 감정 등을 자연스럽게 덧붙일 때 가장 많이 씁니다." },
      { word: "without", role: "부재 (~없이, ~하지 않고)", tip: "전치사 without 뒤에 동사가 올 때는 반드시 동명사(-ing)를 씁니다!" }
    ],
    chunks: [
      {
        en: "without even ~ing",
        ko: "~조차 하지 않고",
        example: "I rushed out of the house without even checking the weather."
      },
      {
        en: "come with",
        ko: "~가 함께 딸려 나오다 / ~와 같이 가다",
        example: "Does this lunch set come with a cup of soup?"
      }
    ],
    quizzes: [
      {
        ko: "아침도 먹지 않고 회사로 뛰어 나갔다.",
        sentence: "I ran to the office ______ eating breakfast.",
        answer: "without",
        options: ["with", "without", "where", "whether"],
        tip: "전치사 without 뒤에는 동사원형(eat)이 아니라 동명사(eating)를 써야 합니다!"
      },
      {
        ko: "이 파스타는 따뜻한 마늘빵과 함께 나와요.",
        sentence: "This pasta comes ______ warm garlic bread.",
        answer: "with",
        options: ["without", "with", "what", "instead of"],
        tip: "come with = '~가 함께 제공되다/딸려 나오다'로 식당에서 아주 자주 쓰입니다."
      },
      {
        ko: "가격표도 보지 않고 그 머그컵을 바로 샀다.",
        sentence: "I bought the mug ______ even looking at the price tag.",
        answer: "without",
        options: ["with", "what", "without", "where"],
        tip: "without even ~ing = '~조차 하지 않고'! even 뒤에도 반드시 -ing 형태가 옵니다."
      }
    ],
    parallelText: [
      {
        en: "This morning, I left for work without even checking my bag.",
        ko: "오늘 아침 나는 가방조차 확인하지 않고 출근길에 나섰다."
      },
      {
        en: "I walked to the subway station with a hot coffee in my hand.",
        ko: "손에 따뜻한 커피를 들고 지하철역까지 걸어갔다."
      },
      {
        en: "At the ticket gate, I realized I had come out without my transit card.",
        ko: "개찰구 앞에서 교통카드 없이 나왔다는 걸 깨달았다."
      },
      {
        en: "Luckily, my phone comes with a mobile pay app, so I got on the train without waiting in line.",
        ko: "다행히 내 휴대폰에 모바일 결제 앱이 들어 있어서 줄 서서 기다리지 않고 열차를 탔다."
      },
      {
        en: "Next time, I will never leave home without even checking my pockets first.",
        ko: "다음부터는 주머니도 확인하지 않고 집을 나서는 일은 절대 없어야겠다."
      }
    ],
    writing: {
      swap: [
        "I went to the park with my dog this morning.",
        "He left the cafe without even saying goodbye.",
        "This burger set comes with fries and a drink."
      ],
      fill: [
        "I can't start my morning without",
        "Yesterday I walked out without even",
        "I love spending my weekend with"
      ]
    }
  },
  {
    day: 9,
    week: 2,
    title: "대신 선택하기 — instead of",
    subtitle: "원래 하려던 것 대신 더 좋은 선택을 말하는 시멘트",
    cementWords: ["instead of"],
    cementDetails: [
      { word: "instead of", role: "대체 (~하는 대신에)", tip: "of는 전치사이므로 뒤에 명사나 동명사(-ing)만 올 수 있습니다. (to 부정사 X)" }
    ],
    chunks: [
      {
        en: "instead of ~ing",
        ko: "~하는 대신에",
        example: "I walked home instead of taking a crowded bus."
      },
      {
        en: "go for",
        ko: "~을 선택하다, ~으로 하다",
        example: "I decided to go for a light salad instead of a heavy meal."
      }
    ],
    quizzes: [
      {
        ko: "엘리베이터를 기다리는 대신에 계단으로 올라갔다.",
        sentence: "I took the stairs ______ waiting for the elevator.",
        answer: "instead of",
        options: ["with", "instead of", "where", "whether"],
        tip: "instead of 뒤에는 반드시 명사나 동명사(-ing)가 옵니다! (instead of to wait X)"
      },
      {
        ko: "설탕 대신에 꿀을 조금 넣어서 차를 마셨다.",
        sentence: "I put a little honey in my tea ______ sugar.",
        answer: "instead of",
        options: ["instead of", "without", "what", "whether"],
        tip: "'A 대신에 B'를 말할 때 instead of + 명사(sugar)로 깔끔하게 연결합니다."
      },
      {
        ko: "주말에 집에만 있는 대신에 가까운 공원으로 산책을 나갔다.",
        sentence: "______ staying home all weekend, I went for a walk in a nearby park.",
        answer: "Instead of",
        options: ["Without", "Whether", "Instead of", "Where"],
        tip: "Instead of ~ing를 문장 맨 앞에 두면 대조되는 선택이 훨씬 또렷해집니다."
      }
    ],
    parallelText: [
      {
        en: "At lunch today, I decided to cook at home instead of ordering delivery food.",
        ko: "오늘 점심에는 배달 음식을 시키는 대신에 집에서 요리하기로 했다."
      },
      {
        en: "Instead of frying eggs in lots of oil, I boiled two eggs and made a fresh salad.",
        ko: "기름을 많이 둘러 달걀을 부치는 대신에, 달걀 두 개를 삶고 신선한 샐러드를 만들었다."
      },
      {
        en: "I also chose to go for sparkling water instead of sweet soda.",
        ko: "달콤한 탄산음료 대신에 탄산수를 고르기로 했다."
      },
      {
        en: "After eating, I took a twenty-minute walk outside instead of lying on the sofa.",
        ko: "식사 후에는 소파에 누워 있는 대신에 밖에서 20분 동안 산책을 했다."
      },
      {
        en: "Making small healthy choices instead of rushing felt really refreshing.",
        ko: "서두르는 대신에 작은 건강한 선택을 하는 것이 정말 상쾌하게 느껴졌다."
      }
    ],
    writing: {
      swap: [
        "I drank herbal tea instead of drinking iced coffee.",
        "She read a book instead of scrolling on her phone.",
        "We decided to go for warm soup instead of cold noodles."
      ],
      fill: [
        "Today I chose to walk instead of",
        "Instead of staying up late,",
        "At the cafe, I usually go for"
      ]
    }
  },
  {
    day: 10,
    week: 2,
    title: "핵심 짚어주기 — what",
    subtitle: "내가 말하는 '바로 그것'을 콕 집어 주는 지시 시멘트",
    cementWords: ["what"],
    cementDetails: [
      { word: "what", role: "관계/의문 (~하는 것, 무엇)", tip: "문장 안에서 'what + 주어 + 동사' 어순을 지키면 '~하는 것'이라는 덩어리가 됩니다!" }
    ],
    chunks: [
      {
        en: "what I mean is",
        ko: "내 말은 ~라는 뜻이야",
        example: "What I mean is we don't need to hurry today."
      },
      {
        en: "that's what I",
        ko: "그게 바로 내가 ~한 거야",
        example: "That's what I wanted to hear from you!"
      }
    ],
    quizzes: [
      {
        ko: "내 말은 이 가방이 생각보다 가볍다는 뜻이야.",
        sentence: "______ I mean is this bag is lighter than it looks.",
        answer: "What",
        options: ["Where", "What", "Whether", "Without"],
        tip: "What I mean is ~ = '내 말은 ~라는 뜻이야'! 의문사 뒤 '주어+동사' 어순을 유지하세요."
      },
      {
        ko: "그게 바로 내가 어제 사고 싶었던 셔츠야!",
        sentence: "That's ______ I wanted to buy yesterday!",
        answer: "what",
        options: ["where", "whether", "what", "with"],
        tip: "that's what I + 동사 = '그게 바로 내가 ~한 것이야'로 회화에서 매우 유용합니다."
      },
      {
        ko: "의사 선생님께서 내게 먹어야 할 음식을 알려 주셨다.",
        sentence: "The doctor told me ______ I should eat for a fast recovery.",
        answer: "what",
        options: ["what", "without", "instead of", "whether"],
        tip: "간접의문문 어순 주의! 'what should I eat'이 아니라 'what I should eat(주어+동사)'입니다."
      }
    ],
    parallelText: [
      {
        en: "I went to a small clinic this afternoon because my throat felt sore.",
        ko: "목이 칼칼해서 오늘 오후에 작은 병원에 다녀왔다."
      },
      {
        en: "The doctor asked me what I usually eat and how much water I drink each day.",
        ko: "의사 선생님은 내가 평소 무엇을 먹고 하루에 물을 얼마나 마시는지 물으셨다."
      },
      {
        en: "He smiled and said, 'What I mean is your throat is just dry, so rest well.'",
        ko: "선생님은 미소 지으며 '제 말은 목이 그냥 건조한 것이니 푹 쉬시라는 뜻입니다'라고 하셨다."
      },
      {
        en: "That's what I needed to hear, because I was worried about catching a bad cold.",
        ko: "지독한 감기에 걸렸을까 봐 걱정했기 때문에, 그게 바로 내가 듣고 싶었던 말이었다."
      },
      {
        en: "I picked up warm ginger tea on the way home, and it was just what I wanted.",
        ko: "집에 오는 길에 따뜻한 생강차를 샀는데, 딱 내가 원하던 것이었다."
      }
    ],
    writing: {
      swap: [
        "What I mean is we can meet tomorrow instead.",
        "That's what I told my friend last night.",
        "Please tell me what you want for dinner."
      ],
      fill: [
        "What I mean is",
        "That's what I",
        "I finally found what I"
      ]
    }
  },
  {
    day: 11,
    week: 2,
    title: "장소와 위치 연결 — where",
    subtitle: "어디에 있는지, 어디로 갈지 부드럽게 잇는 시멘트",
    cementWords: ["where"],
    cementDetails: [
      { word: "where", role: "장소 (어디, ~하는 곳)", tip: "문장 속에 들어갈 때는 'where + 주어 + 동사' 어순! (where is it X → where it is O)" }
    ],
    chunks: [
      {
        en: "I'm not sure where",
        ko: "어디 ~인지 잘 모르겠어",
        example: "I'm not sure where I put my car keys."
      },
      {
        en: "that's where",
        ko: "거기가 바로 ~하는 곳이야",
        example: "That's where I buy fresh fruit every weekend."
      }
    ],
    quizzes: [
      {
        ko: "내 안경을 어디에 두었는지 잘 모르겠어.",
        sentence: "I'm not sure ______ I left my glasses.",
        answer: "where",
        options: ["what", "where", "whether", "without"],
        tip: "어순 주의! 'where did I leave'가 아니라 'where I left(주어+동사)'로 말해야 합니다."
      },
      {
        ko: "저기 모퉁이에 있는 작은 빵집이 내가 제일 좋아하는 곳이야.",
        sentence: "The small bakery on the corner is ______ I buy bread every Sunday.",
        answer: "where",
        options: ["what", "with", "where", "instead of"],
        tip: "장소를 설명할 때는 where 뒤에 '주어 + 동사'를 바로 붙이면 됩니다."
      },
      {
        ko: "이 근처에 제일 가까운 약국이 어디 있는지 아세요?",
        sentence: "Do you know ______ the nearest pharmacy is?",
        answer: "where",
        options: ["where", "whether", "what", "without"],
        tip: "'Do you know where is the pharmacy?'(X) → 'Do you know where the nearest pharmacy is?'(O)!"
      }
    ],
    parallelText: [
      {
        en: "This afternoon, I went shopping at a large mall for a birthday gift.",
        ko: "오늘 오후 생일 선물을 사려고 큰 쇼핑몰에 쇼핑을 갔다."
      },
      {
        en: "It was my first visit, so I'm not sure where the flower shop is located.",
        ko: "처음 가 보는 곳이라 꽃집이 어디에 있는지 잘 모르겠었다."
      },
      {
        en: "I checked the store map, and a friendly clerk showed me where to go.",
        ko: "매장 지도를 확인했고, 친절한 직원이 어디로 가야 하는지 알려 주었다."
      },
      {
        en: "She pointed to the second floor and said, 'That's where you can find nice candles too.'",
        ko: "그녀는 2층을 가리키며 '거기가 바로 예쁜 향초도 찾을 수 있는 곳이에요'라고 말했다."
      },
      {
        en: "Before leaving, I took a quick photo of my parking spot so I would remember where I parked.",
        ko: "떠나기 전에 어디에 주차했는지 기억하려고 주차 구역 사진을 재빨리 찍어 두었다."
      }
    ],
    writing: {
      swap: [
        "I'm not sure where the new cafe is.",
        "That's where we met for the very first time.",
        "Could you tell me where the bus stop is?"
      ],
      fill: [
        "I'm not sure where",
        "That's where I usually",
        "Do you know where"
      ]
    }
  },
  {
    day: 12,
    week: 2,
    title: "망설임과 선택지 — whether",
    subtitle: "~인지 아닌지 고민하고 확인하는 시멘트",
    cementWords: ["whether"],
    cementDetails: [
      { word: "whether", role: "여부 (~인지 아닌지)", tip: "뒤에 '주어 + 동사'가 오며, or not과 함께 쓰면 뜻이 훨씬 선명해집니다." }
    ],
    chunks: [
      {
        en: "whether or not",
        ko: "~이든 아니든, ~인지 아닌지",
        example: "I'm going for a short walk whether or not it rains."
      },
      {
        en: "not sure whether",
        ko: "~인지 잘 모르겠다",
        example: "I'm not sure whether this shirt fits me well."
      }
    ],
    quizzes: [
      {
        ko: "내일 비가 올지 안 올지 일기예보를 확인해 보자.",
        sentence: "Let's check the forecast to see ______ it will rain tomorrow.",
        answer: "whether",
        options: ["where", "what", "whether", "without"],
        tip: "'~인지 아닌지'를 확인할 때는 whether + 주어 + 동사 어순을 씁니다."
      },
      {
        ko: "할인이 되든 안 되든 나는 그 신발을 살 거야.",
        sentence: "I will buy those shoes ______ or not they are on sale.",
        answer: "whether",
        options: ["whether", "instead of", "where", "with"],
        tip: "whether or not은 한 덩어리로 익혀두면 조건/양보 모두에 쓸 수 있어요!"
      },
      {
        ko: "식당이 지금 열었는지 아닌지 전화를 걸어 물어봤다.",
        sentence: "I called the restaurant to ask ______ they are open right now.",
        answer: "whether",
        options: ["what", "without", "whether", "with"],
        tip: "ask whether + 주어 + 동사 = '~인지 아닌지 물어보다'!"
      }
    ],
    parallelText: [
      {
        en: "On Sunday morning, I couldn't decide whether to stay home or visit a new restaurant.",
        ko: "일요일 아침, 집에 있을지 새 식당에 가 볼지 결정하지 못하고 있었다."
      },
      {
        en: "I was not sure whether the restaurant would be crowded at lunchtime.",
        ko: "점심시간에 그 식당이 붐빌지 어떨지 잘 모르겠었다."
      },
      {
        en: "My friend texted me and said we should go together whether or not there is a short wait.",
        ko: "친구가 문자를 보내서 잠깐 기다리든 아니든 같이 가 보자고 했다."
      },
      {
        en: "When we arrived, we checked whether there was a quiet table near the window.",
        ko: "도착해서 우리는 창가 쪽에 조용한 자리가 있는지 확인했다."
      },
      {
        en: "Whether or not you like spicy food, their warm noodle soup is definitely worth trying.",
        ko: "매운 음식을 좋아하든 아니든, 그 집의 따뜻한 국수는 꼭 먹어 볼 만하다."
      }
    ],
    writing: {
      swap: [
        "I'm not sure whether I should bring an umbrella.",
        "I will finish this book today whether or not I feel tired.",
        "Please let me know whether you can join us for dinner."
      ],
      fill: [
        "I'm not sure whether",
        "Whether or not it rains tomorrow,",
        "I want to check whether"
      ]
    }
  },
  {
    day: 13,
    week: 2,
    title: "2주차 기능어 혼합 실전 훈련",
    subtitle: "전치사와 의문·지시 기능어를 한 에피소드에 섞어 쓰기",
    cementWords: ["without", "instead of", "what", "where", "whether"],
    cementDetails: [
      { word: "without / instead of", role: "전치사 + -ing", tip: "두 표현 모두 뒤에 동사가 올 때는 반드시 -ing 형태를 붙입니다!" },
      { word: "what / where / whether", role: "의문사 + 주어 + 동사", tip: "문장 안에서 어순이 뒤집히지 않도록 '기능어 + 주어 + 동사'를 유지하세요." }
    ],
    chunks: [
      {
        en: "without even ~ing",
        ko: "~조차 하지 않고",
        example: "He fixed the chair without even reading the manual."
      },
      {
        en: "what I mean is",
        ko: "내 말은 ~라는 뜻이야",
        example: "What I mean is we can walk there instead of taking a taxi."
      }
    ],
    quizzes: [
      {
        ko: "택시를 타는 대신에 강변을 따라 천천히 걸어가자.",
        sentence: "Let's walk slowly along the river ______ taking a taxi.",
        answer: "instead of",
        options: ["instead of", "whether", "where", "what"],
        tip: "instead of + 동명사(-ing)! '~하는 대신에'를 자연스럽게 연결합니다."
      },
      {
        ko: "지도를 보지 않고도 그 카페가 어디 있는지 바로 찾았다.",
        sentence: "I found ______ the cafe is without even checking the map.",
        answer: "where",
        options: ["what", "where", "whether", "with"],
        tip: "장소('어디 있는지')는 where + 주어 + 동사 어순으로 연결합니다."
      },
      {
        ko: "내 말은 지금 출발할지 조금 뒤에 갈지 먼저 정하자는 거야.",
        sentence: "______ I mean is we should decide whether to leave now or later.",
        answer: "What",
        options: ["Where", "Whether", "What", "Without"],
        tip: "What I mean is ~로 말의 핵심을 먼저 열어 주면 영어가 훨씬 유창해집니다."
      }
    ],
    parallelText: [
      {
        en: "After work, my coworker and I wanted to try a cozy dumpling shop nearby.",
        ko: "퇴근 후 직장 동료와 나는 근처 아늑한 만둣집에 가 보고 싶었다."
      },
      {
        en: "At first, I'm not sure where the entrance was, because it was tucked inside a small alley.",
        ko: "처음에는 작은 골목 안쪽에 숨어 있어서 입구가 어디인지 잘 모르겠었다."
      },
      {
        en: "Instead of giving up, we walked a few steps further without even looking at our phones.",
        ko: "포기하는 대신에, 우리는 휴대폰조차 보지 않고 몇 걸음 더 걸어 들어갔다."
      },
      {
        en: "We asked the owner whether we could sit inside, and he welcomed us with warm tea.",
        ko: "사장님께 안에 앉아도 되는지 여쭤보았고, 사장님은 따뜻한 차와 함께 우리를 맞아 주셨다."
      },
      {
        en: "My coworker tasted one dumpling and laughed, 'What I mean is, this is the best dinner all week!'",
        ko: "동료가 만두 하나를 맛보고 웃으며 '내 말은, 이번 주 최고의 저녁이라는 거야!'라고 말했다."
      }
    ],
    writing: {
      swap: [
        "I ordered tea instead of drinking coffee without even thinking twice.",
        "I'm not sure where he went or whether he will come back soon.",
        "What I mean is that's what I wanted to try today."
      ],
      fill: [
        "Instead of worrying about",
        "I'm not sure where",
        "What I mean is we can do it without"
      ]
    }
  },
  {
    day: 14,
    week: 2,
    title: "2주차 총복습 · 시간과 공간의 조립",
    subtitle: "1주차 시간·빈도어와 2주차 전치사·청크를 하나로 묶는 날",
    cementWords: ["before", "usually", "without", "whether"],
    cementDetails: [
      { word: "before / usually", role: "1주차 시간·빈도 복습", tip: "일상 습관(usually)과 시간 순서(before)로 이야기의 뼈대를 잡습니다." },
      { word: "without / whether", role: "2주차 전치사·여부 복습", tip: "without + -ing, whether + 주어 + 동사로 문장을 입체적으로 넓혀 보세요." }
    ],
    chunks: [
      {
        en: "instead of ~ing",
        ko: "~하는 대신에",
        example: "I usually stretch for ten minutes instead of checking news before breakfast."
      },
      {
        en: "whether or not",
        ko: "~이든 아니든",
        example: "I practice speaking every day whether or not I have a busy schedule."
      }
    ],
    quizzes: [
      {
        ko: "나는 보통 잠들기 전에 휴대폰을 보는 대신에 짧은 영어 글을 읽는다.",
        sentence: "I usually read a short English story ______ looking at my phone before bed.",
        answer: "instead of",
        options: ["instead of", "where", "whether", "what"],
        tip: "instead of + 동명사(-ing)와 1주차 before를 함께 쓰면 문장이 훨씬 풍성해집니다!"
      },
      {
        ko: "날씨가 춥든 안 춥든 나는 매일 아침 산책을 나간다.",
        sentence: "I go for a morning walk every day ______ or not it is cold.",
        answer: "whether",
        options: ["where", "what", "whether", "without"],
        tip: "whether or not = '~이든 아니든'! 매일의 루틴을 강조할 때 딱 좋습니다."
      },
      {
        ko: "어느새 나는 사전조차 찾아보지 않고 이 짧은 이야기를 다 읽었다.",
        sentence: "Before I knew it, I finished this short story ______ even using a dictionary.",
        answer: "without",
        options: ["with", "without", "where", "what"],
        tip: "1주차 청크(Before I knew it) + 2주차 청크(without even ~ing)의 멋진 조합입니다!"
      }
    ],
    parallelText: [
      {
        en: "Before starting this app, I usually studied English only with thick grammar books.",
        ko: "이 앱을 시작하기 전에는, 나는 보통 두꺼운 문법책으로만 영어를 공부했다."
      },
      {
        en: "Now, instead of memorizing long word lists, I practice short chunks every morning.",
        ko: "이제는 긴 단어장을 외우는 대신에 매일 아침 짧은 청크를 연습한다."
      },
      {
        en: "Before I knew it, I was reading everyday stories without even stopping for a dictionary.",
        ko: "어느새 나는 사전을 찾으려고 멈추지도 않고 일상 이야기를 술술 읽고 있었다."
      },
      {
        en: "Whether or not I feel tired after work, I still open one page and speak out loud.",
        ko: "퇴근 후 피곤하든 아니든, 나는 여전히 한 페이지를 열어 소리 내어 말해 본다."
      },
      {
        en: "That's what I love about this routine, and I'm already excited to see where Week 3 takes me.",
        ko: "그게 바로 내가 이 루틴을 좋아하는 이유이고, 3주차가 나를 어디로 이끌지 벌써 기대된다."
      }
    ],
    writing: {
      swap: [
        "Before leaving home, I usually pack a water bottle instead of buying drinks.",
        "Whether or not I am busy, I read five English lines without skipping a day.",
        "That's what I learned this week, and I'm already proud of myself."
      ],
      fill: [
        "Before I start my day, I usually",
        "Instead of waiting until tomorrow,",
        "Whether or not it is easy, that's what I"
      ]
    }
  },
  {
    day: 15,
    week: 3,
    title: "이유와 결과의 방향 — because / that's why",
    subtitle: "원인(because)과 결과(so / that's why)를 헷갈리지 않고 연결하기",
    cementWords: ["because", "so"],
    cementDetails: [
      { word: "because", role: "원인 (~때문에)", tip: "뒤에 '이유(원인)'가 옵니다. (결과 + because + 원인)" },
      { word: "so", role: "결과 (그래서)", tip: "뒤에 '결과'가 옵니다. because와 so는 한 문장에 함께 쓰지 마세요!" }
    ],
    chunks: [
      {
        en: "that's why",
        ko: "그래서 ~한 거야 (뒤에 결과)",
        example: "I missed the early bus, and that's why I arrived ten minutes late."
      },
      {
        en: "because of",
        ko: "~ 때문에 (뒤에 명사)",
        example: "We changed our picnic plan because of the sudden wind."
      }
    ],
    quizzes: [
      {
        ko: "어젯밤에 잠을 잘 못 잤어. 그래서 오늘 커피를 두 잔 마셨어.",
        sentence: "I didn't sleep well last night. ______ I drank two cups of coffee today.",
        answer: "That's why",
        options: ["Because", "That's why", "Although", "Unless"],
        tip: "that's why 뒤에는 '결과', that's because 뒤에는 '원인'이 옵니다!"
      },
      {
        ko: "약속 장소가 집에서 가까웠기 때문에 걸어갔다.",
        sentence: "I walked to the meeting spot ______ it was close to my home.",
        answer: "because",
        options: ["so", "because", "although", "unless"],
        tip: "because와 so는 한 문장에 같이 쓰지 마세요! 원인 앞에는 because만 씁니다."
      },
      {
        ko: "갑자기 비가 쏟아져서 우리는 실내 카페로 자리를 옮겼다.",
        sentence: "It started pouring suddenly, ______ we moved to an indoor cafe.",
        answer: "so",
        options: ["because", "unless", "so", "even though"],
        tip: "앞이 원인, 뒤가 결과일 때는 쉼표 + so로 깔끔하게 연결합니다."
      }
    ],
    parallelText: [
      {
        en: "I promised to meet my friend Mina at six o'clock near the park.",
        ko: "나는 공원 근처에서 6시에 친구 미나를 만나기로 약속했다."
      },
      {
        en: "The road was crowded because of the evening rush hour, so my bus moved very slowly.",
        ko: "퇴근 시간대라 도로가 막혀서 내 버스가 아주 느리게 움직였다."
      },
      {
        en: "I texted her right away because I didn't want her to wait outside in the cold.",
        ko: "그녀가 추운 밖에서 기다리게 하고 싶지 않아서 바로 문자를 보냈다."
      },
      {
        en: "She said she was already inside a warm bookstore, and that's why she wasn't cold at all.",
        ko: "그녀는 이미 따뜻한 서점 안에 들어가 있었고, 그래서 전혀 춥지 않다고 말했다."
      },
      {
        en: "I apologized when I arrived, so she laughed and said that's why friends always forgive each other.",
        ko: "도착해서 사과하자 그녀는 웃으며 그래서 친구끼리는 늘 서로 이해하는 거라고 말했다."
      }
    ],
    writing: {
      swap: [
        "I brought my jacket because the evening air gets chilly.",
        "The cafe was too noisy, so we moved to a quieter corner.",
        "I forgot to set my alarm, and that's why I woke up late."
      ],
      fill: [
        "I felt really happy today because",
        "It was a long day, so",
        "I love this neighborhood, and that's why"
      ]
    }
  },
  {
    day: 16,
    week: 3,
    title: "반전의 시멘트 — although / even though",
    subtitle: "although와 but을 절대 같이 쓰지 않는 깔끔한 양보 복문",
    cementWords: ["although", "even though"],
    cementDetails: [
      { word: "although", role: "양보 (~에도 불구하고)", tip: "⚠️ 한국인 단골 함정! although와 but은 한 문장에 절대 함께 쓰지 마세요." },
      { word: "even though", role: "강한 양보 (비록 ~일지라도)", tip: "although보다 대조와 놀라움의 느낌을 한층 더 강조해 줍니다." }
    ],
    chunks: [
      {
        en: "even though",
        ko: "비록 ~일지라도",
        example: "Even though it was drizzling, I still went out for a walk."
      },
      {
        en: "still managed to",
        ko: "그럼에도 결국 ~해냈다",
        example: "Although I had a busy week, I still managed to read every night."
      }
    ],
    quizzes: [
      {
        ko: "비가 조금 내렸지만 나는 우산을 쓰고 산책을 나갔다.",
        sentence: "______ it was raining a little, I went out for a walk with an umbrella.",
        answer: "Although",
        options: ["Although", "Because", "So", "Unless"],
        tip: "⚠️ although와 but은 한 문장에 동시 사용 금지! (Although it rained, but I went X)"
      },
      {
        ko: "비록 아주 피곤했지만 그 친구의 전화를 기쁘게 받았다.",
        sentence: "______ I was very tired, I gladly answered my friend's call.",
        answer: "Even though",
        options: ["Because", "So", "Even though", "As long as"],
        tip: "even though 역시 but과 함께 쓰면 틀립니다! 쉼표(,)만으로 자연스럽게 이어 주세요."
      },
      {
        ko: "가격이 조금 비쌌지만 품질이 좋아서 오래 쓸 수 있다.",
        sentence: "______ the coat was a bit expensive, the quality is great.",
        answer: "Although",
        options: ["Unless", "So", "Because", "Although"],
        tip: "앞뒤가 반대되는 내용일 때 although나 even though를 쓰고 but은 빼세요!"
      }
    ],
    parallelText: [
      {
        en: "Although gray clouds covered the sky all afternoon, I still wanted some fresh air.",
        ko: "오후 내내 회색 구름이 하늘을 덮고 있었지만, 나는 여전히 신선한 공기를 쐬고 싶었다."
      },
      {
        en: "Even though light rain began to fall, I opened my clear umbrella and walked along the river.",
        ko: "비록 가랑비가 내리기 시작했지만, 투명 우산을 펼치고 강변을 따라 걸었다."
      },
      {
        en: "Although the wind was cool, the sound of raindrops made my mind feel peaceful.",
        ko: "바람은 서늘했지만 빗방울 소리가 내 마음을 평온하게 만들어 주었다."
      },
      {
        en: "Even though my sneakers got a little damp, I still managed to walk thirty full minutes.",
        ko: "비록 운동화가 조금 젖었지만, 그럼에도 30분을 꽉 채워 걸어냈다."
      },
      {
        en: "When I got back home, a hot cup of tea tasted sweeter than ever.",
        ko: "집에 돌아왔을 때 마신 따뜻한 차 한 잔은 그 어느 때보다 달콤했다."
      }
    ],
    writing: {
      swap: [
        "Although the movie was long, I enjoyed every minute of it.",
        "Even though I woke up early, I still felt full of energy.",
        "Although the trail was steep, we still managed to reach the top."
      ],
      fill: [
        "Although it was a busy day,",
        "Even though I was a little nervous,",
        "Even though the weather wasn't perfect, I still managed to"
      ]
    }
  },
  {
    day: 17,
    week: 3,
    title: "단호한 조건 — unless",
    subtitle: "'~하지 않으면'을 한 단어로 깔끔하게 줄여 말하는 시멘트",
    cementWords: ["unless"],
    cementDetails: [
      { word: "unless", role: "부정 조건 (~하지 않으면)", tip: "unless 안에 이미 not이 들어있으므로 뒤에 don't/won't를 중복해서 쓰지 마세요!" }
    ],
    chunks: [
      {
        en: "unless you",
        ko: "네가 ~하지 않으면",
        example: "You will miss the last train unless you leave right now."
      },
      {
        en: "make sure to",
        ko: "반드시 ~하도록 해",
        example: "Make sure to book a seat early unless you want to stand."
      }
    ],
    quizzes: [
      {
        ko: "지금 바로 출발하지 않으면 7시 기차를 놓칠 거야.",
        sentence: "We will miss the seven o'clock train ______ we leave right now.",
        answer: "unless",
        options: ["although", "because", "unless", "so"],
        tip: "⚠️ unless 뒤에 don't를 또 쓰지 마세요! 'unless we don't leave'(X) → 'unless we leave'(O)."
      },
      {
        ko: "미리 예약하지 않으면 금요일 저녁에는 자리가 없어요.",
        sentence: "______ you reserve in advance, there are no tables on Friday night.",
        answer: "Unless",
        options: ["Unless", "Although", "Because", "Even though"],
        tip: "Unless = if ~ not! 경고나 꼭 지켜야 할 조건을 말할 때 훨씬 간결합니다."
      },
      {
        ko: "비가 쏟아지지 않는 한 우리는 토요일에 소풍을 갈 거야.",
        sentence: "We will go on a picnic on Saturday ______ it rains heavily.",
        answer: "unless",
        options: ["so", "because", "unless", "although"],
        tip: "미래의 조건이라도 unless 뒤에는 현재시제(rains)를 씁니다! (unless it will rain X)"
      }
    ],
    parallelText: [
      {
        en: "My sister and I planned to take the morning train to Busan this weekend.",
        ko: "동생과 나는 이번 주말에 부산행 아침 기차를 타기로 계획했다."
      },
      {
        en: "She warned me that tickets sell out fast unless you book them a few days early.",
        ko: "그녀는 며칠 일찍 예매하지 않으면 표가 금방 매진된다고 알려 주었다."
      },
      {
        en: "Unless we set two alarms, I might oversleep and rush to the station.",
        ko: "알람을 두 개 맞춰 두지 않으면, 내가 늦잠을 자서 역으로 허둥지둥 뛰어갈지도 모른다."
      },
      {
        en: "Make sure to pack a light sweater unless you want to feel cold on the train.",
        ko: "기차 안에서 춥고 싶지 않다면 가벼운 스웨터를 꼭 챙기도록 해."
      },
      {
        en: "Unless something unexpected happens, we will be eating hot soup by the beach by noon.",
        ko: "예상치 못한 일이 생기지 않는 한, 우리는 정오쯤 바닷가에서 따뜻한 국밥을 먹고 있을 것이다."
      }
    ],
    writing: {
      swap: [
        "I won't buy the jacket unless it fits comfortably.",
        "Unless you write it down, it is easy to forget.",
        "Make sure to charge your phone unless you have a power bank."
      ],
      fill: [
        "I usually stay home on Sundays unless",
        "You might miss the chance unless you",
        "Unless it rains tomorrow,"
      ]
    }
  },
  {
    day: 18,
    week: 3,
    title: "조건부 허용 — as long as",
    subtitle: "'~하기만 하면 괜찮아'라고 부드럽게 조건을 거는 시멘트",
    cementWords: ["as long as", "so"],
    cementDetails: [
      { word: "as long as", role: "충분 조건 (~하기만 하면)", tip: "상대방의 부탁을 흔쾌히 수락하면서 핵심 조건 하나를 붙일 때 최고입니다." },
      { word: "so", role: "결과 연결 (그래서)", tip: "앞의 조건이나 이유를 받아 결론을 자연스럽게 마무리합니다." }
    ],
    chunks: [
      {
        en: "as long as",
        ko: "~하기만 하면",
        example: "You can borrow my umbrella as long as you bring it back tomorrow."
      },
      {
        en: "feel free to",
        ko: "편하게 ~해도 돼",
        example: "Feel free to stay as long as you need to finish your work."
      }
    ],
    quizzes: [
      {
        ko: "내일 아침까지만 돌려주면 내 책을 빌려 가도 돼.",
        sentence: "You can borrow my book ______ you return it by tomorrow morning.",
        answer: "as long as",
        options: ["unless", "although", "as long as", "because"],
        tip: "'~하기만 하면(조건부 허용)' = as long as! 뒤에 미래시제 will 대신 현재시제를 씁니다."
      },
      {
        ko: "우리가 함께하기만 하면 어디서 저녁을 먹든 상관없어.",
        sentence: "I don't mind where we eat dinner ______ we are together.",
        answer: "as long as",
        options: ["as long as", "unless", "even though", "so"],
        tip: "as long as + 주어 + 동사 = 상대방을 배려하는 따뜻한 조건 표현입니다."
      },
      {
        ko: "매일 10분씩만 꾸준히 하면 영어는 분명히 늘어.",
        sentence: "Your English will definitely improve ______ you practice ten minutes a day.",
        answer: "as long as",
        options: ["although", "unless", "as long as", "that's why"],
        tip: "unless(~하지 않으면)와 as long as(~하기만 하면)의 반대 방향을 꼭 구분하세요!"
      }
    ],
    parallelText: [
      {
        en: "My friend asked if he could come over to study at my apartment this Saturday.",
        ko: "친구가 이번 토요일에 내 집에 와서 같이 공부해도 되는지 물었다."
      },
      {
        en: "I told him, 'Feel free to come by as long as you don't mind my noisy cat.'",
        ko: "나는 '내 시끄러운 고양이만 신경 쓰지 않는다면 편하게 와도 돼'라고 말했다."
      },
      {
        en: "He laughed and said he loves cats, so he would bring fresh pastries for both of us.",
        ko: "그는 웃으며 고양이를 좋아한다고 했고, 그래서 우리 둘을 위해 갓 구운 빵을 사 오겠다고 했다."
      },
      {
        en: "As long as we stay focused for two hours first, we can order pizza and watch a movie later.",
        ko: "먼저 두 시간만 집중하기만 하면, 나중에 피자를 시켜 먹고 영화를 볼 수 있다."
      },
      {
        en: "Studying feels much lighter as long as you share the time with a good friend.",
        ko: "좋은 친구와 시간을 함께하기만 하면 공부도 훨씬 가볍게 느껴진다."
      }
    ],
    writing: {
      swap: [
        "We can sit outside as long as the wind isn't too strong.",
        "Feel free to call me as long as it's before ten o'clock.",
        "I enjoy cooking as long as someone else does the dishes."
      ],
      fill: [
        "I don't mind waiting as long as",
        "You can do anything well as long as you",
        "Feel free to join us as long as"
      ]
    }
  },
  {
    day: 19,
    week: 3,
    title: "반전과 깨달음 — only to realize / it turns out that",
    subtitle: "예상 밖의 상황과 뒤늦은 깨달음을 생생하게 전하는 청크",
    cementWords: ["because", "although"],
    cementDetails: [
      { word: "because", role: "배경 이유 (~때문에)", tip: "반전 사건이 일어나기 전, 내가 왜 그렇게 행동했는지 설명해 줍니다." },
      { word: "although", role: "양보 (~했지만)", tip: "although 뒤에는 절대 but을 붙이지 않고 쉼표로만 연결합니다!" }
    ],
    chunks: [
      {
        en: "only to realize",
        ko: "결국 ~라는 걸 깨닫고 (예상 밖의 반전)",
        example: "I opened my bag at the counter only to realize my wallet was gone."
      },
      {
        en: "it turns out that",
        ko: "알고 보니 ~였다",
        example: "It turns out that I had simply left it in my coat pocket."
      }
    ],
    quizzes: [
      {
        ko: "카페까지 뛰어갔다가 결국 월요일 휴무라는 걸 깨달았다.",
        sentence: "I ran all the way to the cafe ______ it was closed on Mondays.",
        answer: "only to realize",
        options: ["only to realize", "as long as", "unless", "even though"],
        tip: "only to realize = '열심히 ~했지만 결국 ...라는 걸 깨닫고 말았다'라는 반전 청크입니다!"
      },
      {
        ko: "지갑을 잃어버린 줄 알았는데 알고 보니 가방 안쪽 주머니에 있었다.",
        sentence: "I thought I lost my wallet, but ______ it was inside my bag pocket.",
        answer: "it turns out that",
        options: ["unless", "it turns out that", "as long as", "only to realize"],
        tip: "it turns out that + 주어 + 동사 = '알고 보니 ~였다'로 이야기의 반전을 풀 때 최고입니다."
      },
      {
        ko: "처음엔 당황했지만 직원분이 친절하게 도와주셨다.",
        sentence: "______ I panicked at first, the staff kindly helped me look around.",
        answer: "Although",
        options: ["Although", "Because", "So", "Unless"],
        tip: "⚠️ although와 but을 함께 쓰지 않도록 주의! (Although I panicked, but... X)"
      }
    ],
    parallelText: [
      {
        en: "Yesterday afternoon, I stopped by a cozy cafe because I needed a quiet place to read.",
        ko: "어제 오후 조용히 책을 읽을 곳이 필요해서 아늑한 카페에 들렀다."
      },
      {
        en: "I ordered an iced americano and reached into my bag only to realize my wallet wasn't there.",
        ko: "아이스 아메리카노를 주문하고 가방에 손을 넣었다가 지갑이 없다는 걸 깨달았다."
      },
      {
        en: "Although my heart beat fast for a second, I calmly checked my coat pockets one by one.",
        ko: "잠시 심장이 쿵쾅거렸지만, 차분하게 코트 주머니를 하나씩 확인해 보았다."
      },
      {
        en: "I retraced my steps to the table only to realize nothing had fallen on the floor.",
        ko: "테이블까지 되짚어 가 보았지만 바닥에 떨어진 것은 아무것도 없다는 걸 알았다."
      },
      {
        en: "It turns out that I had switched bags that morning and left my wallet safely at home.",
        ko: "알고 보니 그날 아침 가방을 바꿔 메면서 지갑을 집에 안전하게 두고 나온 것이었다."
      }
    ],
    writing: {
      swap: [
        "I hurried to the store only to realize I forgot my shopping list.",
        "It turns out that the museum is free on Wednesdays.",
        "Although I worried all day, it turns out that everything was fine."
      ],
      fill: [
        "I arrived at the station only to realize",
        "It turns out that",
        "Although I felt surprised at first,"
      ]
    }
  },
  {
    day: 20,
    week: 3,
    title: "결국 ~하게 되다 — I ended up ~ing",
    subtitle: "계획과 달랐지만 결국 하게 된 일을 논리 연결어와 섞어 말하기",
    cementWords: ["although", "so", "unless"],
    cementDetails: [
      { word: "although / so", role: "반전과 결과", tip: "계획과 다른 흐름을 말할 때 although(비록~지만)와 so(그래서)를 자연스럽게 배치하세요." },
      { word: "unless", role: "예외 조건", tip: "'~하지 않으면' 조건을 붙여 긴박한 상황을 생생하게 표현합니다." }
    ],
    chunks: [
      {
        en: "I ended up ~ing",
        ko: "나는 결국 ~하게 되었다",
        example: "I missed the express train, so I ended up taking a slow local bus."
      },
      {
        en: "that's why",
        ko: "그래서 ~한 거야",
        example: "The train left one minute early, and that's why I had to wait."
      }
    ],
    quizzes: [
      {
        ko: "기차를 놓쳐서 결국 역 앞 카페에서 한 시간을 보내게 되었다.",
        sentence: "I missed my train, so ______ spending an hour at a station cafe.",
        answer: "I ended up",
        options: ["I ended up", "as long as", "unless", "even though"],
        tip: "end up 뒤에는 반드시 동명사(-ing)! (ended up to spend X → ended up spending O)"
      },
      {
        ko: "서둘러 뛰었지만 기차 문이 내 눈앞에서 닫혀 버렸다.",
        sentence: "______ I ran as fast as I could, the train doors closed right in front of me.",
        answer: "Although",
        options: ["Because", "So", "Although", "Unless"],
        tip: "⚠️ although와 but은 절대 한 문장에 함께 쓰지 마세요!"
      },
      {
        ko: "다음 기차를 놓치지 않으려면 플랫폼에서 바로 기다려야 한다.",
        sentence: "I might miss the next train too ______ I wait right on the platform.",
        answer: "unless",
        options: ["unless", "that's why", "although", "so"],
        tip: "unless + 긍정 동사(wait) = '기다리지 않으면'!"
      }
    ],
    parallelText: [
      {
        en: "Last Friday, I rushed to the train station because I had a dinner meeting downtown.",
        ko: "지난 금요일, 시내에서 저녁 약속이 있어서 기차역으로 서둘러 갔다."
      },
      {
        en: "Although I ran up the stairs, the train doors closed just three seconds before I arrived.",
        ko: "계단을 뛰어 올라갔지만, 내가 도착하기 불과 3초 전에 기차 문이 닫혀 버렸다."
      },
      {
        en: "The next train wouldn't come for forty minutes, so I ended up buying a warm pastry nearby.",
        ko: "다음 기차는 40분 뒤에나 오기 때문에, 나는 결국 근처에서 따뜻한 빵을 하나 사게 되었다."
      },
      {
        en: "I sat by the window and read my book, and that's why the wait didn't feel boring at all.",
        ko: "창가에 앉아 책을 읽었고, 그래서 기다리는 시간이 전혀 지루하지 않았다."
      },
      {
        en: "I ended up arriving twenty minutes late, yet my friend smiled as long as I made it safely.",
        ko: "결국 20분 늦게 도착하게 되었지만, 친구는 내가 무사히 오기만 하면 된다며 미소 지어 주었다."
      }
    ],
    writing: {
      swap: [
        "It started raining, so I ended up staying at a bookstore for two hours.",
        "Although I planned to sleep early, I ended up watching another episode.",
        "I lost track of time, and that's why I ended up taking a taxi."
      ],
      fill: [
        "I planned to cook dinner, so I was surprised when I ended up",
        "Although I didn't expect it, I ended up",
        "That's why I ended up"
      ]
    }
  },
  {
    day: 21,
    week: 3,
    title: "3주차 총복습 · 복문 점프 완성",
    subtitle: "1~2주차 시간·전치사와 3주차 논리 청크를 한 번에 엮는 날",
    cementWords: ["because", "even though", "unless", "as long as"],
    cementDetails: [
      { word: "because / even though", role: "원인과 반전 복습", tip: "even though/although 뒤에는 절대 but을 붙이지 않고 쉼표로 연결합니다!" },
      { word: "unless / as long as", role: "조건의 양면 복습", tip: "부정 조건은 unless(~하지 않으면), 긍정 조건은 as long as(~하기만 하면)!" }
    ],
    chunks: [
      {
        en: "only to realize",
        ko: "결국 ~라는 걸 깨닫고",
        example: "I checked my calendar only to realize I had already finished Week 3."
      },
      {
        en: "I ended up ~ing",
        ko: "나는 결국 ~하게 되었다",
        example: "Instead of giving up, I ended up enjoying my ten-minute English habit."
      }
    ],
    quizzes: [
      {
        ko: "비록 문장이 예전보다 길어졌지만, 이제는 소리 내어 읽는 게 훨씬 편하다.",
        sentence: "______ the sentences are longer than before, reading them out loud feels much easier now.",
        answer: "Even though",
        options: ["Even though", "Because", "Unless", "So"],
        tip: "⚠️ even though / although와 but은 한 문장에 절대 동시 사용 금지!"
      },
      {
        ko: "매일 완벽할 필요는 없어. 포기하지 않고 계속하기만 하면 돼.",
        sentence: "You don't have to be perfect every day ______ you keep going without giving up.",
        answer: "as long as",
        options: ["unless", "as long as", "although", "only to realize"],
        tip: "2주차 without ~ing와 3주차 as long as를 결합한 멋진 복문입니다!"
      },
      {
        ko: "처음엔 어렵다고 생각했는데 알고 보니 기능어 몇 개가 문장을 다 이어 주고 있었다.",
        sentence: "I thought English was hard at first, but ______ a few cement words connect everything.",
        answer: "it turns out that",
        options: ["only to realize", "unless", "it turns out that", "as long as"],
        tip: "it turns out that = '알고 보니 ~였다'! 깨달음을 전할 때 자연스럽게 써 보세요."
      }
    ],
    parallelText: [
      {
        en: "Before I started Week 3, I usually spoke only in very short, broken sentences.",
        ko: "3주차를 시작하기 전에는 보통 아주 짧고 끊어지는 문장으로만 말했다."
      },
      {
        en: "Even though I knew many words, I felt stuck because I didn't know how to connect my thoughts.",
        ko: "비록 단어는 많이 알았지만, 생각을 어떻게 이어야 할지 몰라서 막막했다."
      },
      {
        en: "Instead of memorizing harder words, I practiced linking ideas with although, unless, and as long as.",
        ko: "더 어려운 단어를 외우는 대신에, although, unless, as long as로 생각을 잇는 연습을 했다."
      },
      {
        en: "Today I opened my notebook only to realize I had already written over a hundred English sentences.",
        ko: "오늘 노트를 펼쳤다가 내가 벌써 영어 문장을 100개 넘게 썼다는 걸 깨달았다."
      },
      {
        en: "It turns out that I ended up loving English as long as I build one clear sentence at a time.",
        ko: "알고 보니 한 번에 명확한 한 문장씩 조립하기만 하면 영어를 즐기게 된다는 걸 알게 되었다."
      }
    ],
    writing: {
      swap: [
        "Even though I was busy this week, I ended up finishing all seven days.",
        "I checked my old notes only to realize how much my English has grown.",
        "As long as I keep practicing before bed, I won't forget these chunks."
      ],
      fill: [
        "Even though it felt tricky at first,",
        "I opened my notes only to realize",
        "As long as I keep going, I will end up"
      ]
    }
  }
];

// 28일 전체 로드맵 메타데이터 (DAY 1~3은 학습 가능, DAY 4~28은 확장 슬롯)
const curriculumRoadmap = [
  { day: 1, week: 1, title: "이유와 양보의 연결", cementPreview: "because · although · unless" },
  { day: 2, week: 1, title: "대조와 선택의 연결", cementPreview: "while · instead of · whereas" },
  { day: 3, week: 1, title: "시간과 흐름의 연결", cementPreview: "until · as soon as · whenever" },
  { day: 4, week: 1, title: "시간의 앞뒤와 직전 표현", cementPreview: "before · already · just" },
  { day: 5, week: 1, title: "시간 소요와 지속의 연결", cementPreview: "until · still · yet" },
  { day: 6, week: 1, title: "인칭 대명사와 빈도 습관", cementPreview: "usually · hardly ever · myself" },
  { day: 7, week: 1, title: "1주차 총복습 · 시간과 나만의 루틴", cementPreview: "before · already · until · usually" },

  { day: 8, week: 2, title: "함께와 없이 — with / without", cementPreview: "with · without · without even ~ing" },
  { day: 9, week: 2, title: "대신 선택하기 — instead of", cementPreview: "instead of · instead of ~ing" },
  { day: 10, week: 2, title: "핵심 짚어주기 — what", cementPreview: "what · what I mean is · that's what I" },
  { day: 11, week: 2, title: "장소와 위치 연결 — where", cementPreview: "where · I'm not sure where" },
  { day: 12, week: 2, title: "망설임과 선택지 — whether", cementPreview: "whether · whether or not" },
  { day: 13, week: 2, title: "2주차 기능어 혼합 실전 훈련", cementPreview: "without · instead of · what · where · whether" },
  { day: 14, week: 2, title: "2주차 총복습 · 시간과 공간의 조립", cementPreview: "Week 1 + Week 2 Review" },

  { day: 15, week: 3, title: "이유와 결과의 방향 — because / that's why", cementPreview: "because · so · that's why" },
  { day: 16, week: 3, title: "반전의 시멘트 — although / even though", cementPreview: "although · even though (but 금지!)" },
  { day: 17, week: 3, title: "단호한 조건 — unless", cementPreview: "unless · unless you" },
  { day: 18, week: 3, title: "조건부 허용 — as long as", cementPreview: "as long as · so" },
  { day: 19, week: 3, title: "반전과 깨달음 — only to realize / it turns out that", cementPreview: "only to realize · it turns out that" },
  { day: 20, week: 3, title: "결국 ~하게 되다 — I ended up ~ing", cementPreview: "I ended up ~ing · although · so" },
  { day: 21, week: 3, title: "3주차 총복습 · 복문 점프 완성", cementPreview: "Week 1~3 Logic Review" },

  { day: 22, week: 4, title: "스토리텔링 시간 전환", cementPreview: "meanwhile · eventually · right after" },
  { day: 23, week: 4, title: "문제 해결과 대안 제시", cementPreview: "in that case · regardless of" },
  { day: 24, week: 4, title: "비즈니스·일상 설득 문장", cementPreview: "as far as · in terms of" },
  { day: 25, week: 4, title: "뉘앙스 살리는 강조 구문", cementPreview: "not only ~ but also · it is ~ that" },
  { day: 26, week: 4, title: "자연스러운 대화 이어가기", cementPreview: "speaking of · by the way · come to think of it" },
  { day: 27, week: 4, title: "긴 문장 호흡 조절하기", cementPreview: "whether ~ or · no matter how" },
  { day: 28, week: 4, title: "28일 완성 파이널 챌린지", cementPreview: "Final Master Review" }
];
