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
