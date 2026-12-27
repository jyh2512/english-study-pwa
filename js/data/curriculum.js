(function (global) {
  const GRADES = [
    { code: 'g3', label: '초등 3학년', short: '초3', band: 'junior', defaultAvatar: '🌷', focus: '그림·이모지 듣기 · 파닉스 짝맞추기 · 생활 표현 · 스티커' },
    { code: 'g4', label: '초등 4학년', short: '초4', band: 'junior', defaultAvatar: '🌻', focus: '시간·취미 그림 카드 · 파닉스 어휘 매칭 · 일상 대화 퀴즈' },
    { code: 'g5', label: '초등 5학년', short: '초5', band: 'upper', defaultAvatar: '🌿', focus: '교과 필수 플래시카드 · 문장 배열 · 짧은 리딩 + 빈칸' },
    { code: 'g6', label: '초등 6학년', short: '초6', band: 'upper', defaultAvatar: '🍀', focus: '초6 필수 어휘 · 시제/비교 문장 배열 · 교과 리딩 + 빈칸' },
    { code: 'm1', label: '중학 1학년', short: '중1', band: 'middle', defaultAvatar: '🛸', focus: '기초 시제·조동사 1분 퀴즈 · 자동 오답노트 · 실전 독해' },
    { code: 'm2', label: '중학 2학년', short: '중2', band: 'middle', defaultAvatar: '🚀', focus: '준동사·현재완료·수동태 1분 퀴즈 · 오답노트 · 실전 독해' },
    { code: 'm3', label: '중학 3학년', short: '중3', band: 'middle', defaultAvatar: '🌌', focus: '가정법·분사·관계사 1분 퀴즈 · 오답노트 · 심화 독해' }
  ];

  const TEXTBOOKS = [
    { id: 'common', name: '공통 기본 코스', short: '공통 기본', desc: '학년별 필수 단어·문법·독해 표준 구성' },
    { id: 'chunjae', name: '천재교육 (함순애·이재영)', short: '천재교육', desc: '천재 교과서 핵심 단원 어휘·지문·문법 반영' },
    { id: 'donga', name: '동아출판 (윤정미)', short: '동아출판', desc: '동아 교과서 핵심 단원 어휘·지문·문법 반영' },
    { id: 'ybm', name: 'YBM (김혜리·박준언·송미정)', short: 'YBM', desc: 'YBM 교과서 핵심 단원 어휘·지문·문법 반영' },
    { id: 'miraen', name: '미래엔 (최연희)', short: '미래엔', desc: '미래엔 교과서 핵심 단원 어휘·지문·문법 반영' },
    { id: 'visang', name: '비상교육 (김진완)', short: '비상교육', desc: '비상 교과서 핵심 단원 어휘·지문·문법 반영' }
  ];

  const DAILY_GOALS = [
    { xp: 15, label: '가볍게', time: '약 3분', emoji: '🌱' },
    { xp: 30, label: '보통 (추천)', time: '약 5~7분', emoji: '🔥' },
    { xp: 50, label: '튼튼하게', time: '약 10분', emoji: '🚀' },
    { xp: 80, label: '집중 도전', time: '약 15분', emoji: '🏆' }
  ];

  function getGradeMeta(code) {
    const normalized = code === 'g8' ? 'm2' : code;
    return GRADES.find((g) => g.code === normalized) || GRADES[0];
  }

  function getTextbookMeta(id) {
    return TEXTBOOKS.find((t) => t.id === id) || TEXTBOOKS[0];
  }

  /* =========================================================
     추가 4개 학년 기본 코스: 초4(g4), 초6(g6), 중1(m1), 중3(m3)
     ========================================================= */
  const Grade4Data = {
    units: [
      { id: 'u1', kicker: 'UNIT 1 · 초4 하루와 시간', title: '시간 묻고 답하기 · 취미 영어', icon: '🌻' },
      { id: 'u2', kicker: 'UNIT 2 · 초4 우리 동네와 계절', title: '장소·계절 어휘와 생활 대화', icon: '🚲' }
    ],
    stages: [
      {
        id: 'g4_s1', unitId: 'u1', stepNum: 1, type: 'cards', icon: '⏰',
        title: '시간·하루 일과 그림 카드', typeLabel: '그림·음성 단어 듣기',
        items: [
          { word: 'breakfast', phonics: 'br · 브렉퍼스트', meaning: '아침 식사', emoji: '🥞', example: 'It is time for breakfast.', exampleKo: '아침 먹을 시간이야.' },
          { word: 'clock', phonics: 'cl · 클락', meaning: '시계', emoji: '⏰', example: 'Look at the clock.', exampleKo: '시계를 봐.' },
          { word: 'soccer', phonics: 's · 사커', meaning: '축구', emoji: '⚽', example: 'Let us play soccer.', exampleKo: '우리 축구하자.' },
          { word: 'piano', phonics: 'p · 피애노', meaning: '피아노', emoji: '🎹', example: 'She plays the piano well.', exampleKo: '그녀는 피아노를 잘 쳐.' },
          { word: 'bicycle', phonics: 'b · 바이시클', meaning: '자전거', emoji: '🚲', example: 'I can ride a bicycle.', exampleKo: '나는 자전거를 탈 수 있어.' },
          { word: 'homework', phonics: 'h · 홈워크', meaning: '숙제', emoji: '📝', example: 'I do my homework at five.', exampleKo: '나는 5시에 숙제를 해.' }
        ]
      },
      {
        id: 'g4_s2', unitId: 'u1', stepNum: 2, type: 'match', icon: '🧩',
        title: '시간·취미 단어 짝 맞추기', typeLabel: '그림 ↔ 영단어 매칭',
        rounds: [
          {
            instruction: '하루 일과 그림과 알맞은 영단어를 연결해요!',
            pairs: [
              { id: 'g4p1', left: '🥞 아침 식사', right: 'breakfast', speak: 'breakfast' },
              { id: 'g4p2', left: '⏰ 시계', right: 'clock', speak: 'clock' },
              { id: 'g4p3', left: '⚽ 축구', right: 'soccer', speak: 'soccer' },
              { id: 'g4p4', left: '🚲 자전거', right: 'bicycle', speak: 'bicycle' }
            ]
          },
          {
            instruction: '취미와 학교 생활 단어를 짝지어 보세요!',
            pairs: [
              { id: 'g4p5', left: '🎹 피아노', right: 'piano', speak: 'piano' },
              { id: 'g4p6', left: '📝 숙제', right: 'homework', speak: 'homework' },
              { id: 'g4p7', left: '🎨 그림 그리기', right: 'drawing', speak: 'drawing' },
              { id: 'g4p8', left: '🏊 수영하기', right: 'swimming', speak: 'swimming' }
            ]
          }
        ]
      },
      {
        id: 'g4_s3', unitId: 'u1', stepNum: 3, type: 'quiz', icon: '💬',
        title: '시간·제안 생활 대화 퀴즈', typeLabel: '초4 생활 표현 퀴즈',
        questions: [
          {
            id: 'g4_q1', emoji: '⏰',
            situation: '지금 몇 시인지 영어로 물어볼 때 쓰는 표현은?',
            speakText: 'What time is it?',
            choices: ['What time is it?', 'What color is it?', 'Who is she?'],
            answerIndex: 0,
            translation: 'What time is it? = 지금 몇 시예요?',
            explanation: '시간(time)을 물어볼 때는 "What time is it?"이라고 해요.',
            tip: 'time = 시간! "What time ~?"은 무조건 시간 질문이에요.'
          },
          {
            id: 'g4_q2', emoji: '⚽',
            situation: '친구에게 "우리 같이 축구하자!"라고 제안하려면?',
            speakText: "Let's play soccer.",
            choices: ['I am soccer.', "Let's play soccer.", 'Close the soccer.'],
            answerIndex: 1,
            translation: "Let's play soccer. = 우리 축구하자!",
            explanation: "Let's + 동사원형은 '~하자!'라고 친구에게 즐겁게 제안할 때 써요.",
            tip: "Let's = 우리 같이 ~하자! 운동 앞에는 play를 붙여요."
          },
          {
            id: 'g4_q3', emoji: '🚲',
            situation: '"나는 자전거를 탈 수 있어요."라고 말하려면?',
            speakText: 'I can ride a bicycle.',
            choices: ['I can ride a bicycle.', 'I eat a bicycle.', 'It is a clock.'],
            answerIndex: 0,
            translation: 'I can ride a bicycle. = 나는 자전거를 탈 수 있어요.',
            explanation: 'can은 "~할 수 있다"는 뜻이고, 자전거를 타다는 ride a bicycle이에요.',
            tip: 'can + 동사원형 = ~할 수 있다!'
          },
          {
            id: 'g4_q4', emoji: '🥞',
            situation: '"점심 먹을 시간이에요!"를 영어로 하면?',
            speakText: "It's time for lunch.",
            choices: ["It's time for lunch.", "I'm sorry.", 'See you tomorrow.'],
            answerIndex: 0,
            translation: "It's time for lunch. = 점심 먹을 시간이에요.",
            explanation: "It's time for + 명사 는 '~할 시간이다'라는 초4 필수 표현이에요.",
            tip: "It's time for breakfast(아침) / lunch(점심) / bed(잘 시간)!"
          }
        ]
      },
      {
        id: 'g4_s4', unitId: 'u2', stepNum: 4, type: 'cards', icon: '🌸',
        title: '계절·장소 그림 카드', typeLabel: '그림·음성 단어 듣기',
        items: [
          { word: 'spring', phonics: 'spr · 스프링', meaning: '봄', emoji: '🌸', example: 'Spring is warm.', exampleKo: '봄은 따뜻해요.' },
          { word: 'summer', phonics: 's · 서머', meaning: '여름', emoji: '🏖️', example: 'I like summer.', exampleKo: '나는 여름을 좋아해요.' },
          { word: 'autumn', phonics: 'au · 오텀', meaning: '가을', emoji: '🍁', example: 'Autumn leaves are red.', exampleKo: '가을 나뭇잎은 빨개요.' },
          { word: 'winter', phonics: 'w · 윈터', meaning: '겨울', emoji: '⛄', example: 'It snows in winter.', exampleKo: '겨울에는 눈이 와요.' },
          { word: 'park', phonics: 'p · 파크', meaning: '공원', emoji: '🌳', example: 'Let us go to the park.', exampleKo: '우리 공원에 가자.' },
          { word: 'bakery', phonics: 'b · 베이커리', meaning: '빵집', emoji: '🥐', example: 'The bakery is near my house.', exampleKo: '그 빵집은 우리 집 근처에 있어.' }
        ]
      },
      {
        id: 'g4_s5', unitId: 'u2', stepNum: 5, type: 'match', icon: '🍁',
        title: '사계절·장소 짝 맞추기', typeLabel: '어휘 매칭 게임',
        rounds: [
          {
            instruction: '사계절 그림과 영어 이름을 연결해요!',
            pairs: [
              { id: 'g4p9', left: '🌸 봄', right: 'spring', speak: 'spring' },
              { id: 'g4p10', left: '🏖️ 여름', right: 'summer', speak: 'summer' },
              { id: 'g4p11', left: '🍁 가을', right: 'autumn', speak: 'autumn' },
              { id: 'g4p12', left: '⛄ 겨울', right: 'winter', speak: 'winter' }
            ]
          },
          {
            instruction: '우리 동네 장소를 영어로 짝지어 보세요!',
            pairs: [
              { id: 'g4p13', left: '🌳 공원', right: 'park', speak: 'park' },
              { id: 'g4p14', left: '🥐 빵집', right: 'bakery', speak: 'bakery' },
              { id: 'g4p15', left: '🏫 학교', right: 'school', speak: 'school' },
              { id: 'g4p16', left: '🏥 병원', right: 'hospital', speak: 'hospital' }
            ]
          }
        ]
      },
      {
        id: 'g4_s6', unitId: 'u2', stepNum: 6, type: 'quiz', icon: '🗺️',
        title: '길 묻기·계절 대화 퀴즈', typeLabel: '초4 생활 표현 퀴즈',
        questions: [
          {
            id: 'g4_q5', emoji: '🗺️',
            situation: '공원이 어디에 있는지 물어볼 때 쓰는 표현은?',
            speakText: 'Where is the park?',
            choices: ['Where is the park?', 'How old is the park?', 'What is your name?'],
            answerIndex: 0,
            translation: 'Where is the park? = 공원이 어디에 있나요?',
            explanation: '장소를 물을 때는 "어디"를 뜻하는 Where로 질문을 시작해요.',
            tip: 'Where = 어디! "Where is ~?" = ~가 어디에 있나요?'
          },
          {
            id: 'g4_q6', emoji: '⛄',
            situation: '"겨울에는 눈이 오고 추워요."에 어울리는 문장은?',
            speakText: 'It is cold and snowy.',
            choices: ['It is hot and sunny.', 'It is cold and snowy.', 'I like apples.'],
            answerIndex: 1,
            translation: 'It is cold and snowy. = 춥고 눈이 와요.',
            explanation: 'cold(추운)와 snowy(눈 오는)가 겨울 날씨를 잘 설명해요.',
            tip: '날씨를 말할 땐 항상 "It is ~"로 시작해요.'
          },
          {
            id: 'g4_q7', emoji: '🛍️',
            situation: '가게에서 "이거 얼마예요?"라고 물어볼 때는?',
            speakText: 'How much is it?',
            choices: ['How much is it?', 'How are you?', 'Good morning!'],
            answerIndex: 0,
            translation: 'How much is it? = 이거 얼마예요?',
            explanation: '가격을 물어볼 때는 "How much is it?"이라고 해요.',
            tip: 'How much = 얼마예요? (가격 질문 필수 표현!)'
          },
          {
            id: 'g4_q8', emoji: '🙌',
            situation: '"물론이지! 도와줄게."라고 기분 좋게 답할 때는?',
            speakText: 'Sure! I can help you.',
            choices: ['No, thank you.', 'Sure! I can help you.', 'Good night.'],
            answerIndex: 1,
            translation: 'Sure! I can help you. = 물론이지! 내가 도와줄게.',
            explanation: 'Sure는 "물론이지!"라는 기분 좋은 승낙 표현이에요.',
            tip: 'help you = 너를 돕다!'
          }
        ]
      }
    ]
  };

  const Grade6Data = {
    units: [
      { id: 'u1', kicker: 'UNIT 1 · 초6 핵심 표현', title: '진로·건강·비교 표현 익히기', icon: '🍀' },
      { id: 'u2', kicker: 'UNIT 2 · 초6 예비 중등', title: '과거 경험·환경 지킴이 리딩', icon: '🌍' }
    ],
    stages: [
      {
        id: 'g6_s1', unitId: 'u1', stepNum: 1, type: 'flashcards', icon: '🃏',
        title: '초6 필수 영단어 1', typeLabel: '교과 필수 플래시카드',
        cards: [
          { word: 'healthy', pos: '형용사', meaning: '건강한', example: 'Eating vegetables keeps you healthy.', exampleKo: '채소를 먹으면 건강을 유지할 수 있어.' },
          { word: 'scientist', pos: '명사', meaning: '과학자', example: 'I want to be a scientist.', exampleKo: '나는 과학자가 되고 싶어.' },
          { word: 'festival', pos: '명사', meaning: '축제', example: 'Our school festival is on Friday.', exampleKo: '우리 학교 축제는 금요일이야.' },
          { word: 'heavier', pos: '형용사(비교급)', meaning: '더 무거운', example: 'This box is heavier than that one.', exampleKo: '이 상자가 저것보다 더 무거워.' },
          { word: 'museum', pos: '명사', meaning: '박물관', example: 'We visited the history museum.', exampleKo: '우리는 역사 박물관에 방문했어.' },
          { word: 'medicine', pos: '명사', meaning: '약', example: 'Take this medicine and get some rest.', exampleKo: '이 약을 먹고 좀 쉬어.' }
        ]
      },
      {
        id: 'g6_s2', unitId: 'u1', stepNum: 2, type: 'sentence', icon: '🧱',
        title: '장래희망·비교 문장 배열', typeLabel: '단어 카드 문장 만들기',
        items: [
          {
            id: 'g6_sen1', korean: '나는 미래에 과학자가 되고 싶어요.',
            answer: ['I', 'want', 'to', 'be', 'a', 'scientist.'],
            hint: 'want to be (~가 되고 싶다) 패턴을 기억하세요!',
            explanation: 'want to be + 직업 = "~가 되고 싶다"라는 초6 핵심 장래희망 표현이에요.',
            tip: 'want 다음에는 꼭 "to + 동사원형"이 와요!'
          },
          {
            id: 'g6_sen2', korean: '기린이 코끼리보다 더 키가 커요.',
            answer: ['A', 'giraffe', 'is', 'taller', 'than', 'an', 'elephant.'],
            hint: '비교급(taller) + than (~보다) 순서로 놓아 보세요.',
            explanation: '형용사에 -er을 붙이고 뒤에 than을 쓰면 "~보다 더 ~한"이 돼요.',
            tip: '비교 공식: A is [형용사-er] than B!'
          },
          {
            id: 'g6_sen3', korean: '너는 왜 그렇게 신이 났니?',
            answer: ['Why', 'are', 'you', 'so', 'excited?'],
            hint: '이유를 묻는 Why가 맨 앞에 와요.',
            explanation: 'Why are you ~? 는 "너는 왜 ~하니?"라고 이유를 물을 때 써요.',
            tip: 'Why로 물으면 보통 Because(왜냐하면)로 대답해요!'
          },
          {
            id: 'g6_sen4', korean: '감기에 걸렸을 때는 따뜻한 물을 많이 마시세요.',
            answer: ['Drink', 'lots', 'of', 'warm', 'water.'],
            hint: '조언하는 명령문은 동사원형(Drink)으로 시작해요.',
            explanation: '동사원형으로 시작하면 "~하세요"라는 조언·명령문이 돼요.',
            tip: 'lots of = 많은 (= a lot of)'
          }
        ]
      },
      {
        id: 'g6_s3', unitId: 'u1', stepNum: 3, type: 'reading', icon: '📖',
        title: '짧은 리딩 · 나의 꿈과 건강', typeLabel: '리딩 + 빈칸 채우기',
        titleEn: 'My Dream and Healthy Habits',
        fullText: 'My dream is to be a scientist who helps people. To make my dream come true, I try to stay healthy every day. I eat fresh fruit, sleep early, and exercise for thirty minutes. Last week, I visited the science museum with my class and learned many amazing facts.',
        translation: '나의 꿈은 사람들을 돕는 과학자가 되는 것입니다. 꿈을 이루기 위해 매일 건강을 유지하려고 노력해요. 신선한 과일을 먹고 일찍 자고 30분씩 운동해요. 지난주에는 반 친구들과 과학 박물관에 가서 놀라운 사실들을 많이 배웠어요.',
        questions: [
          {
            id: 'g6_r1', sentenceBefore: 'My dream is to be a', sentenceAfter: 'who helps people.',
            prompt: '"과학자"를 뜻하는 알맞은 단어는?',
            choices: ['scientist', 'sandwich', 'umbrella'], answerIndex: 0,
            translation: '나의 꿈은 사람들을 돕는 과학자가 되는 것입니다.',
            explanation: 'science(과학) + -ist(사람) = scientist(과학자)예요.',
            tip: '뒤에 -ist가 붙으면 보통 직업/전문가(artist, pianist, scientist)를 뜻해요!'
          },
          {
            id: 'g6_r2', sentenceBefore: 'I try to stay', sentenceAfter: 'every day.',
            prompt: '"건강한"을 뜻하는 단어는?',
            choices: ['heavy', 'healthy', 'angry'], answerIndex: 1,
            translation: '나는 매일 건강한 상태를 유지하려고 노력해요.',
            explanation: 'health(건강) + -y = healthy(건강한)예요.',
            tip: 'stay healthy = 건강을 유지하다!'
          },
          {
            id: 'g6_r3', sentenceBefore: 'Last week, I visited the science', sentenceAfter: 'with my class.',
            prompt: '과학 전시를 보러 가는 "박물관"은?',
            choices: ['kitchen', 'museum', 'bedroom'], answerIndex: 1,
            translation: '지난주에 반 친구들과 과학 박물관에 방문했어요.',
            explanation: 'museum은 전시품을 보는 "박물관"이에요.',
            tip: 'Last week(지난주)가 있어서 과거형 visited를 썼어요.'
          }
        ]
      },
      {
        id: 'g6_s4', unitId: 'u2', stepNum: 4, type: 'flashcards', icon: '🌍',
        title: '초6 필수 영단어 2 (지구 지키기)', typeLabel: '교과 필수 플래시카드',
        cards: [
          { word: 'recycle', pos: '동사', meaning: '재활용하다', example: 'We should recycle plastic bottles.', exampleKo: '우리는 플라스틱 병을 재활용해야 해.' },
          { word: 'protect', pos: '동사', meaning: '보호하다', example: 'Let us protect our Earth.', exampleKo: '우리 지구를 보호하자.' },
          { word: 'energy', pos: '명사', meaning: '에너지', example: 'Turn off the light to save energy.', exampleKo: '에너지를 아끼기 위해 불을 꺼.' },
          { word: 'planet', pos: '명사', meaning: '행성, 지구', example: 'Earth is a beautiful planet.', exampleKo: '지구는 아름다운 행성이야.' },
          { word: 'experience', pos: '명사', meaning: '경험', example: 'It was a great experience.', exampleKo: '정말 멋진 경험이었어.' },
          { word: 'proud', pos: '형용사', meaning: '자랑스러운', example: 'I am proud of my team.', exampleKo: '나는 우리 팀이 자랑스러워.' }
        ]
      },
      {
        id: 'g6_s5', unitId: 'u2', stepNum: 5, type: 'sentence', icon: '♻️',
        title: '지구 보호·해야 할 일 문장 배열', typeLabel: '단어 카드 문장 만들기',
        items: [
          {
            id: 'g6_sen5', korean: '우리는 지구를 보호해야 해요.',
            answer: ['We', 'should', 'protect', 'our', 'Earth.'],
            hint: 'should(~해야 한다) + 동사원형 순서예요.',
            explanation: 'should는 "~해야 한다"는 조언·의무를 나타내며 뒤에 동사원형이 와요.',
            tip: 'should + 동사원형 = ~해야 한다!'
          },
          {
            id: 'g6_sen6', korean: '방에서 나올 때 불을 끄세요.',
            answer: ['Turn', 'off', 'the', 'lights.'],
            hint: '끄다는 Turn off예요.',
            explanation: 'turn on은 켜다, turn off는 끄다예요.',
            tip: 'on(켜기) ↔ off(끄기)를 짝으로 외우면 쉬워요!'
          },
          {
            id: 'g6_sen7', korean: '우리는 종이와 병을 재활용할 수 있어요.',
            answer: ['We', 'can', 'recycle', 'paper', 'and', 'bottles.'],
            hint: 'We can recycle ~ 로 시작해 보세요.',
            explanation: 'can recycle은 "재활용할 수 있다"는 뜻이에요.',
            tip: 're-(다시) + cycle(순환) = recycle(재활용하다)!'
          },
          {
            id: 'g6_sen8', korean: '나는 너의 노력이 정말 자랑스러워.',
            answer: ['I', 'am', 'proud', 'of', 'you.'],
            hint: 'be proud of ~ (~을 자랑스러워하다)',
            explanation: 'be proud of는 "~을 자랑스러워하다"라는 꼭 외워야 할 표현이에요.',
            tip: 'proud와 of는 단짝 친구! (proud of)'
          }
        ]
      },
      {
        id: 'g6_s6', unitId: 'u2', stepNum: 6, type: 'reading', icon: '🌱',
        title: '짧은 리딩 · 지구를 위한 작은 약속', typeLabel: '리딩 + 빈칸 채우기',
        titleEn: 'Small Promises for Our Planet',
        fullText: 'Earth is our only home, so we should protect our planet together. First, we can save energy by turning off lights when we leave a room. Second, we should recycle paper, cans, and plastic bottles. Even small actions can make us proud!',
        translation: '지구는 우리의 유일한 집이므로 함께 행성을 보호해야 해요. 첫째, 방을 나갈 때 불을 꺼서 에너지를 아낄 수 있어요. 둘째, 종이, 캔, 플라스틱 병을 재활용해야 해요. 작은 실천도 우리를 자랑스럽게 만들 수 있답니다!',
        questions: [
          {
            id: 'g6_r4', sentenceBefore: 'We should', sentenceAfter: 'our planet together.',
            prompt: '"보호하다"라는 뜻의 동사는?',
            choices: ['protect', 'forget', 'drop'], answerIndex: 0,
            translation: '우리는 함께 우리 행성을 보호해야 해요.',
            explanation: 'protect는 소중한 것을 "보호하다, 지키다"라는 뜻이에요.',
            tip: 'should 뒤에는 동사원형 protect!'
          },
          {
            id: 'g6_r5', sentenceBefore: 'We can save', sentenceAfter: 'by turning off lights.',
            prompt: '불을 꺼서 아낄 수 있는 것은?',
            choices: ['homework', 'energy', 'weather'], answerIndex: 1,
            translation: '불을 끔으로써 에너지를 절약할 수 있어요.',
            explanation: 'save energy = 에너지를 절약하다!',
            tip: 'save는 "구하다" 말고도 "아끼다, 절약하다" 뜻이 자주 나와요.'
          },
          {
            id: 'g6_r6', sentenceBefore: 'We should', sentenceAfter: 'paper, cans, and plastic bottles.',
            prompt: '"재활용하다"에 알맞은 단어는?',
            choices: ['recycle', 'borrow', 'shout'], answerIndex: 0,
            translation: '우리는 종이, 캔, 플라스틱 병을 재활용해야 해요.',
            explanation: '분리배출해서 다시 쓰는 것이 recycle(재활용하다)이에요.',
            tip: 're-(다시) + cycle = 재활용!'
          }
        ]
      }
    ]
  };

  const Middle1Data = {
    units: [
      { id: 'u1', kicker: 'UNIT 1 · 중1 내신 기초 탄탄', title: 'be동사·일반동사·시제 1분 퀴즈 & 독해', icon: '🛸' },
      { id: 'u2', kicker: 'UNIT 2 · 중1 문장 완성', title: '과거형·조동사·전치사 & 실전 독해', icon: '📗' }
    ],
    stages: [
      {
        id: 'm1_s1', unitId: 'u1', stepNum: 1, type: 'timed_quiz', icon: '⏱️',
        title: '중1 핵심 문법 1분 퀴즈 1', typeLabel: 'be동사 · 일반동사 · 3인칭 단수', timeLimitSec: 60,
        questions: [
          {
            id: 'm1_q1', category: '일반동사 3인칭 단수',
            question: 'My sister ( _____ ) to school by bus every morning.',
            choices: ['go', 'goes', 'going', 'went'], answerIndex: 1,
            translation: '내 여동생은 매일 아침 버스를 타고 학교에 가요.',
            explanation: '주어가 나(I)·너(you)가 아닌 한 명(My sister)이고, 매일 반복되는 현재 습관이라 동사 뒤에 -es를 붙여 goes를 써요.',
            tip: '주어가 he/she/it(한 명·한 개) + 현재형이면 동사에 -s/-es를 꼭 붙여요!',
            wrongTrap: 'go는 I/you/we/they 뒤에 쓰고, went는 어제 같은 과거에 써요.'
          },
          {
            id: 'm1_q2', category: '일반동사 의문문',
            question: '( _____ ) you like spicy food?',
            choices: ['Are', 'Do', 'Does', 'Is'], answerIndex: 1,
            translation: '너는 매운 음식을 좋아하니?',
            explanation: '문장 안에 like(좋아하다) 같은 일반동사가 있을 때는 질문 맨 앞에 Do나 Does를 써요. 주어가 you이므로 Do가 정답이에요!',
            tip: '일반동사 질문 = Do/Does로 시작! be동사(Are)와 일반동사(like)는 같이 안 써요.',
            wrongTrap: 'Are you like...? 라고 많이 실수하지만, 일반동사가 있으면 Do를 써야 해요!'
          },
          {
            id: 'm1_q3', category: '현재진행형',
            question: 'Look! The kids ( _____ ) soccer in the yard right now.',
            choices: ['play', 'plays', 'are playing', 'is playing'], answerIndex: 2,
            translation: '봐! 아이들이 지금 마당에서 축구를 하고 있어.',
            explanation: 'Look!과 right now(지금 당장)가 있어서 "지금 ~하는 중이다"라는 현재진행형(be동사 + -ing)을 써요. The kids는 여러 명(복수)이라 are playing이 맞아요.',
            tip: '지금 하는 중 = am/are/is + 동사-ing! 여러 명이면 are!',
            wrongTrap: 'is playing은 한 명(he/she/the kid)일 때만 써요.'
          },
          {
            id: 'm1_q4', category: '부정문',
            question: 'Minjun ( _____ ) watch TV on weekdays.',
            choices: ["don't", "doesn't", "isn't", "aren't"], answerIndex: 1,
            translation: '민준이는 평일에 TV를 보지 않아요.',
            explanation: 'watch(보다)라는 일반동사의 부정문이에요. 주어 Minjun은 한 명(3인칭 단수)이므로 doesn\'t + 동사원형을 써요.',
            tip: '한 명(he/she/민준) + 일반동사 부정 = doesn\'t + 원래 모양!',
            wrongTrap: "don't는 I/you/복수 주어 뒤에 써요."
          },
          {
            id: 'm1_q5', category: 'There is / are',
            question: 'There ( _____ ) three cute puppies in the basket.',
            choices: ['is', 'are', 'am', 'has'], answerIndex: 1,
            translation: '바구니 안에 귀여운 강아지 세 마리가 있어요.',
            explanation: '"~가 있다"를 말할 때 There is/are를 써요. 뒤에 나오는 명사가 three puppies(세 마리, 복수)이므로 are가 정답이에요.',
            tip: 'There 뒤의 is/are는 바로 뒤에 오는 물건이 1개(is)인지 여러 개(are)인지 보고 골라요!'
          }
        ]
      },
      {
        id: 'm1_s2', unitId: 'u1', stepNum: 2, type: 'reading', icon: '📰',
        title: '중1 실전 독해 1 · 내 작은 정원', typeLabel: '짧은 실전 독해 (3문제)',
        titleEn: 'My Little Balcony Garden',
        passage: 'I love growing plants on our apartment balcony. Every morning before school, I water my cherry tomato plants and check their leaves. Taking care of plants teaches me patience because they grow slowly day by day. Last Sunday, I finally picked five bright red tomatoes and made a fresh salad for my family!',
        translation: '나는 아파트 베란다에서 식물을 키우는 것을 정말 좋아해요. 매일 아침 학교에 가기 전에 방울토마토 화분에 물을 주고 잎을 살펴봐요. 식물은 하루하루 천천히 자라기 때문에 식물을 돌보면서 인내심을 배워요. 지난 일요일에는 마침내 빨간 방울토마토 다섯 개를 따서 가족을 위해 신선한 샐러드를 만들었어요!',
        vocab: 'balcony: 베란다 · water: (동사) 물을 주다 · patience: 인내심 · pick: (열매를) 따다',
        questions: [
          {
            id: 'm1_r1_1', category: '독해·세부내용',
            question: '글쓴이가 매일 아침 등교 전에 하는 일은 무엇인가요?',
            choices: ['방울토마토에 물을 주고 잎을 살핀다.', '시장에서 샐러드를 사 온다.', '공원에서 강아지를 산책시킨다.', '친구와 전화 통화를 한다.'],
            answerIndex: 0,
            translation: 'Every morning before school, I water my cherry tomato plants and check their leaves.',
            explanation: '둘째 문장에서 매일 아침 학교 가기 전에 방울토마토에 물을 주고(water) 잎을 확인한다(check)고 직접 나와 있어요.',
            tip: '여기서 water는 명사 "물"이 아니라 동사 "물을 주다"로 쓰였어요!'
          },
          {
            id: 'm1_r1_2', category: '독해·이유',
            question: '글쓴이가 식물을 돌보며 인내심(patience)을 배우는 이유는?',
            choices: ['화분이 너무 무거워서', '식물이 하루하루 천천히 자라기 때문에', '물이 너무 차가워서', '벌레가 많아서'],
            answerIndex: 1,
            translation: 'because they grow slowly day by day = 그것들이 하루하루 천천히 자라기 때문에',
            explanation: 'because(왜냐하면) 바로 뒤에 "they grow slowly day by day(하루하루 천천히 자란다)"라고 이유가 나와 있어요.',
            tip: '독해에서 이유를 물을 땐 지문 속 because 뒤를 먼저 찾으면 정답이 바로 보여요!'
          },
          {
            id: 'm1_r1_3', category: '독해·내용일치',
            question: '지난 일요일에 글쓴이가 가족을 위해 만든 음식은?',
            choices: ['토마토 파스타', '신선한 샐러드', '사과 파이', '치즈 샌드위치'],
            answerIndex: 1,
            translation: 'made a fresh salad for my family = 가족을 위해 신선한 샐러드를 만들었다',
            explanation: '마지막 문장에 빨간 토마토 5개를 따서 fresh salad를 만들었다고 나와 있어요.',
            tip: 'made는 make(만들다)의 과거형이에요.'
          }
        ]
      },
      {
        id: 'm1_s3', unitId: 'u1', stepNum: 3, type: 'timed_quiz', icon: '⚡',
        title: '중1 핵심 문법 1분 퀴즈 2', typeLabel: '과거시제 · 조동사 · 전치사', timeLimitSec: 60,
        questions: [
          {
            id: 'm1_q6', category: '불규칙 과거형',
            question: 'Yesterday, I ( _____ ) a really interesting movie with my dad.',
            choices: ['see', 'sees', 'saw', 'seeing'], answerIndex: 2,
            translation: '어제 나는 아빠와 정말 재미있는 영화를 보았다.',
            explanation: 'Yesterday(어제)는 이미 지나간 과거예요! see(보다)의 과거형은 불규칙하게 변하는 saw예요.',
            tip: 'see - saw (보다 - 보았다), go - went, eat - ate는 중1 필수 불규칙 과거형이에요!'
          },
          {
            id: 'm1_q7', category: '과거 부정문',
            question: 'She ( _____ ) finish her homework last night.',
            choices: ["didn't", "doesn't", "wasn't", "don't"], answerIndex: 0,
            translation: '그녀는 어젯밤에 숙제를 끝내지 못했다.',
            explanation: 'last night(어젯밤)은 과거이고, finish는 일반동사예요. 과거에 "~하지 않았다"는 주어에 상관없이 didn\'t + 동사원형을 써요.',
            tip: '과거 부정 공식: didn\'t + 동사원형! (didn\'t finished라고 -ed를 또 붙이면 안 돼요!)'
          },
          {
            id: 'm1_q8', category: '조동사(미래)',
            question: 'It will ( _____ ) warm and sunny tomorrow.',
            choices: ['is', 'are', 'be', 'was'], answerIndex: 2,
            translation: '내일은 따뜻하고 맑을 거예요.',
            explanation: 'will(~할 것이다), can, must 같은 조동사 뒤에는 반드시 동사의 원래 모습(동사원형)이 와야 해요. is/are의 원래 모습은 be예요!',
            tip: '조동사(will, can, should, must) 뒤에는 무조건 동사원형! am/is/are의 원형은 be!'
          },
          {
            id: 'm1_q9', category: '시간 전치사',
            question: 'Our English club meets ( _____ ) Monday afternoons.',
            choices: ['in', 'on', 'at', 'to'], answerIndex: 1,
            translation: '우리 영어 동아리는 월요일 오후마다 모여요.',
            explanation: '요일(Monday)이나 특정 날짜 앞에는 전치사 on을 써요.',
            tip: '시간 전치사 3총사: at(시각: at 7) · on(요일/날짜: on Monday) · in(달/계절/연도: in May)!'
          },
          {
            id: 'm1_q10', category: '필수 숙어',
            question: 'Please listen ( ___ ) the teacher carefully.',
            choices: ['at', 'to', 'in', 'for'], answerIndex: 1,
            translation: '선생님 말씀을 주의 깊게 들어 주세요.',
            explanation: '"~을 듣다"라고 할 때 listen 뒤에는 항상 전치사 to가 함께 다녀요.',
            tip: 'listen to + 대상 = ~을 귀 기울여 듣다!'
          }
        ]
      },
      {
        id: 'm1_s4', unitId: 'u2', stepNum: 4, type: 'reading', icon: '🐶',
        title: '중1 실전 독해 2 · 도서관의 강아지', typeLabel: '짧은 실전 독해 (3문제)',
        titleEn: 'Reading to a Dog at the Library',
        passage: 'Some libraries in the United States have a special program for shy students. Children sit on a soft rug and read storybooks aloud to a friendly dog. Why do kids love this program? Dogs never laugh when a child makes a mistake. They just sit quietly and listen. Soon, the children feel relaxed and become much better readers!',
        translation: '미국의 일부 도서관에는 수줍음이 많은 학생들을 위한 특별한 프로그램이 있어요. 아이들은 부드러운 러그에 앉아 친절한 강아지에게 동화책을 소리 내어 읽어 줍니다. 아이들이 왜 이 프로그램을 좋아할까요? 강아지는 아이가 실수해도 절대 비웃지 않거든요. 그저 조용히 앉아 들어 줍니다. 곧 아이들은 긴장이 풀리고 훨씬 더 잘 읽는 독자가 된답니다!',
        vocab: 'shy: 수줍은 · aloud: 소리 내어 · laugh: 웃다 · make a mistake: 실수하다 · relaxed: 편안한',
        questions: [
          {
            id: 'm1_r2_1', category: '독해·대상',
            question: '이 도서관 프로그램은 주로 어떤 학생들을 위해 만들어졌나요?',
            choices: ['수줍음이 많은 학생들', '강아지를 무서워하는 학생들', '수학 대회를 준비하는 학생들', '운동선수들'],
            answerIndex: 0,
            translation: 'a special program for shy students = 수줍음이 많은 학생들을 위한 특별 프로그램',
            explanation: '첫 문장에서 "for shy students(수줍은 학생들을 위한)"라고 분명하게 밝히고 있어요.',
            tip: 'for + 사람 = ~를 위한!'
          },
          {
            id: 'm1_r2_2', category: '독해·이유',
            question: '아이들이 강아지에게 책 읽어 주기를 좋아하는 이유는?',
            choices: ['강아지가 대신 책을 읽어 주어서', '실수해도 비웃지 않고 조용히 들어 주어서', '도서관에서 간식을 주어서', '책을 안 읽어도 되어서'],
            answerIndex: 1,
            translation: 'Dogs never laugh when a child makes a mistake.',
            explanation: '강아지가 실수를 비웃지 않고 조용히 들어 주기 때문에 아이들이 편안함을 느껴요.',
            tip: 'never = 결코 ~하지 않다!'
          },
          {
            id: 'm1_r2_3', category: '독해·결과',
            question: '이 프로그램에 참여한 아이들에게 나타난 변화는?',
            choices: ['책을 더 싫어하게 되었다.', '긴장이 풀리고 책을 훨씬 더 잘 읽게 되었다.', '도서관에 가지 않게 되었다.', '목소리가 작아졌다.'],
            answerIndex: 1,
            translation: 'the children feel relaxed and become much better readers!',
            explanation: '마지막 문장에서 마음이 편안해지고(feel relaxed) 훨씬 더 잘 읽는 독자가 된다(become much better readers)고 했어요.',
            tip: 'better는 good(좋은)의 비교급("더 나은")이에요.'
          }
        ]
      },
      {
        id: 'm1_s5', unitId: 'u2', stepNum: 5, type: 'timed_quiz', icon: '🎯',
        title: '중1 핵심 문법 1분 퀴즈 3', typeLabel: '감각동사 · 명사 · 의문사', timeLimitSec: 60,
        questions: [
          {
            id: 'm1_q11', category: '감각동사',
            question: 'This blueberry muffin smells so ( _____ )!',
            choices: ['sweet', 'sweetly', 'sweetness', 'sweets'], answerIndex: 0,
            translation: '이 블루베리 머핀은 정말 달콤한 냄새가 나!',
            explanation: 'look(보이다), smell(냄새나다), sound(들리다), taste(맛나다), feel(느껴지다) 같은 감각동사 뒤에는 부사(-ly)가 아니라 형용사(sweet)를 써요!',
            tip: '감각동사(보고·듣고·냄새·맛·느낌) 뒤엔 무조건 형용사! (-ly 붙이면 오답!)'
          },
          {
            id: 'm1_q12', category: '의문사',
            question: '( _____ ) backpack is this? — It is Jiwon\'s.',
            choices: ['Who', 'Whose', 'What', 'Where'], answerIndex: 1,
            translation: '이건 누구의 가방이니? — 지원이 거야.',
            explanation: '대답이 "지원이의 것(Jiwon\'s)"이므로 "누구의"를 묻는 Whose가 정답이에요.',
            tip: 'Who(누구) vs Whose(누구의)! 뒤에 명사(backpack)가 바로 오면 Whose!'
          },
          {
            id: 'm1_q13', category: '명령문',
            question: '( _____ ) run in the hallway. It is dangerous.',
            choices: ["Don't", "Doesn't", "Not", "No"], answerIndex: 0,
            translation: '복도에서 뛰지 마세요. 위험해요.',
            explanation: '"~하지 마세요"라는 금지 명령문은 주어 없이 맨 앞에 Don\'t + 동사원형을 써요.',
            tip: '하지 마! = Don\'t + 동사원형!'
          },
          {
            id: 'm1_q14', category: '인칭대명사 목적격',
            question: 'My aunt gave ( _____ ) a warm scarf for winter.',
            choices: ['I', 'my', 'me', 'mine'], answerIndex: 2,
            translation: '고모가 나에게 겨울용 따뜻한 목도리를 주셨다.',
            explanation: '동사 gave(주었다) 뒤에 "~에게" 자리이므로 목적격 me가 맞아요.',
            tip: 'I(나는) - my(나의) - me(나를/나에게) - mine(나의 것)!'
          }
        ]
      },
      {
        id: 'm1_s6', unitId: 'u2', stepNum: 6, type: 'reading', icon: '🌈',
        title: '중1 실전 독해 3 · 무지개 색깔의 비밀', typeLabel: '짧은 실전 독해 (3문제)',
        titleEn: 'How Does a Rainbow Appear?',
        passage: 'Have you ever seen a bright rainbow after rain? Sunlight looks white, but it actually has seven hidden colors inside. When sunlight passes through tiny raindrops in the air, the drops bend the light and split it into red, orange, yellow, green, blue, indigo, and violet. To see a rainbow, the sun must be behind you!',
        translation: '비가 온 뒤 밝은 무지개를 본 적이 있나요? 햇빛은 하얗게 보이지만 사실 그 안에 일곱 가지 숨겨진 색깔이 들어 있어요. 햇빛이 공기 중의 작은 빗방울을 통과할 때 빗방울이 빛을 꺾어 빨·주·노·초·파·남·보로 나누어 줍니다. 무지개를 보려면 해가 여러분의 등 뒤에 있어야 해요!',
        vocab: 'actually: 사실은 · pass through: ~을 통과하다 · bend: 구부리다, 굴절시키다 · split: 나누다',
        questions: [
          {
            id: 'm1_r3_1', category: '독해·사실확인',
            question: '글의 내용에 따르면 하얗게 보이는 햇빛 속에는 무엇이 숨어 있나요?',
            choices: ['차가운 바람', '일곱 가지 색깔', '하얀 구름', '작은 얼음 조각'],
            answerIndex: 1,
            translation: 'it actually has seven hidden colors inside = 사실 그 안에 일곱 가지 숨겨진 색깔을 가지고 있다',
            explanation: '둘째 문장에서 햇빛 안에 seven hidden colors(일곱 가지 숨겨진 색)가 들어 있다고 설명해요.',
            tip: 'hidden = hide(숨기다)에서 나온 "숨겨진"이라는 뜻이에요!'
          },
          {
            id: 'm1_r3_2', category: '독해·원리',
            question: '햇빛을 여러 색으로 나누어 주는 역할을 하는 것은?',
            choices: ['공기 중의 작은 빗방울', '높은 산', '바닷물', '달빛'],
            answerIndex: 0,
            translation: 'the drops bend the light and split it = 빗방울들이 빛을 꺾고 나눈다',
            explanation: 'tiny raindrops(작은 빗방울들)가 햇빛을 굴절시키고 나누어 무지개를 만들어요.',
            tip: 'rain + drop(방울) = raindrop(빗방울)!'
          },
          {
            id: 'm1_r3_3', category: '독해·조건',
            question: '무지개를 보기 위해 해가 있어야 하는 위치는?',
            choices: ['우리의 등 뒤', '땅 아래', '구름 속', '바로 발밑'],
            answerIndex: 0,
            translation: 'the sun must be behind you = 해가 너의 뒤에 있어야 한다',
            explanation: '마지막 문장의 behind you가 "당신의 뒤에"라는 뜻이에요.',
            tip: 'behind = ~의 뒤에 (반대말: in front of ~의 앞에)!'
          }
        ]
      }
    ]
  };

  const Middle3Data = {
    units: [
      { id: 'u1', kicker: 'UNIT 1 · 중3 핵심 문법 완성', title: '관계사 what·분사·간접의문문 & 독해', icon: '🌌' },
      { id: 'u2', kicker: 'UNIT 2 · 중3 예비 고등', title: '가정법·접속사·심화 실전 독해', icon: '🎓' }
    ],
    stages: [
      {
        id: 'm3_s1', unitId: 'u1', stepNum: 1, type: 'timed_quiz', icon: '⏱️',
        title: '중3 핵심 문법 1분 퀴즈 1', typeLabel: '관계대명사 what · 분사 · 간접의문문', timeLimitSec: 60,
        questions: [
          {
            id: 'm3_q1', category: '관계대명사 what',
            question: '( _____ ) surprised everyone was his calm attitude.',
            choices: ['That', 'Which', 'What', 'Who'], answerIndex: 2,
            translation: '모두를 놀라게 한 것은 그의 차분한 태도였다.',
            explanation: '앞에 꾸며 줄 명사(선행사)가 없고, "~하는 것"이라는 뜻으로 문장의 주어 역할을 할 때는 관계대명사 What(= the thing that)을 써요.',
            tip: '앞에 명사가 없고 해석이 "~하는 것"이면 무조건 What!',
            wrongTrap: 'Which나 Who는 반드시 앞에 꾸며 주는 명사가 있어야 해요.'
          },
          {
            id: 'm3_q2', category: '현재분사 vs 과거분사',
            question: 'The movie was so ( _____ ) that I recommended it to all my friends.',
            choices: ['touching', 'touched', 'touch', 'touches'], answerIndex: 0,
            translation: '그 영화는 너무 감동적이어서 모든 친구에게 추천했다.',
            explanation: '영화(The movie)가 사람들에게 감동을 "주는" 입장이므로 능동의 현재분사(-ing) touching을 써요. 사람이 감동을 "받았다"면 touched를 써요!',
            tip: '감정을 주면 -ing (exciting, touching), 감정을 느끼면 -ed (excited, touched)!',
            wrongTrap: '사물(영화·책·소식)이 감정을 주는 경우엔 거의 -ing가 정답이에요.'
          },
          {
            id: 'm3_q3', category: '간접의문문 어순',
            question: 'Could you tell me ( _____ )?',
            choices: ['where is the station', 'where the station is', 'is where the station', 'the station where is'], answerIndex: 1,
            translation: '역이 어디에 있는지 저에게 말씀해 주시겠어요?',
            explanation: '질문 문장이 다른 문장 속으로 쏙 들어갈 때(간접의문문)는 "의문사 + 주어 + 동사"의 평서문 어순으로 바뀌어요!',
            tip: '간접의문문 황금 공식: [의문사 + 주어 + 동사]! (where + the station + is)',
            wrongTrap: 'where is the station은 단독 질문일 때만 쓰고, tell me 뒤에는 주어-동사 순으로 써요.'
          },
          {
            id: 'm3_q4', category: 'so ~ that 구문',
            question: 'He ran ( _____ ) fast that nobody could catch him.',
            choices: ['too', 'very', 'so', 'such'], answerIndex: 2,
            translation: '그는 너무 빨리 달려서 아무도 그를 잡을 수 없었다.',
            explanation: '"너무 ~해서 …하다"라는 결과를 나타낼 때는 [so + 형용사/부사 + that + 주어 + 동사] 구문을 써요.',
            tip: 'so ~ that … = 너무 ~해서 …하다! (뒤에 that이 보이면 so가 짝꿍!)'
          },
          {
            id: 'm3_q5', category: '분사구문 기초',
            question: '( _____ ) down the street, I ran into my elementary school teacher.',
            choices: ['Walk', 'Walking', 'Walked', 'To walking'], answerIndex: 1,
            translation: '거리를 걷다가, 나는 초등학교 선생님을 우연히 마주쳤다.',
            explanation: '주어 I(나)가 직접 거리를 "걷고 있었던" 능동 동작이므로 현재분사 Walking으로 시작하는 분사구문을 써요.',
            tip: '뒤의 주어(I)가 직접 하는 행동이면 -ing, 당하는 상태면 -ed!'
          }
        ]
      },
      {
        id: 'm3_s2', unitId: 'u1', stepNum: 2, type: 'reading', icon: '📰',
        title: '중3 실전 독해 1 · 15분 도시', typeLabel: '심화 실전 독해 (3문제)',
        titleEn: 'What Is a 15-Minute City?',
        passage: 'Imagine living in a city where everything you need—schools, parks, grocery stores, and clinics—is within a 15-minute walk or bike ride from your home. Urban planners call this idea the "15-minute city." By reducing long car commutes, people save hours each week and produce less air pollution. Even better, walking through local neighborhoods helps neighbors meet more often and builds a stronger sense of community.',
        translation: '학교, 공원, 식료품점, 병원 등 필요한 모든 것이 집에서 걸어서 또는 자전거로 15분 이내에 있는 도시에 산다고 상상해 보세요. 도시 계획가들은 이 아이디어를 "15분 도시"라고 부릅니다. 긴 자동차 출퇴근을 줄임으로써 사람들은 매주 여러 시간을 절약하고 대기 오염도 덜 만들어 냅니다. 더 좋은 점은 동네를 걸어 다니면 이웃들과 더 자주 만나게 되어 더 단단한 공동체 의식이 생긴다는 것입니다.',
        vocab: 'urban planner: 도시 계획가 · commute: 통근/통학 · reduce: 줄이다 · sense of community: 공동체 의식',
        questions: [
          {
            id: 'm3_r1_1', category: '독해·핵심개념',
            question: '글에서 설명하는 "15분 도시"의 핵심 특징은?',
            choices: ['자동차로 시속 15km로 달리는 도시', '생활 필수 시설이 도보나 자전거로 15분 거리에 있는 도시', '하루에 15분만 상점을 여는 도시', '지하철역이 15개만 있는 도시'],
            answerIndex: 1,
            translation: 'within a 15-minute walk or bike ride from your home',
            explanation: '첫 문장에서 학교·공원·마트·병원이 모두 집에서 도보나 자전거 15분 이내에 있다고 설명했어요.',
            tip: 'within = ~이내에!'
          },
          {
            id: 'm3_r1_2', category: '독해·장점',
            question: '15분 도시의 장점으로 글에 언급되지 않은 것은?',
            choices: ['시간 절약', '대기 오염 감소', '공동체 의식 강화', '초고층 빌딩 건설 증가'],
            answerIndex: 3,
            translation: 'save hours / produce less air pollution / stronger sense of community',
            explanation: '시간 절약, 대기 오염 감소, 이웃 간 공동체 의식 강화는 모두 나오지만 초고층 빌딩 이야기는 전혀 없어요.',
            tip: '일치하지 않는 것을 고를 땐 지문에 나온 보기부터 하나씩 지워 나가면 정확해요!'
          },
          {
            id: 'm3_r1_3', category: '독해·어휘',
            question: '글의 "reducing"과 뜻이 가장 가까운 우리말은?',
            choices: ['늘리는 것', '줄이는 것', '숨기는 것', '복사하는 것'],
            answerIndex: 1,
            translation: 'By reducing long car commutes = 긴 자동차 이동을 줄임으로써',
            explanation: '긴 자동차 이동을 "줄여서" 시간도 아끼고 오염도 덜 만든다는 문맥이에요.',
            tip: 'by + -ing = ~함으로써 (수단/방법)!'
          }
        ]
      },
      {
        id: 'm3_s3', unitId: 'u2', stepNum: 3, type: 'timed_quiz', icon: '⚡',
        title: '중3 핵심 문법 1분 퀴즈 2', typeLabel: '가정법 과거 · 접속사 · 숙어', timeLimitSec: 60,
        questions: [
          {
            id: 'm3_q6', category: '가정법 과거',
            question: 'If I ( _____ ) a bird, I would fly across the ocean.',
            choices: ['am', 'was', 'were', 'will be'], answerIndex: 2,
            translation: '만약 내가 새라면, 바다를 건너 날아갈 텐데.',
            explanation: '지금 실제로는 새가 아닌데 "만약 ~라면" 하고 상상할 때 가정법 과거를 써요! [If + 주어 + 과거동사(be동사는 주로 were), 주어 + would + 동사원형] 형태예요.',
            tip: '현실과 반대 상상 = If I were ~, I would ~! (I 뒤에도 were를 써요!)'
          },
          {
            id: 'm3_q7', category: '접속사 vs 전치사',
            question: 'We canceled the picnic ( _____ ) the heavy rain.',
            choices: ['because', 'because of', 'although', 'while'], answerIndex: 1,
            translation: '우리는 폭우 때문에 소풍을 취소했다.',
            explanation: '빈칸 뒤에 주어+동사 문장이 아니라 "the heavy rain(명사 덩어리)"만 왔어요! 명사 앞에는 전치사인 because of를 써야 해요.',
            tip: 'because + 문장(주어+동사) vs because of + 명사!'
          },
          {
            id: 'm3_q8', category: 'not only A but also B',
            question: 'She speaks not only Korean ( _____ ) also Japanese fluently.',
            choices: ['and', 'or', 'but', 'so'], answerIndex: 2,
            translation: '그녀는 한국어뿐만 아니라 일본어도 유창하게 말한다.',
            explanation: '"A뿐만 아니라 B도"는 [not only A but also B] 세트로 꼭 외워 두어야 해요.',
            tip: 'not only가 보이면 뒤에서 짝꿍 but also를 찾으세요!'
          },
          {
            id: 'm3_q9', category: 'it ~ that 강조/가주어',
            question: 'It was Minho ( _____ ) broke the classroom window.',
            choices: ['what', 'which', 'who', 'where'], answerIndex: 2,
            translation: '교실 창문을 깬 사람은 바로 민호였다.',
            explanation: '강조하고 싶은 대상이 사람(Minho)일 때는 [It is/was + 사람 + who/that ~] 강조 구문을 쓸 수 있어요.',
            tip: 'It was A that/who ~ = "~한 것은 바로 A였다!"'
          }
        ]
      },
      {
        id: 'm3_s4', unitId: 'u2', stepNum: 4, type: 'reading', icon: '🧠',
        title: '중3 실전 독해 2 · 성장 마인드셋', typeLabel: '심화 실전 독해 (3문제)',
        titleEn: 'The Power of "Yet"',
        passage: 'Psychologist Carol Dweck found that a single small word—"yet"—can change how students learn. When learners say, "I cannot solve this problem," they often feel stuck and give up. However, adding "yet" turns it into "I cannot solve this problem yet." That simple change reminds the brain that ability is not fixed; it grows with practice and feedback. Mistakes stop feeling like failures and become clues for improvement.',
        translation: '심리학자 캐럴 드웩은 "아직(yet)"이라는 작은 한 단어가 학생들의 학습 방식을 바꿀 수 있다는 것을 발견했습니다. 학습자가 "나는 이 문제를 못 풀어"라고 말하면 막힌 느낌이 들어 쉽게 포기합니다. 하지만 "yet"을 붙여 "아직은 못 풀어"라고 바꾸면, 능력이 고정된 것이 아니라 연습과 피드백으로 자란다는 것을 뇌에 일깨워 줍니다. 실수는 실패가 아니라 발전을 위한 단서가 됩니다.',
        vocab: 'psychologist: 심리학자 · stuck: 막힌 · fixed: 고정된 · clue: 단서 · improvement: 향상',
        questions: [
          {
            id: 'm3_r2_1', category: '독해·핵심요지',
            question: '글에서 강조하는 단어 "yet"이 학생들에게 주는 긍정적 효과는?',
            choices: ['문제를 안 풀어도 되게 해 준다.', '능력이 연습과 피드백으로 자랄 수 있음을 일깨워 준다.', '시험 시간을 늘려 준다.', '모든 실수를 숨겨 준다.'],
            answerIndex: 1,
            translation: 'reminds the brain that ability is not fixed; it grows with practice and feedback.',
            explanation: '"아직(yet)"을 붙이면 능력이 고정되지 않았고 연습으로 성장한다는 믿음을 갖게 돼요.',
            tip: 'not A; B = A가 아니라 B다!'
          },
          {
            id: 'm3_r2_2', category: '독해·비유/해석',
            question: '성장 마인드셋을 가진 학생에게 "실수(Mistakes)"는 어떤 의미로 바뀌나요?',
            choices: ['부끄러운 실패', '발전을 위한 단서(clues)', '피해야 할 시간 낭비', '타고난 한계'],
            answerIndex: 1,
            translation: 'become clues for improvement = 향상을 위한 단서가 된다',
            explanation: '마지막 문장에서 실수가 실패가 아니라 향상을 위한 단서(clues for improvement)가 된다고 말해요.',
            tip: 'stop -ing = ~하는 것을 멈추다!'
          },
          {
            id: 'm3_r2_3', category: '독해·어휘',
            question: '문맥상 "fixed"의 반대 의미로 지문에 쓰인 동사는?',
            choices: ['grows', 'gives up', 'stops', 'feels'],
            answerIndex: 0,
            translation: 'not fixed; it grows = 고정된 게 아니라 자란다',
            explanation: '고정되어 있다(fixed)의 반대 개념으로 연습으로 자란다(grows)가 대비되고 있어요.',
            tip: '세미콜론(;) 앞뒤 문장은 서로 보충하거나 대조하는 경우가 많아요.'
          }
        ]
      },
      {
        id: 'm3_s5', unitId: 'u2', stepNum: 5, type: 'timed_quiz', icon: '🎯',
        title: '중3 핵심 문법 1분 퀴즈 3', typeLabel: '사역동사 · 지각동사 · 필수 숙어', timeLimitSec: 60,
        questions: [
          {
            id: 'm3_q10', category: '사역동사',
            question: 'My mom made me ( _____ ) my desk before playing games.',
            choices: ['clean', 'to clean', 'cleaning', 'cleaned'], answerIndex: 0,
            translation: '엄마는 게임하기 전에 내가 책상을 치우게 하셨다.',
            explanation: 'make, have, let("~하게 시키다/허락하다") 같은 사역동사는 목적어 뒤에 to 없이 동사원형(clean)을 써요!',
            tip: '사역동사(make/have/let) + 사람 + 동사원형! (to 붙이면 오답!)'
          },
          {
            id: 'm3_q11', category: '수동태 진행/완료',
            question: 'The new library has ( _____ ) opened to all citizens.',
            choices: ['be', 'been', 'being', 'was'], answerIndex: 1,
            translation: '새 도서관이 모든 시민에게 개방되었다.',
            explanation: '현재완료(has + p.p.)와 수동태(be + p.p.)가 합쳐지면 [has been + p.p.] 형태가 돼요.',
            tip: '현재완료 수동태 공식: have/has + been + 과거분사!'
          },
          {
            id: 'm3_q12', category: '필수 숙어',
            question: 'He finally came up ( _____ ) a brilliant idea for the science fair.',
            choices: ['to', 'for', 'with', 'at'], answerIndex: 2,
            translation: '그는 마침내 과학 대회를 위한 기발한 아이디어를 떠올렸다.',
            explanation: 'come up with ~ 는 "(좋은 생각·해결책을) 떠올리다, 생각해 내다"라는 중3·고등 필수 숙어예요.',
            tip: 'come up with an idea = 아이디어를 떠올리다!'
          },
          {
            id: 'm3_q13', category: 'whether ~ or not',
            question: 'I wonder ( _____ ) it will snow on Christmas Eve.',
            choices: ['that', 'whether', 'what', 'which'], answerIndex: 1,
            translation: '크리스마스이브에 눈이 올지 안 올지 궁금하다.',
            explanation: 'wonder(궁금해하다)처럼 확실하지 않은 내용 뒤에는 "~인지 아닌지"를 뜻하는 whether(또는 if)를 써요.',
            tip: 'wonder / ask / not sure 뒤에는 확신이 없으니 that 대신 whether/if!'
          }
        ]
      },
      {
        id: 'm3_s6', unitId: 'u2', stepNum: 6, type: 'reading', icon: '🌍',
        title: '중3 실전 독해 3 · 생체모방 기술', typeLabel: '심화 실전 독해 (3문제)',
        titleEn: 'Learning Design from Nature',
        passage: 'For millions of years, nature has solved tough engineering problems. Scientists who copy nature\'s designs practice "biomimicry." A famous example is Japan\'s high-speed bullet train. Early models made a loud boom when leaving tunnels. An engineer who loved bird-watching noticed that kingfishers dive into water with almost no splash because of their long, sleek beaks. By reshaping the train\'s nose like a kingfisher\'s beak, the train became quieter and used 15% less electricity!',
        translation: '수백만 년 동안 자연은 어려운 공학 문제들을 해결해 왔습니다. 자연의 설계를 모방하는 과학자들은 "생체모방(biomimicry)"을 실천합니다. 유명한 예가 일본의 고속 열차입니다. 초기 모델은 터널을 나올 때 큰 소음을 냈습니다. 새 관찰을 좋아하던 한 엔지니어는 물총새가 길고 매끈한 부리 덕분에 물보라를 거의 일으키지 않고 물속으로 다이빙한다는 점에 주목했습니다. 열차 앞부분을 물총새 부리처럼 바꾸자 열차는 더 조용해졌고 전기도 15% 덜 쓰게 되었습니다!',
        vocab: 'biomimicry: 생체모방 · kingfisher: 물총새 · splash: 물보라 · beak: 부리 · reshape: 모양을 바꾸다',
        questions: [
          {
            id: 'm3_r3_1', category: '독해·개념',
            question: '글에서 설명하는 "biomimicry(생체모방)"의 뜻은?',
            choices: ['자연의 설계를 본떠 기술을 만드는 것', '동물을 도시로 데려오는 것', '터널을 더 깊게 파는 것', '새의 울음소리를 녹음하는 것'],
            answerIndex: 0,
            translation: 'Scientists who copy nature\'s designs practice "biomimicry."',
            explanation: 'bio(생명) + mimic(흉내 내다)에서 온 말로, 자연의 원리를 모방해 문제를 해결하는 기술이에요.',
            tip: '글 속에 따옴표("...")로 묶인 새 용어는 바로 앞뒤 문장에 뜻이 풀려 있어요!'
          },
          {
            id: 'm3_r3_2', category: '독해·세부내용',
            question: '고속 열차 앞모양을 설계할 때 영감을 준 동물은?',
            choices: ['독수리의 날개', '물총새의 부리', '돌고래의 지느러미', '치타의 다리'],
            answerIndex: 1,
            translation: 'reshaping the train\'s nose like a kingfisher\'s beak',
            explanation: '물총새(kingfisher)의 길고 매끈한 부리(beak) 모양을 본떠 열차 앞부분을 바꿨어요.',
            tip: 'like는 여기서 "좋아하다"가 아니라 "~처럼"이라는 전치사예요!'
          },
          {
            id: 'm3_r3_3', category: '독해·효과',
            question: '열차 앞부분의 모양을 바꾼 결과로 옳은 것은?',
            choices: ['속도가 절반으로 느려졌다.', '더 조용해지고 전기 사용량이 15% 줄었다.', '열차 길이가 두 배 길어졌다.', '터널을 지날 수 없게 되었다.'],
            answerIndex: 1,
            translation: 'became quieter and used 15% less electricity',
            explanation: '마지막 문장에 더 조용해지고(quieter) 전기를 15% 덜 썼다(15% less electricity)고 나와 있어요.',
            tip: 'less = 더 적은 (little의 비교급)!'
          }
        ]
      }
    ]
  };

  /* =========================================================
     학교 교과서 출판사별 맞춤 단원·어휘·지문·문법 오버라이드
     (선택한 출판사의 대표 단원이 학습 길에 실제로 반영됨!)
     ========================================================= */
  const TEXTBOOK_PACKS = {
    chunjae: {
      unitTag: '천재교육 교과서',
      junior: {
        cardsTitle: '천재 교과서 · 인사와 좋아하는 것',
        cards: [
          { word: 'hello', phonics: 'h · 헬로우', meaning: '안녕', emoji: '👋', example: 'Hello, my name is Minji.', exampleKo: '안녕, 내 이름은 민지야.' },
          { word: 'crayon', phonics: 'cr · 크레용', meaning: '크레파스', emoji: '🖍️', example: 'Pass me the blue crayon.', exampleKo: '파란 크레파스 좀 건네줘.' },
          { word: 'violin', phonics: 'v · 바이올린', meaning: '바이올린', emoji: '🎻', example: 'Can you play the violin?', exampleKo: '바이올린을 연주할 수 있니?' },
          { word: 'strawberry', phonics: 'str · 스트로베리', meaning: '딸기', emoji: '🍓', example: 'Do you like strawberries?', exampleKo: '너는 딸기를 좋아하니?' },
          { word: 'robot', phonics: 'r · 로봇', meaning: '로봇', emoji: '🤖', example: 'This robot is cool!', exampleKo: '이 로봇 멋지다!' },
          { word: 'umbrella', phonics: 'u · 엄브렐라', meaning: '우산', emoji: '☂️', example: 'Take your umbrella today.', exampleKo: '오늘 우산 챙겨 가.' }
        ]
      },
      upper: {
        flashTitle: '천재 교과서 필수 영단어',
        cards: [
          { word: 'country', pos: '명사', meaning: '나라, 시골', example: 'Where are you from? Which country?', exampleKo: '어느 나라에서 왔니?' },
          { word: 'festival', pos: '명사', meaning: '축제', example: 'There is a lantern festival tonight.', exampleKo: '오늘 밤 등불 축제가 열려.' },
          { word: 'volunteer', pos: '명사/동사', meaning: '봉사자, 봉사하다', example: 'I want to volunteer at the shelter.', exampleKo: '보호소에서 봉사하고 싶어.' },
          { word: 'schedule', pos: '명사', meaning: '일정, 시간표', example: 'Let us check our class schedule.', exampleKo: '우리 수업 시간표를 확인하자.' },
          { word: 'delicious', pos: '형용사', meaning: '맛있는', example: 'Bibimbap is very delicious!', exampleKo: '비빔밥은 정말 맛있어!' },
          { word: 'excited', pos: '형용사', meaning: '신난, 기대되는', example: 'I am excited about the field trip.', exampleKo: '현장 체험 학습이 기대돼.' }
        ],
        reading: {
          title: '천재 교과서 리딩 · 세계의 인사',
          titleEn: 'Greetings Around the World',
          fullText: 'People in different countries say hello in fun ways. In Korea, we bow politely to elders. In Thailand, people put their hands together and say Sawasdee. Learning how other countries greet each other helps us make friends around the world!',
          translation: '여러 나라 사람들은 재미있는 방법으로 인사를 합니다. 한국에서는 어른들께 정중하게 고개를 숙입니다. 태국에서는 두 손을 모으고 "사와디"라고 인사해요. 다른 나라의 인사법을 배우면 전 세계 친구들을 사귀는 데 도움이 됩니다!',
          questions: [
            {
              id: 'tb_cj_r1', sentenceBefore: 'People in different', sentenceAfter: 'say hello in fun ways.',
              prompt: '천재 교과서 핵심 어휘: "나라들"은?',
              choices: ['countries', 'pencils', 'windows'], answerIndex: 0,
              translation: '다른 나라의 사람들은 재미있는 방식으로 인사한다.',
              explanation: 'country(나라)의 복수형이 countries(나라들)예요.',
              tip: '자음+y로 끝나면 y를 i로 바꾸고 -es! (country → countries)'
            },
            {
              id: 'tb_cj_r2', sentenceBefore: 'In Thailand, people put their hands', sentenceAfter: 'and say Sawasdee.',
              prompt: '"함께, 모아서"라는 뜻의 단어는?',
              choices: ['together', 'yesterday', 'slowly'], answerIndex: 0,
              translation: '태국에서는 사람들이 두 손을 함께 모으고 인사한다.',
              explanation: 'put hands together = 두 손을 모으다!',
              tip: 'together = 함께, 같이!'
            },
            {
              id: 'tb_cj_r3', sentenceBefore: 'It helps us make', sentenceAfter: 'around the world!',
              prompt: '"친구들"을 뜻하는 단어는?',
              choices: ['friends', 'shoes', 'clouds'], answerIndex: 0,
              translation: '그것은 우리가 전 세계 친구들을 사귀도록 돕는다!',
              explanation: 'make friends = 친구를 사귀다라는 교과서 필수 표현이에요.',
              tip: 'around the world = 전 세계의!'
            }
          ]
        }
      },
      middle: {
        quizTitle: '천재(이재영) 핵심 문법 1분 퀴즈',
        questions: [
          {
            id: 'tb_cj_m1', category: '천재 교과서·수여동사',
            question: 'My aunt sent a birthday card ( _____ ) me.',
            choices: ['to', 'for', 'of', 'at'], answerIndex: 0,
            translation: '이모가 나에게 생일 카드를 보내 주셨다.',
            explanation: 'send(보내다), give(주다), show(보여주다)는 물건이 먼저 오고 사람이 뒤에 올 때 전치사 to를 써요!',
            tip: 'give/send/show + 물건 + to + 사람! (buy/make/cook은 for!)'
          },
          {
            id: 'tb_cj_m2', category: '천재 교과서·to부정사',
            question: 'I went to the bookstore ( _____ ) a comic book.',
            choices: ['buy', 'to buy', 'buying', 'bought'], answerIndex: 1,
            translation: '나는 만화책을 사기 위해 서점에 갔다.',
            explanation: '"~하기 위해서"라는 목적을 나타낼 때는 to부정사의 부사적 용법(to + 동사원형)을 써요.',
            tip: '해석이 "~하기 위해"로 자연스러우면 to + 동사원형!'
          },
          {
            id: 'tb_cj_m3', category: '천재 교과서·현재완료',
            question: 'Have you ( _____ ) tried Korean traditional tea?',
            choices: ['ever', 'yesterday', 'ago', 'last'], answerIndex: 0,
            translation: '한국 전통차를 마셔 본 적이 있나요?',
            explanation: '경험("~해 본 적이 있다")을 물을 때 현재완료(Have you ~?) 안에서 ever를 자주 써요.',
            tip: 'Have you ever + p.p.? = "~해 본 적 있니?" 통째로 외워 두세요!'
          },
          {
            id: 'tb_cj_m4', category: '천재 교과서·숙어',
            question: 'Why don\'t we ( _____ ) part in the school charity bazaar?',
            choices: ['take', 'make', 'do', 'get'], answerIndex: 0,
            translation: '우리 학교 자선 바자회에 참가하는 게 어때?',
            explanation: 'take part in ~ (= participate in ~)은 "~에 참여하다"라는 천재 교과서 단골 숙어예요.',
            tip: 'take part in = 참여하다! Why don\'t we ~? = ~하는 게 어때?'
          }
        ]
      }
    },
    donga: {
      unitTag: '동아출판 교과서',
      junior: {
        cardsTitle: '동아 교과서 · 즐거운 학교와 놀이',
        cards: [
          { word: 'eraser', phonics: 'e · 이레이저', meaning: '지우개', emoji: '🧽', example: 'Do you have an eraser?', exampleKo: '지우개 있니?' },
          { word: 'jump', phonics: 'j · 점프', meaning: '뛰다', emoji: '🦘', example: 'I can jump high!', exampleKo: '나는 높이 뛸 수 있어!' },
          { word: 'orange', phonics: 'o · 오렌지', meaning: '오렌지', emoji: '🍊', example: 'This orange is juicy.', exampleKo: '이 오렌지는 과즙이 많아.' },
          { word: 'guitar', phonics: 'g · 기타', meaning: '기타', emoji: '🎸', example: 'He plays the guitar.', exampleKo: '그는 기타를 쳐.' },
          { word: 'panda', phonics: 'p · 팬다', meaning: '판다', emoji: '🐼', example: 'The panda eats bamboo.', exampleKo: '판다는 대나무를 먹어.' },
          { word: 'notebook', phonics: 'n · 노트북', meaning: '공책', emoji: '📓', example: 'Write it in your notebook.', exampleKo: '공책에 그것을 적어 봐.' }
        ]
      },
      upper: {
        flashTitle: '동아 교과서 필수 영단어',
        cards: [
          { word: 'hobby', pos: '명사', meaning: '취미', example: 'My hobby is baking cookies.', exampleKo: '내 취미는 쿠키 굽기야.' },
          { word: 'special', pos: '형용사', meaning: '특별한', example: 'Today is a special day for us.', exampleKo: '오늘은 우리에게 특별한 날이야.' },
          { word: 'market', pos: '명사', meaning: '시장', example: 'We bought fresh apples at the market.', exampleKo: '우리는 시장에서 신선한 사과를 샀어.' },
          { word: 'borrow', pos: '동사', meaning: '빌리다', example: 'May I borrow your umbrella?', exampleKo: '네 우산을 좀 빌려도 될까?' },
          { word: 'polite', pos: '형용사', meaning: '예의 바른', example: 'Always be polite to others.', exampleKo: '항상 다른 사람에게 예의 바르게 행동해.' },
          { word: 'neighbor', pos: '명사', meaning: '이웃', example: 'Our neighbor gave us rice cakes.', exampleKo: '이웃분이 우리에게 떡을 주셨어.' }
        ],
        reading: {
          title: '동아 교과서 리딩 · 학교 벼룩시장',
          titleEn: 'Our School Flea Market',
          fullText: 'Last Saturday, our class had a special flea market at school. Everyone brought old books, toys, and handmade bracelets to share. I sold two puzzle boxes and bought a cute comic book. We donated all the money to help our neighbors!',
          translation: '지난 토요일에 우리 반은 학교에서 특별한 벼룩시장을 열었어요. 모두가 나누기 위해 헌 책, 장난감, 손수 만든 팔찌를 가져왔어요. 나는 퍼즐 상자 두 개를 팔고 귀여운 만화책을 샀어요. 우리는 이웃을 돕기 위해 모은 돈을 모두 기부했답니다!',
          questions: [
            {
              id: 'tb_da_r1', sentenceBefore: 'Our class had a', sentenceAfter: 'flea market at school.',
              prompt: '동아 교과서 핵심 어휘: "특별한"은?',
              choices: ['special', 'sleepy', 'cold'], answerIndex: 0,
              translation: '우리 반은 학교에서 특별한 벼룩시장을 열었다.',
              explanation: 'special은 "특별한"이라는 뜻의 형용사예요.',
              tip: 'flea market = 벼룩시장 (중고 물건을 나누는 시장)!'
            },
            {
              id: 'tb_da_r2', sentenceBefore: 'I sold two puzzle boxes and', sentenceAfter: 'a cute comic book.',
              prompt: 'buy(사다)의 과거형("샀다")은?',
              choices: ['buy', 'bought', 'buying'], answerIndex: 1,
              translation: '나는 퍼즐 두 개를 팔고 귀여운 만화책을 샀다.',
              explanation: 'Last Saturday(지난 토요일)의 일이므로 buy의 과거형 bought를 써요.',
              tip: 'sell - sold(팔다), buy - bought(사다)를 짝으로 기억해요!'
            },
            {
              id: 'tb_da_r3', sentenceBefore: 'We donated all the money to help our', sentenceAfter: '!',
              prompt: '"이웃들"을 뜻하는 단어는?',
              choices: ['neighbors', 'erasers', 'umbrellas'], answerIndex: 0,
              translation: '우리는 이웃들을 돕기 위해 모든 돈을 기부했다!',
              explanation: 'neighbor는 "이웃"이에요.',
              tip: 'donate = 기부하다!'
            }
          ]
        }
      },
      middle: {
        quizTitle: '동아(윤정미) 핵심 문법 1분 퀴즈',
        questions: [
          {
            id: 'tb_da_m1', category: '동아 교과서·관계대명사',
            question: 'This is the bakery ( _____ ) makes the best cream bread.',
            choices: ['who', 'which', 'what', 'where'], answerIndex: 1,
            translation: '이곳이 최고의 크림빵을 만드는 빵집이다.',
            explanation: '앞의 명사(the bakery)가 사물/장소이고 바로 뒤에 동사(makes)가 나와 주어가 빠져 있으므로 주격 관계대명사 which(또는 that)가 정답이에요.',
            tip: '뒤에 동사가 바로 오면 주격 관계대명사! 사물이면 which/that, 사람이면 who/that!',
            wrongTrap: 'where는 뒤에 완전한 문장이 올 때만 써요. 여기선 주어가 빠져서 which!'
          },
          {
            id: 'tb_da_m2', category: '동아 교과서·5형식 목적보어',
            question: 'My coach told me ( _____ ) harder for the final match.',
            choices: ['practice', 'to practice', 'practicing', 'practiced'], answerIndex: 1,
            translation: '코치님은 결승전을 위해 더 열심히 연습하라고 나에게 말씀하셨다.',
            explanation: 'tell, ask, want, advise 같은 동사는 [동사 + 사람 + to부정사] 구조를 써요!',
            tip: 'tell/ask/want + 사람 + to 동사원형 = "~에게 …하라고 말하다/부탁하다/원하다"!'
          },
          {
            id: 'tb_da_m3', category: '동아 교과서·접속사 if',
            question: 'I do not know ( _____ ) she will join our study group.',
            choices: ['that', 'if', 'what', 'which'], answerIndex: 1,
            translation: '나는 그녀가 우리 스터디 모임에 들어올지 안 들어올지 모르겠다.',
            explanation: 'do not know(모르다) 뒤에서 "~인지 아닌지"를 나타낼 때는 접속사 if(= whether)를 써요.',
            tip: 'know의 부정(모른다)이나 ask/wonder 뒤의 if는 "만약"이 아니라 "~인지 아닌지"!'
          },
          {
            id: 'tb_da_m4', category: '동아 교과서·숙어',
            question: 'He is famous ( _____ ) his creative comic drawings.',
            choices: ['for', 'to', 'at', 'with'], answerIndex: 0,
            translation: '그는 창의적인 만화 그림으로 유명하다.',
            explanation: 'be famous for ~ 는 "~로 유명하다"라는 동아 교과서 필수 숙어예요.',
            tip: 'be famous for(이유/특징) = ~로 유명하다!'
          }
        ]
      }
    },
    ybm: {
      unitTag: 'YBM 교과서',
      junior: {
        cardsTitle: 'YBM 교과서 · 우리 가족과 하루',
        cards: [
          { word: 'family', phonics: 'f · 패밀리', meaning: '가족', emoji: '👨‍👩‍👧‍👦', example: 'I love my family.', exampleKo: '나는 우리 가족을 사랑해.' },
          { word: 'salad', phonics: 's · 샐러드', meaning: '샐러드', emoji: '🥗', example: 'Have some salad, please.', exampleKo: '샐러드 좀 드세요.' },
          { word: 'monkey', phonics: 'm · 멍키', meaning: '원숭이', emoji: '🐵', example: 'The monkey likes bananas.', exampleKo: '원숭이는 바나나를 좋아해.' },
          { word: 'sunny', phonics: 's · 서니', meaning: '맑은', emoji: '☀️', example: 'How is the weather? It is sunny.', exampleKo: '날씨가 어때? 맑아.' },
          { word: 'hat', phonics: 'h · 햇', meaning: '모자', emoji: '👒', example: 'Put on your hat.', exampleKo: '모자를 쓰렴.' },
          { word: 'train', phonics: 'tr · 트레인', meaning: '기차', emoji: '🚆', example: 'Look at the fast train!', exampleKo: '빠른 기차를 봐!' }
        ]
      },
      upper: {
        flashTitle: 'YBM 교과서 필수 영단어',
        cards: [
          { word: 'adventure', pos: '명사', meaning: '모험', example: 'Reading books is like an adventure.', exampleKo: '독서는 모험과 같아.' },
          { word: 'cheerful', pos: '형용사', meaning: '쾌활한, 명랑한', example: 'Mina has a cheerful smile.', exampleKo: '미나는 명랑한 미소를 지녔어.' },
          { word: 'museum', pos: '명사', meaning: '박물관', example: 'We saw dinosaur bones at the museum.', exampleKo: '박물관에서 공룡 뼈를 봤어.' },
          { word: 'prepare', pos: '동사', meaning: '준비하다', example: 'Let us prepare for the picnic.', exampleKo: '소풍을 준비하자.' },
          { word: 'secret', pos: '명사', meaning: '비밀', example: 'Can you keep a secret?', exampleKo: '비밀을 지켜 줄 수 있니?' },
          { word: 'helpful', pos: '형용사', meaning: '도움이 되는', example: 'Your tip was very helpful.', exampleKo: '네 조언이 큰 도움이 되었어.' }
        ],
        reading: {
          title: 'YBM 교과서 리딩 · 신나는 캠핑 준비',
          titleEn: 'Preparing for a Family Camping Trip',
          fullText: 'This weekend, my family is going on a camping adventure in the mountains. Before we leave, everyone has a job to prepare. My dad checks the tent, my mom packs warm blankets, and I bring a flashlight and snacks. Working together is so helpful and fun!',
          translation: '이번 주말에 우리 가족은 산으로 캠핑 모험을 떠납니다. 출발하기 전에 모두가 준비할 역할이 있어요. 아빠는 텐트를 점검하시고, 엄마는 따뜻한 담요를 챙기시고, 나는 손전등과 간식을 준비해요. 함께 일하는 건 정말 도움이 되고 재미있어요!',
          questions: [
            {
              id: 'tb_ybm_r1', sentenceBefore: 'My family is going on a camping', sentenceAfter: 'in the mountains.',
              prompt: 'YBM 핵심 어휘: "모험"은?',
              choices: ['adventure', 'homework', 'eraser'], answerIndex: 0,
              translation: '우리 가족은 산으로 캠핑 모험을 떠난다.',
              explanation: 'adventure는 신나는 "모험"을 뜻해요.',
              tip: 'go on a trip / adventure = 여행·모험을 떠나다!'
            },
            {
              id: 'tb_ybm_r2', sentenceBefore: 'Everyone has a job to', sentenceAfter: '.',
              prompt: '"준비하다"라는 뜻의 동사는?',
              choices: ['prepare', 'forget', 'sleep'], answerIndex: 0,
              translation: '모두가 준비해야 할 역할이 있다.',
              explanation: 'prepare는 미리 "준비하다"예요.',
              tip: 'prepare for ~ = ~을 준비하다!'
            },
            {
              id: 'tb_ybm_r3', sentenceBefore: 'Working together is so', sentenceAfter: 'and fun!',
              prompt: '"도움이 되는" 뜻의 형용사는?',
              choices: ['helpful', 'angry', 'heavy'], answerIndex: 0,
              translation: '함께 일하는 것은 매우 도움이 되고 재미있다!',
              explanation: 'help(도움) + -ful(가득한) = helpful(도움이 되는)!',
              tip: '명사 뒤에 -ful을 붙이면 "~가 가득한"(careful, wonderful, helpful) 형용사가 돼요!'
            }
          ]
        }
      },
      middle: {
        quizTitle: 'YBM(박준언·송미정) 핵심 문법 1분 퀴즈',
        questions: [
          {
            id: 'tb_ybm_m1', category: 'YBM 교과서·비교급',
            question: 'Learning together is much ( _____ ) enjoyable than studying alone.',
            choices: ['more', 'most', 'very', 'many'], answerIndex: 0,
            translation: '함께 배우는 것이 혼자 공부하는 것보다 훨씬 더 즐겁다.',
            explanation: 'enjoyable처럼 긴 단어(3음절 이상)의 비교급은 -er 대신 앞에 more를 붙여요. much는 비교급을 강조하는 "훨씬"이에요!',
            tip: '긴 형용사 비교급 = more + 형용사 + than!'
          },
          {
            id: 'tb_ybm_m2', category: 'YBM 교과서·동명사 주어',
            question: '( _____ ) English movies with subtitles helps improve listening skills.',
            choices: ['Watch', 'Watching', 'Watched', 'Watches'], answerIndex: 1,
            translation: '자막과 함께 영어 영화를 보는 것은 듣기 실력 향상에 도움이 된다.',
            explanation: '동사를 문장 맨 앞 주어("~하는 것")로 쓰려면 동명사(-ing)나 to부정사로 바꿔야 해요. 동명사 주어는 단수 취급해서 helps를 써요!',
            tip: '문장 맨 앞 "~하는 것은" = 동사-ing + 단수동사(-s)!'
          },
          {
            id: 'tb_ybm_m3', category: 'YBM 교과서·수동태',
            question: 'Hangul was ( _____ ) by King Sejong in the 15th century.',
            choices: ['create', 'creating', 'created', 'creates'], answerIndex: 2,
            translation: '한글은 15세기에 세종대왕에 의해 창제되었다.',
            explanation: '한글(Hangul)이 직접 만든 게 아니라 "만들어졌다"는 수동태이므로 [be동사 + 과거분사(created)]를 써요.',
            tip: '뒤에 "by + 만든 사람"이 보이면 수동태(be + p.p.) 확률 99%!'
          },
          {
            id: 'tb_ybm_m4', category: 'YBM 교과서·숙어',
            question: 'We ran ( _____ ) of milk, so let us buy some more.',
            choices: ['out', 'in', 'up', 'off'], answerIndex: 0,
            translation: '우유가 다 떨어졌으니 좀 더 사자.',
            explanation: 'run out of ~ 는 "(재료·시간 등이) 다 떨어지다"라는 YBM 필수 숙어예요.',
            tip: 'run out of = 다 떨어지다, 바닥나다!'
          }
        ]
      }
    },
    miraen: {
      unitTag: '미래엔 교과서',
      junior: {
        cardsTitle: '미래엔 교과서 · 감정과 자연',
        cards: [
          { word: 'happy', phonics: 'h · 해피', meaning: '행복한', emoji: '😄', example: 'I am happy today!', exampleKo: '나는 오늘 행복해!' },
          { word: 'turtle', phonics: 't · 터틀', meaning: '거북이', emoji: '🐢', example: 'The turtle walks slowly.', exampleKo: '거북이는 천천히 걸어.' },
          { word: 'melon', phonics: 'm · 멜론', meaning: '멜론', emoji: '🍈', example: 'Sweet green melon!', exampleKo: '달콤한 초록 멜론!' },
          { word: 'cloud', phonics: 'cl · 클라우드', meaning: '구름', emoji: '☁️', example: 'Look at the white cloud.', exampleKo: '하얀 구름을 봐.' },
          { word: 'soccer', phonics: 's · 사커', meaning: '축구', emoji: '⚽', example: 'Let us play soccer after school.', exampleKo: '방과 후에 축구하자.' },
          { word: 'cookie', phonics: 'c · 쿠키', meaning: '쿠키', emoji: '🍪', example: 'Have a warm cookie.', exampleKo: '따뜻한 쿠키 먹어.' }
        ]
      },
      upper: {
        flashTitle: '미래엔 교과서 필수 영단어',
        cards: [
          { word: 'culture', pos: '명사', meaning: '문화', example: 'Korean culture is loved worldwide.', exampleKo: '한국 문화는 전 세계에서 사랑받아.' },
          { word: 'bridge', pos: '명사', meaning: '다리', example: 'Walk across the wooden bridge.', exampleKo: '나무 다리를 건너가.' },
          { word: 'imagine', pos: '동사', meaning: '상상하다', example: 'Imagine a flying bicycle!', exampleKo: '하늘을 나는 자전거를 상상해 봐!' },
          { word: 'clever', pos: '형용사', meaning: '영리한', example: 'The clever fox found a way.', exampleKo: '영리한 여우가 방법을 찾았어.' },
          { word: 'cheer', pos: '동사', meaning: '응원하다', example: 'We cheer for our friends.', exampleKo: '우리는 친구들을 응원해.' },
          { word: 'memory', pos: '명사', meaning: '추억, 기억', example: 'It is my favorite childhood memory.', exampleKo: '내가 가장 좋아하는 어린 시절 추억이야.' }
        ],
        reading: {
          title: '미래엔 교과서 리딩 · 전통 문화 체험',
          titleEn: 'A Day at the Hanok Village',
          fullText: 'Last Sunday, I visited a traditional Hanok village to experience Korean culture. We wore colorful Hanbok and crossed a pretty wooden bridge. I also made sweet rice snacks with a clever chef. It became a wonderful memory for me!',
          translation: '지난 일요일에 한국 문화를 체험하러 전통 한옥마을에 갔어요. 우리는 알록달록한 한복을 입고 예쁜 나무 다리를 건넜어요. 또 솜씨 좋은 요리사님과 달콤한 쌀과자도 만들었어요. 정말 멋진 추억이 되었답니다!',
          questions: [
            {
              id: 'tb_mr_r1', sentenceBefore: 'I visited a Hanok village to experience Korean', sentenceAfter: '.',
              prompt: '미래엔 핵심 어휘: "문화"는?',
              choices: ['culture', 'camera', 'weather'], answerIndex: 0,
              translation: '한국 문화를 체험하기 위해 한옥마을에 방문했다.',
              explanation: 'culture는 한 나라의 전통과 생활 양식인 "문화"를 뜻해요.',
              tip: 'experience = 체험하다, 경험!'
            },
            {
              id: 'tb_mr_r2', sentenceBefore: 'We crossed a pretty wooden', sentenceAfter: '.',
              prompt: '강이나 개울을 건너는 "다리"는?',
              choices: ['bridge', 'bottle', 'pencil'], answerIndex: 0,
              translation: '우리는 예쁜 나무 다리를 건넜다.',
              explanation: 'bridge는 강을 건너는 "다리"예요.',
              tip: 'wooden = wood(나무) + -en(재료) = 나무로 만든!'
            },
            {
              id: 'tb_mr_r3', sentenceBefore: 'It became a wonderful', sentenceAfter: 'for me!',
              prompt: '"추억, 기억"을 뜻하는 단어는?',
              choices: ['memory', 'monkey', 'morning'], answerIndex: 0,
              translation: '그것은 나에게 멋진 추억이 되었다!',
              explanation: 'memory는 마음속에 남는 "기억, 추억"이에요.',
              tip: 'became은 become(~이 되다)의 과거형!'
            }
          ]
        }
      },
      middle: {
        quizTitle: '미래엔(최연희) 핵심 문법 1분 퀴즈',
        questions: [
          {
            id: 'tb_mr_m1', category: '미래엔 교과서·지각동사',
            question: 'I heard someone ( _____ ) a beautiful violin melody outside.',
            choices: ['playing', 'to play', 'played', 'plays'], answerIndex: 0,
            translation: '나는 밖에서 누군가가 아름다운 바이올린 선율을 연주하는 것을 들었다.',
            explanation: 'see, watch, hear, feel 같은 지각동사 뒤에는 to 없이 [동사원형]이나 진행을 강조하는 [-ing]를 써요!',
            tip: '지각동사(보다·듣다·느끼다) + 사람 + 동사원형 / -ing! (to부정사 불가!)'
          },
          {
            id: 'tb_mr_m2', category: '미래엔 교과서·가주어 It',
            question: 'It is fun ( _____ ) new English words with songs.',
            choices: ['learn', 'to learn', 'learned', 'learns'], answerIndex: 1,
            translation: '노래와 함께 새 영단어를 배우는 것은 재미있다.',
            explanation: 'It is + 형용사 + to부정사 = "~하는 것은 …하다" 구조예요!',
            tip: 'It is + 형용사 뒤에는 진짜 주어인 "to + 동사원형"이 따라와요!'
          },
          {
            id: 'tb_mr_m3', category: '미래엔 교과서·접속사 when',
            question: 'Call me as soon as you ( _____ ) at the airport.',
            choices: ['arrive', 'will arrive', 'arrived', 'arriving'], answerIndex: 0,
            translation: '공항에 도착하자마자 나에게 전화해 줘.',
            explanation: 'when, before, after, as soon as(~하자마자)처럼 시간을 나타내는 절에서는 미래 일이라도 현재시제(arrive)를 써요.',
            tip: '시간·조건 접속사(when/if/as soon as) 안에서는 will을 빼고 현재형!'
          },
          {
            id: 'tb_mr_m4', category: '미래엔 교과서·숙어',
            question: 'Please turn ( _____ ) the volume a little. It is too loud.',
            choices: ['down', 'on', 'into', 'out'], answerIndex: 0,
            translation: '소리가 너무 크니 볼륨을 조금 줄여 주세요.',
            explanation: 'turn down은 "(소리·온도를) 낮추다, 줄이다"라는 뜻이에요. 반대는 turn up(높이다)!',
            tip: 'turn down(줄이다/거절하다) ↔ turn up(높이다)!'
          }
        ]
      }
    },
    visang: {
      unitTag: '비상교육 교과서',
      junior: {
        cardsTitle: '비상 교과서 · 동물과 색깔 세상',
        cards: [
          { word: 'dolphin', phonics: 'd · 돌핀', meaning: '돌고래', emoji: '🐬', example: 'The dolphin can swim fast.', exampleKo: '돌고래는 빨리 헤엄칠 수 있어.' },
          { word: 'purple', phonics: 'p · 퍼플', meaning: '보라색', emoji: '💜', example: 'My bag is purple.', exampleKo: '내 가방은 보라색이야.' },
          { word: 'bread', phonics: 'br · 브레드', meaning: '빵', emoji: '🍞', example: 'I eat bread in the morning.', exampleKo: '나는 아침에 빵을 먹어.' },
          { word: 'piano', phonics: 'p · 피애노', meaning: '피아노', emoji: '🎹', example: 'Let us play the piano.', exampleKo: '피아노 치자.' },
          { word: 'tiger', phonics: 't · 타이거', meaning: '호랑이', emoji: '🐯', example: 'The tiger is strong.', exampleKo: '호랑이는 힘세.' },
          { word: 'moon', phonics: 'm · 문', meaning: '달', emoji: '🌙', example: 'The moon is bright tonight.', exampleKo: '오늘 밤 달이 밝아.' }
        ]
      },
      upper: {
        flashTitle: '비상 교과서 필수 영단어',
        cards: [
          { word: 'invent', pos: '동사', meaning: '발명하다', example: 'I want to invent a helpful robot.', exampleKo: '도움이 되는 로봇을 발명하고 싶어.' },
          { word: 'planet', pos: '명사', meaning: '행성', example: 'Mars is called the red planet.', exampleKo: '화성은 붉은 행성이라고 불려.' },
          { word: 'teamwork', pos: '명사', meaning: '협동심, 팀워크', example: 'Great teamwork helped us win!', exampleKo: '멋진 협동심 덕분에 이겼어!' },
          { word: 'brave', pos: '형용사', meaning: '용감한', example: 'Firefighters are very brave.', exampleKo: '소방관들은 정말 용감해.' },
          { word: 'concert', pos: '명사', meaning: '음악회, 콘서트', example: 'Our school concert starts at six.', exampleKo: '우리 학교 음악회는 6시에 시작해.' },
          { word: 'message', pos: '명사', meaning: '메시지, 전언', example: 'Send a thank-you message to mom.', exampleKo: '엄마께 감사 메시지를 보내 봐.' }
        ],
        reading: {
          title: '비상 교과서 리딩 · 꼬마 발명가 동아리',
          titleEn: 'Our Young Inventors Club',
          fullText: 'Every Wednesday, our Young Inventors Club meets in the science room. We love to invent creative tools that make daily life easier. Last month, we used teamwork to build a solar-powered mini fan! It was hard at first, but we stayed brave and finished it.',
          translation: '매주 수요일에 우리 꼬마 발명가 동아리는 과학실에서 모여요. 우리는 일상을 더 편하게 만드는 창의적인 도구를 발명하는 걸 좋아해요. 지난달에는 팀워크를 발휘해 태양열 미니 선풍기를 만들었어요! 처음엔 어려웠지만 용기를 잃지 않고 완성했답니다.',
          questions: [
            {
              id: 'tb_vs_r1', sentenceBefore: 'We love to', sentenceAfter: 'creative tools.',
              prompt: '비상 교과서 핵심 어휘: "발명하다"는?',
              choices: ['invent', 'sleep', 'eat'], answerIndex: 0,
              translation: '우리는 창의적인 도구를 발명하는 것을 좋아한다.',
              explanation: 'invent는 세상에 없던 새로운 것을 "발명하다"예요.',
              tip: 'invent(발명하다) → inventor(발명가)!'
            },
            {
              id: 'tb_vs_r2', sentenceBefore: 'We used', sentenceAfter: 'to build a solar-powered mini fan!',
              prompt: '"협동심, 팀워크"를 뜻하는 단어는?',
              choices: ['teamwork', 'breakfast', 'umbrella'], answerIndex: 0,
              translation: '우리는 태양열 미니 선풍기를 만들기 위해 협동심을 발휘했다!',
              explanation: 'team(팀) + work(일) = teamwork(협동심)!',
              tip: 'solar-powered = 태양 에너지로 움직이는!'
            },
            {
              id: 'tb_vs_r3', sentenceBefore: 'We stayed', sentenceAfter: 'and finished it.',
              prompt: '"용감한" 뜻의 형용사는?',
              choices: ['brave', 'tired', 'noisy'], answerIndex: 0,
              translation: '우리는 용감하게 끝까지 해냈다.',
              explanation: 'brave는 포기하지 않는 "용감한"이라는 뜻이에요.',
              tip: 'stay + 형용사 = ~한 상태를 유지하다!'
            }
          ]
        }
      },
      middle: {
        quizTitle: '비상(김진완) 핵심 문법 1분 퀴즈',
        questions: [
          {
            id: 'tb_vs_m1', category: '비상 교과서·to부정사 의미상 주어',
            question: 'It is easy ( _____ ) Jisu to solve math puzzles.',
            choices: ['of', 'for', 'to', 'with'], answerIndex: 1,
            translation: '지수가 수학 퍼즐을 푸는 것은 쉽다.',
            explanation: 'to부정사의 행동 주체("누가 ~하는지")를 밝힐 때 보통 [for + 사람]을 써요! (kind, nice 같은 성격 형용사일 때만 of!)',
            tip: 'It is easy/hard/important + for + 사람 + to부정사!'
          },
          {
            id: 'tb_vs_m2', category: '비상 교과서·현재완료 계속',
            question: 'They have known each other ( _____ ) 2021.',
            choices: ['for', 'since', 'during', 'in'], answerIndex: 1,
            translation: '그들은 2021년부터 서로 알고 지냈다.',
            explanation: '2021은 "시작된 시점"이에요! 시작 시점 앞에는 since(~이래로), 기간의 길이(3 years) 앞에는 for를 써요.',
            tip: 'since + 시작 시점(2021, last year) vs for + 기간(3 days, 5 years)!'
          },
          {
            id: 'tb_vs_m3', category: '비상 교과서·접속사 although',
            question: '( _____ ) the mountain was steep, we reached the top safely.',
            choices: ['Because', 'Although', 'Unless', 'So'], answerIndex: 1,
            translation: '산이 가팔랐지만, 우리는 안전하게 정상에 도착했다.',
            explanation: '"가팔랐다(어려움)" ↔ "안전하게 도착했다(성공)"처럼 반대되는 두 내용을 이을 때는 "비록 ~이지만" 뜻의 Although를 써요.',
            tip: 'Although (= Though) = 비록 ~이지만! (Although와 but은 한 문장에 같이 안 써요!)'
          },
          {
            id: 'tb_vs_m4', category: '비상 교과서·숙어',
            question: 'Do not put ( _____ ) today\'s work until tomorrow.',
            choices: ['off', 'on', 'up', 'in'], answerIndex: 0,
            translation: '오늘 할 일을 내일로 미루지 마라.',
            explanation: 'put off는 "(일·약속을) 미루다, 연기하다"라는 비상 교과서 필수 숙어예요.',
            tip: 'put off = 미루다 (= delay)!'
          }
        ]
      }
    }
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function getBaseCourse(gradeCode) {
    const code = gradeCode === 'g8' ? 'm2' : gradeCode;
    let base;
    if (code === 'g3') base = clone(global.Grade3Data);
    else if (code === 'g4') base = clone(Grade4Data);
    else if (code === 'g5') base = clone(global.Grade5Data);
    else if (code === 'g6') base = clone(Grade6Data);
    else if (code === 'm1') base = clone(Middle1Data);
    else if (code === 'm2') base = clone(global.Grade8Data);
    else if (code === 'm3') base = clone(Middle3Data);
    else base = clone(global.Grade3Data);

    const exp = global.AppDailyExpansion && global.AppDailyExpansion[code];
    if (exp) {
      if (Array.isArray(exp.units)) {
        base.units = (base.units || []).concat(clone(exp.units));
      }
      if (Array.isArray(exp.stages)) {
        base.stages = (base.stages || []).concat(clone(exp.stages));
      }
    }
    return base;
  }

  /**
   * 학생의 학년(초3~중3) + 선택한 학교 교과서 출판사를 조합하여 실제 코스 생성
   */
  function getCourseForProfile(profile) {
    const gradeMeta = getGradeMeta(profile.grade || profile.id);
    const tbId = profile.textbook || 'common';
    const course = getBaseCourse(gradeMeta.code);

    if (tbId !== 'common' && TEXTBOOK_PACKS[tbId]) {
      const pack = TEXTBOOK_PACKS[tbId];
      const bandPack = pack[gradeMeta.band];
      if (course.units && course.units[0]) {
        course.units[0].kicker = `${pack.unitTag} · ${gradeMeta.label}`;
      }
      if (gradeMeta.band === 'junior' && bandPack && bandPack.cards) {
        course.stages[0].title = bandPack.cardsTitle;
        course.stages[0].typeLabel = `${pack.unitTag} 단어 듣기`;
        course.stages[0].items = bandPack.cards;
      } else if (gradeMeta.band === 'upper' && bandPack) {
        if (bandPack.cards) {
          course.stages[0].title = bandPack.flashTitle;
          course.stages[0].typeLabel = `${pack.unitTag} 플래시카드`;
          course.stages[0].cards = bandPack.cards;
        }
        if (bandPack.reading && course.stages[2]) {
          course.stages[2].title = bandPack.reading.title;
          course.stages[2].typeLabel = `${pack.unitTag} 리딩+빈칸`;
          course.stages[2].titleEn = bandPack.reading.titleEn;
          course.stages[2].fullText = bandPack.reading.fullText;
          course.stages[2].translation = bandPack.reading.translation;
          course.stages[2].questions = bandPack.reading.questions;
        }
      } else if (gradeMeta.band === 'middle' && bandPack && bandPack.questions) {
        course.stages[0].title = bandPack.quizTitle;
        course.stages[0].typeLabel = `${pack.unitTag} 문법·숙어`;
        course.stages[0].questions = bandPack.questions.concat(course.stages[0].questions.slice(0, 2));
      }
    }

    return {
      gradeMeta,
      textbookMeta: getTextbookMeta(tbId),
      ...course
    };
  }

  function hashSeedStr(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function seededShuffle(arr, seedStr) {
    const copy = arr.slice();
    let s = hashSeedStr(seedStr) || 1;
    function nextRand() {
      s = (Math.imul(1664525, s) + 1013904223) >>> 0;
      return s / 4294967296;
    }
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(nextRand() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function collectFullQuestionPool(profile) {
    const course = getCourseForProfile(profile);
    const pool = [];
    const seenIds = new Set();

    function pushUnique(q) {
      if (!q || !q.id || seenIds.has(q.id)) return;
      seenIds.add(q.id);
      pool.push(q);
    }

    course.stages.forEach((st) => {
      if (st.type === 'quiz' && st.questions) {
        st.questions.forEach((q) => {
          pushUnique({
            id: `extra_${q.id}`,
            category: '오늘의 생활 표현',
            question: q.situation,
            speakText: q.speakText || q.choices[q.answerIndex],
            choices: q.choices,
            answerIndex: q.answerIndex,
            translation: q.translation || '',
            explanation: q.explanation || '',
            tip: q.tip || ''
          });
        });
      } else if (st.type === 'cards' && st.items) {
        st.items.forEach((it, idx) => {
          const others = st.items.filter((x) => x.word !== it.word).slice(0, 2).map((x) => x.meaning);
          pushUnique({
            id: `extra_w_${st.id}_${idx}`,
            category: '오늘의 단어 뜻',
            question: `${it.emoji} "${it.word}" 의 뜻으로 알맞은 것은?`,
            speakText: it.word,
            choices: [it.meaning, ...others],
            answerIndex: 0,
            translation: `${it.word} = ${it.meaning} (${it.example})`,
            explanation: `"${it.word}"는 "${it.meaning}"이라는 뜻이에요. 예문: ${it.example}`,
            tip: `${it.phonics || it.word} 소리를 따라 읽어 보세요!`
          });
        });
      } else if (st.type === 'flashcards' && st.cards) {
        st.cards.forEach((c, idx) => {
          const others = st.cards.filter((x) => x.word !== c.word).slice(0, 2).map((x) => x.meaning);
          pushUnique({
            id: `extra_fc_${st.id}_${idx}`,
            category: '오늘의 교과 어휘',
            question: `영단어 "${c.word}" (${c.pos})의 뜻은 무엇일까요?`,
            speakText: c.word,
            choices: [c.meaning, ...others],
            answerIndex: 0,
            translation: `${c.example} (${c.exampleKo})`,
            explanation: `"${c.word}"는 "${c.meaning}"이라는 뜻의 교과 필수 단어예요.`,
            tip: `예문으로 기억해요: ${c.example}`
          });
        });
      } else if (st.type === 'timed_quiz' && st.questions) {
        st.questions.forEach((q) => {
          pushUnique({
            id: `extra_${q.id}`,
            category: `오늘의 문법 · ${q.category}`,
            question: q.question,
            speakText: q.question.replace(/\(\s*_+\s*\)/g, q.choices[q.answerIndex]),
            choices: q.choices,
            answerIndex: q.answerIndex,
            translation: q.translation || '',
            explanation: q.explanation || '',
            tip: q.tip || '',
            wrongTrap: q.wrongTrap || ''
          });
        });
      } else if (st.type === 'reading' && st.questions) {
        st.questions.forEach((q) => {
          const promptText = q.question || `${q.prompt}\n"${q.sentenceBefore} ( ___ ) ${q.sentenceAfter}"`;
          pushUnique({
            id: `extra_${q.id}`,
            category: '오늘의 리딩 복습',
            question: promptText,
            speakText: q.sentenceBefore ? `${q.sentenceBefore} ${q.choices[q.answerIndex]} ${q.sentenceAfter}` : '',
            choices: q.choices,
            answerIndex: q.answerIndex,
            translation: q.translation || '',
            explanation: q.explanation || '',
            tip: q.tip || ''
          });
        });
      }
    });

    // 같은 학년군(band)의 다른 교과서 팩 문제도 데일리 풀에 합류시켜 매일 다양하게 출제
    const band = course.gradeMeta.band;
    Object.keys(TEXTBOOK_PACKS).forEach((tbKey) => {
      const pack = TEXTBOOK_PACKS[tbKey];
      const bp = pack && pack[band];
      if (!bp) return;
      if (band === 'junior' && bp.cards) {
        bp.cards.forEach((it, idx) => {
          const others = bp.cards.filter((x) => x.word !== it.word).slice(0, 2).map((x) => x.meaning);
          pushUnique({
            id: `tb_pool_${tbKey}_j_${idx}`,
            category: `${pack.unitTag} 어휘`,
            question: `${it.emoji} "${it.word}" 의 뜻으로 알맞은 것은?`,
            speakText: it.word,
            choices: [it.meaning, ...others],
            answerIndex: 0,
            translation: `${it.word} = ${it.meaning} (${it.example})`,
            explanation: `"${it.word}"는 "${it.meaning}"이라는 뜻이에요.`,
            tip: `${it.phonics || it.word} 발음을 소리 내어 읽어 보세요!`
          });
        });
      } else if (band === 'upper') {
        if (bp.cards) {
          bp.cards.forEach((c, idx) => {
            const others = bp.cards.filter((x) => x.word !== c.word).slice(0, 2).map((x) => x.meaning);
            pushUnique({
              id: `tb_pool_${tbKey}_u_${idx}`,
              category: `${pack.unitTag} 어휘`,
              question: `영단어 "${c.word}" (${c.pos})의 뜻은 무엇일까요?`,
              speakText: c.word,
              choices: [c.meaning, ...others],
              answerIndex: 0,
              translation: `${c.example} (${c.exampleKo})`,
              explanation: `"${c.word}"는 "${c.meaning}"이라는 뜻이에요.`,
              tip: `예문: ${c.example}`
            });
          });
        }
        if (bp.reading && bp.reading.questions) {
          bp.reading.questions.forEach((q) => {
            pushUnique({
              id: `tb_pool_${tbKey}_${q.id}`,
              category: `${pack.unitTag} 리딩`,
              question: `${q.prompt}\n"${q.sentenceBefore} ( ___ ) ${q.sentenceAfter}"`,
              speakText: `${q.sentenceBefore} ${q.choices[q.answerIndex]} ${q.sentenceAfter}`,
              choices: q.choices,
              answerIndex: q.answerIndex,
              translation: q.translation || '',
              explanation: q.explanation || '',
              tip: q.tip || ''
            });
          });
        }
      } else if (band === 'middle' && bp.questions) {
        bp.questions.forEach((q) => {
          pushUnique({
            id: `tb_pool_${tbKey}_${q.id}`,
            category: q.category || `${pack.unitTag} 문법`,
            question: q.question,
            speakText: q.question.replace(/\(\s*_+\s*\)/g, q.choices[q.answerIndex]),
            choices: q.choices,
            answerIndex: q.answerIndex,
            translation: q.translation || '',
            explanation: q.explanation || '',
            tip: q.tip || '',
            wrongTrap: q.wrongTrap || ''
          });
        });
      }
    });

    return pool;
  }

  /**
   * 12단계 정규 코스를 모두 끝낸 뒤에도 매일 한국시간(KST) 밤 12시마다
   * 새로운 문제 세트로 자동 갱신되는 데일리 마스터 진도 생성
   */
  function getDailyMasterStage(profile, kstDateStr, dayNumber) {
    const gradeMeta = getGradeMeta(profile.grade || profile.id);
    const pool = collectFullQuestionPool(profile);
    const seed = `${kstDateStr}::${gradeMeta.code}::${dayNumber}`;
    const ordered = seededShuffle(pool, seed);
    const count = Math.min(6, ordered.length);
    const questions = ordered.slice(0, count).map((q, idx) => {
      const correctText = q.choices[q.answerIndex];
      const mixedChoices = seededShuffle(q.choices, `${seed}::c${idx}`);
      return {
        ...q,
        choices: mixedChoices,
        answerIndex: mixedChoices.indexOf(correctText)
      };
    });

    return {
      id: `__daily_${kstDateStr}`,
      isDailyMaster: true,
      kstDate: kstDateStr,
      dayNumber,
      icon: '🌟',
      stepNum: dayNumber,
      title: `Day ${dayNumber} 데일리 마스터 진도`,
      typeLabel: `${gradeMeta.short} 매일 새 문제 6선 (KST 00시 갱신)`,
      questions
    };
  }

  /**
   * 오늘의 학습 완료 후에도 무제한으로 풀 수 있는 추가 학습(보너스 랜덤 퀴즈) 문제 생성
   */
  function getExtraPracticeQuestions(profile) {
    const pool = collectFullQuestionPool(profile);
    // 보기 섞기 & 5문제 랜덤 추출
    const shuffled = pool.sort(() => Math.random() - 0.5).slice(0, 5).map((q) => {
      const correctText = q.choices[q.answerIndex];
      const mixedChoices = q.choices.slice().sort(() => Math.random() - 0.5);
      return {
        ...q,
        choices: mixedChoices,
        answerIndex: mixedChoices.indexOf(correctText)
      };
    });

    return shuffled;
  }

  /**
   * 초보자도 한눈에 이해할 수 있는 쉬운 오답/정답 해설 HTML 생성
   */
  function buildBeginnerExplanationHtml(q, correctAnswerText) {
    const esc = global.AppFeedback.escapeHtml;
    const parts = [];
    if (correctAnswerText) {
      parts.push(`<div class="exp-row"><strong>✅ 정답:</strong> ${esc(correctAnswerText)}</div>`);
    }
    if (q.translation) {
      parts.push(`<div class="exp-row"><strong>🇰🇷 문장 해석:</strong> ${esc(q.translation)}</div>`);
    }
    if (q.explanation) {
      parts.push(`<div class="exp-row"><strong>💡 쉬운 설명:</strong> ${esc(q.explanation)}</div>`);
    }
    if (q.tip) {
      parts.push(`<div class="exp-row exp-tip"><strong>🧠 기억 꿀팁:</strong> ${esc(q.tip)}</div>`);
    }
    if (q.wrongTrap) {
      parts.push(`<div class="exp-row exp-trap"><strong>⚠️ 헷갈림 주의:</strong> ${esc(q.wrongTrap)}</div>`);
    }
    return `<div class="beginner-exp">${parts.join('')}</div>`;
  }

  global.AppCurriculum = {
    GRADES,
    TEXTBOOKS,
    DAILY_GOALS,
    getGradeMeta,
    getTextbookMeta,
    getCourseForProfile,
    getDailyMasterStage,
    getExtraPracticeQuestions,
    buildBeginnerExplanationHtml
  };
})(window);
