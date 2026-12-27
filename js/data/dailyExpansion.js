(function (global) {
  /**
   * 전 학년(초3~중3) 확장 커리큘럼 (UNIT 3 · UNIT 4 / 7~12단계)
   * 한국시간(KST) 밤 12시마다 매일 새로운 진도가 열리도록 학년별 12단계(2주+ 코스)를 제공합니다.
   */
  global.AppDailyExpansion = {
    g3: {
      units: [
        { id: 'u3', kicker: 'UNIT 3 · 우리 가족과 신체', title: '가족·몸·숫자 영단어와 인사 표현', icon: '👨‍👩‍👧‍👦' },
        { id: 'u4', kicker: 'UNIT 4 · 탈것과 자연 탐험', title: '탈것·동물·일상 동작 생활 영어', icon: '🚌' }
      ],
      stages: [
        {
          id: 'g3_s7', unitId: 'u3', stepNum: 7, type: 'cards', icon: '👨‍👩‍👧',
          title: '우리 가족·몸 그림 카드', typeLabel: '그림·이모지 듣기',
          items: [
            { word: 'mother', phonics: 'm · 마더', meaning: '어머니, 엄마', emoji: '👩', example: 'This is my mother.', exampleKo: '이분은 우리 엄마예요.' },
            { word: 'father', phonics: 'f · 파더', meaning: '아버지, 아빠', emoji: '👨', example: 'My father is tall.', exampleKo: '우리 아빠는 키가 커요.' },
            { word: 'sister', phonics: 's · 시스터', meaning: '언니, 누나, 여동생', emoji: '👧', example: 'I love my sister.', exampleKo: '나는 내 여동생을 사랑해요.' },
            { word: 'brother', phonics: 'br · 브라더', meaning: '형, 오빠, 남동생', emoji: '👦', example: 'My brother likes soccer.', exampleKo: '내 남동생은 축구를 좋아해요.' },
            { word: 'hand', phonics: 'h · 핸드', meaning: '손', emoji: '✋', example: 'Wash your hands, please.', exampleKo: '손을 깨끗이 씻으세요.' },
            { word: 'smile', phonics: 'sm · 스마일', meaning: '미소, 웃다', emoji: '😄', example: 'Give me a big smile!', exampleKo: '활짝 웃어 보세요!' }
          ]
        },
        {
          id: 'g3_s8', unitId: 'u3', stepNum: 8, type: 'match', icon: '🧩',
          title: '가족·신체 파닉스 짝 맞추기', typeLabel: '그림 ↔ 영단어 매칭',
          rounds: [
            {
              instruction: '우리 가족을 나타내는 영어 단어를 짝지어 보세요!',
              pairs: [
                { id: 'g3p17', left: '👩 엄마', right: 'mother', speak: 'mother' },
                { id: 'g3p18', left: '👨 아빠', right: 'father', speak: 'father' },
                { id: 'g3p19', left: '👧 여동생/누나', right: 'sister', speak: 'sister' },
                { id: 'g3p20', left: '👦 남동생/형', right: 'brother', speak: 'brother' }
              ]
            },
            {
              instruction: '몸과 표정 단어를 소리와 함께 연결해요!',
              pairs: [
                { id: 'g3p21', left: '✋ 손', right: 'hand', speak: 'hand' },
                { id: 'g3p22', left: '👀 눈', right: 'eye', speak: 'eye' },
                { id: 'g3p23', left: '👃 코', right: 'nose', speak: 'nose' },
                { id: 'g3p24', left: '😄 미소', right: 'smile', speak: 'smile' }
              ]
            }
          ]
        },
        {
          id: 'g3_s9', unitId: 'u3', stepNum: 9, type: 'quiz', icon: '🏠',
          title: '가족 소개·나이 묻기 퀴즈', typeLabel: '초3 생활 표현 퀴즈',
          questions: [
            {
              id: 'g3_q11', emoji: '👩',
              situation: '친구에게 "이분은 우리 엄마야."라고 소개할 때는?',
              speakText: 'This is my mother.',
              choices: ['This is my mother.', 'Close the door.', 'It is sunny.'],
              answerIndex: 0,
              translation: 'This is my mother. = 이분은 우리 엄마예요.',
              explanation: '가까이 있는 사람이나 물건을 소개할 때는 "This is ~"를 써요.',
              tip: 'This is my ~ = 이 사람은 나의 ~야!'
            },
            {
              id: 'g3_q12', emoji: '🎂',
              situation: '친구의 나이를 영어로 물어볼 때 쓰는 말은?',
              speakText: 'How old are you?',
              choices: ['What is this?', 'How old are you?', 'Where are you?'],
              answerIndex: 1,
              translation: 'How old are you? = 너는 몇 살이니?',
              explanation: '나이를 물어볼 때는 "How old are you?"라고 말해요.',
              tip: 'old = 나이 든! How old = 몇 살?'
            },
            {
              id: 'g3_q13', emoji: '✋',
              situation: '밥 먹기 전에 "손을 씻으세요."를 영어로 하면?',
              speakText: 'Wash your hands.',
              choices: ['Open your book.', 'Wash your hands.', 'Sit down, please.'],
              answerIndex: 1,
              translation: 'Wash your hands. = 손을 씻으세요.',
              explanation: 'wash는 "씻다", hands는 "양손"이에요.',
              tip: 'wash = 씻다! hand = 손!'
            },
            {
              id: 'g3_q14', emoji: '🎈',
              situation: '"나는 열 살이야."라고 대답하려면?',
              speakText: 'I am ten years old.',
              choices: ['I am ten years old.', 'I like milk.', 'Thank you very much.'],
              answerIndex: 0,
              translation: 'I am ten years old. = 나는 열 살이에요.',
              explanation: '나이를 대답할 때는 "I am [숫자] years old."라고 말해요.',
              tip: 'nine(9), ten(10), eleven(11)!'
            }
          ]
        },
        {
          id: 'g3_s10', unitId: 'u4', stepNum: 10, type: 'cards', icon: '🚌',
          title: '탈것·자연 그림 카드', typeLabel: '그림·이모지 듣기',
          items: [
            { word: 'bus', phonics: 'b · 버스', meaning: '버스', emoji: '🚌', example: 'The yellow bus is coming.', exampleKo: '노란 버스가 오고 있어요.' },
            { word: 'train', phonics: 'tr · 트레인', meaning: '기차', emoji: '🚆', example: 'The train is very fast.', exampleKo: '기차는 정말 빨라요.' },
            { word: 'tree', phonics: 'tr · 트리', meaning: '나무', emoji: '🌳', example: 'Look at the green tree.', exampleKo: '초록 나무를 보세요.' },
            { word: 'bird', phonics: 'b · 버드', meaning: '새', emoji: '🐦', example: 'A little bird can fly.', exampleKo: '작은 새가 날 수 있어요.' },
            { word: 'jump', phonics: 'j · 점프', meaning: '뛰다, 점프하다', emoji: '🦘', example: 'I can jump high!', exampleKo: '나는 높이 뛸 수 있어요!' },
            { word: 'swim', phonics: 'sw · 스윔', meaning: '수영하다', emoji: '🏊', example: 'Can you swim?', exampleKo: '너는 수영할 수 있니?' }
          ]
        },
        {
          id: 'g3_s11', unitId: 'u4', stepNum: 11, type: 'match', icon: '🚆',
          title: '탈것·동작 짝 맞추기', typeLabel: '그림 ↔ 영단어 매칭',
          rounds: [
            {
              instruction: '탈것과 자연 그림을 알맞은 영단어와 연결해요!',
              pairs: [
                { id: 'g3p25', left: '🚌 버스', right: 'bus', speak: 'bus' },
                { id: 'g3p26', left: '🚆 기차', right: 'train', speak: 'train' },
                { id: 'g3p27', left: '🌳 나무', right: 'tree', speak: 'tree' },
                { id: 'g3p28', left: '🐦 새', right: 'bird', speak: 'bird' }
              ]
            },
            {
              instruction: '몸으로 하는 동작 단어를 짝지어 보세요!',
              pairs: [
                { id: 'g3p29', left: '🦘 뛰다', right: 'jump', speak: 'jump' },
                { id: 'g3p30', left: '🏊 수영하다', right: 'swim', speak: 'swim' },
                { id: 'g3p31', left: '🏃 달리다', right: 'run', speak: 'run' },
                { id: 'g3p32', left: '🎤 노래하다', right: 'sing', speak: 'sing' }
              ]
            }
          ]
        },
        {
          id: 'g3_s12', unitId: 'u4', stepNum: 12, type: 'quiz', icon: '🌟',
          title: '할 수 있어요! 동작 표현 퀴즈', typeLabel: '초3 생활 표현 퀴즈',
          questions: [
            {
              id: 'g3_q15', emoji: '🏊',
              situation: '친구에게 "너 수영할 수 있니?"라고 물어볼 때는?',
              speakText: 'Can you swim?',
              choices: ['Can you swim?', 'Do you apple?', 'Who is bus?'],
              answerIndex: 0,
              translation: 'Can you swim? = 너는 수영할 수 있니?',
              explanation: '"~할 수 있니?"라고 능력을 물어볼 때는 "Can you + 동작?"을 써요.',
              tip: 'Can you ~? = 너 ~할 수 있어?'
            },
            {
              id: 'g3_q16', emoji: '🐦',
              situation: '"응, 나는 할 수 있어!"라고 힘차게 대답하려면?',
              speakText: 'Yes, I can!',
              choices: ['No, it is red.', 'Yes, I can!', 'Good evening.'],
              answerIndex: 1,
              translation: 'Yes, I can! = 응, 나는 할 수 있어!',
              explanation: 'Can you ~? 로 물었을 때 긍정 대답은 "Yes, I can!"이에요.',
              tip: 'Can으로 물으면 can으로 대답해요!'
            },
            {
              id: 'g3_q17', emoji: '🌳',
              situation: '"저 큰 나무를 봐!"라고 말할 때는?',
              speakText: 'Look at the big tree.',
              choices: ['Look at the big tree.', 'Eat the big tree.', 'Sleep on the tree.'],
              answerIndex: 0,
              translation: 'Look at the big tree. = 저 큰 나무를 봐.',
              explanation: 'Look at ~ 은 "~을 봐!"라고 주의를 끌 때 쓰는 말이에요.',
              tip: 'Look at ~ = ~을 봐!'
            },
            {
              id: 'g3_q18', emoji: '🙌',
              situation: '헤어질 때 "내일 또 만나!"라고 인사하려면?',
              speakText: 'See you tomorrow!',
              choices: ['See you tomorrow!', 'Nice to meet you.', 'I am hungry.'],
              answerIndex: 0,
              translation: 'See you tomorrow! = 내일 만나!',
              explanation: 'See you tomorrow!는 "내일 또 보자!"라는 밝은 작별 인사예요.',
              tip: 'tomorrow = 내일!'
            }
          ]
        }
      ]
    },

    g4: {
      units: [
        { id: 'u3', kicker: 'UNIT 3 · 초4 요일과 학교생활', title: '요일·과목 어휘와 방과 후 대화', icon: '📅' },
        { id: 'u4', kicker: 'UNIT 4 · 초4 감정과 음식 주문', title: '감정·음식 어휘와 식당 생활 영어', icon: '🍔' }
      ],
      stages: [
        {
          id: 'g4_s7', unitId: 'u3', stepNum: 7, type: 'cards', icon: '📅',
          title: '요일·과목 그림 카드', typeLabel: '그림·음성 단어 듣기',
          items: [
            { word: 'Monday', phonics: 'm · 먼데이', meaning: '월요일', emoji: '📅', example: 'I have art class on Monday.', exampleKo: '나는 월요일에 미술 수업이 있어요.' },
            { word: 'Friday', phonics: 'fr · 프라이데이', meaning: '금요일', emoji: '🎉', example: 'Friday is my favorite day.', exampleKo: '금요일은 내가 제일 좋아하는 날이에요.' },
            { word: 'music', phonics: 'm · 뮤직', meaning: '음악', emoji: '🎵', example: 'We sing in music class.', exampleKo: '우리는 음악 시간에 노래해요.' },
            { word: 'science', phonics: 'sc · 사이언스', meaning: '과학', emoji: '🔬', example: 'Science is very interesting.', exampleKo: '과학은 아주 재미있어요.' },
            { word: 'math', phonics: 'm · 매쓰', meaning: '수학', emoji: '➗', example: 'I study math every day.', exampleKo: '나는 매일 수학을 공부해요.' },
            { word: 'violin', phonics: 'v · 바이올린', meaning: '바이올린', emoji: '🎻', example: 'He plays the violin well.', exampleKo: '그는 바이올린을 잘 켜요.' }
          ]
        },
        {
          id: 'g4_s8', unitId: 'u3', stepNum: 8, type: 'match', icon: '🎵',
          title: '과목·요일 짝 맞추기', typeLabel: '그림 ↔ 영단어 매칭',
          rounds: [
            {
              instruction: '학교 과목 그림과 영어 단어를 연결해 보세요!',
              pairs: [
                { id: 'g4p17', left: '🎵 음악', right: 'music', speak: 'music' },
                { id: 'g4p18', left: '🔬 과학', right: 'science', speak: 'science' },
                { id: 'g4p19', left: '➗ 수학', right: 'math', speak: 'math' },
                { id: 'g4p20', left: '🎨 미술', right: 'art', speak: 'art' }
              ]
            },
            {
              instruction: '요일과 방과 후 활동 단어를 짝지어 보세요!',
              pairs: [
                { id: 'g4p21', left: '📅 월요일', right: 'Monday', speak: 'Monday' },
                { id: 'g4p22', left: '🎉 금요일', right: 'Friday', speak: 'Friday' },
                { id: 'g4p23', left: '🎻 바이올린', right: 'violin', speak: 'violin' },
                { id: 'g4p24', left: '📚 도서관', right: 'library', speak: 'library' }
              ]
            }
          ]
        },
        {
          id: 'g4_s9', unitId: 'u3', stepNum: 9, type: 'quiz', icon: '🗓️',
          title: '요일·수업 대화 퀴즈', typeLabel: '초4 생활 표현 퀴즈',
          questions: [
            {
              id: 'g4_q9', emoji: '📅',
              situation: '"오늘 무슨 요일이야?"라고 물어볼 때 쓰는 표현은?',
              speakText: 'What day is it today?',
              choices: ['What day is it today?', 'What color do you like?', 'How tall are you?'],
              answerIndex: 0,
              translation: 'What day is it today? = 오늘 무슨 요일이에요?',
              explanation: '요일을 물을 때는 "What day is it today?"라고 말해요.',
              tip: 'What time(몇 시) vs What day(무슨 요일)!'
            },
            {
              id: 'g4_q10', emoji: '🎵',
              situation: '"나는 수요일에 음악 수업이 있어."를 영어로 하면?',
              speakText: 'I have music class on Wednesday.',
              choices: ['I have music class on Wednesday.', 'I am music class.', 'Open the music class.'],
              answerIndex: 0,
              translation: 'I have music class on Wednesday. = 수요일에 음악 수업이 있어요.',
              explanation: '요일 앞에는 항상 전치사 on을 붙여요! (on Monday, on Wednesday)',
              tip: '요일 앞에는 무조건 on!'
            },
            {
              id: 'g4_q11', emoji: '🔬',
              situation: '친구가 가장 좋아하는 과목을 물어볼 때는?',
              speakText: 'What is your favorite subject?',
              choices: ['What is your favorite subject?', 'Where is the bakery?', 'Can you swim?'],
              answerIndex: 0,
              translation: 'What is your favorite subject? = 가장 좋아하는 과목이 뭐야?',
              explanation: 'favorite는 "가장 좋아하는", subject는 "과목"이에요.',
              tip: 'favorite subject = 최애 과목!'
            },
            {
              id: 'g4_q12', emoji: '🏃',
              situation: '"방과 후에 뭐 해?"라고 물어보려면?',
              speakText: 'What do you do after school?',
              choices: ['What do you do after school?', 'Is it snowing?', 'How much is this?'],
              answerIndex: 0,
              translation: 'What do you do after school? = 방과 후에 무엇을 하니?',
              explanation: 'after school은 "학교가 끝난 후(방과 후)"라는 뜻이에요.',
              tip: 'after = ~후에! after school = 방과 후에!'
            }
          ]
        },
        {
          id: 'g4_s10', unitId: 'u4', stepNum: 10, type: 'cards', icon: '🍔',
          title: '음식·감정 그림 카드', typeLabel: '그림·음성 단어 듣기',
          items: [
            { word: 'hungry', phonics: 'h · 헝그리', meaning: '배고픈', emoji: '😋', example: 'I am very hungry now.', exampleKo: '나는 지금 아주 배고파요.' },
            { word: 'thirsty', phonics: 'th · 써스티', meaning: '목마른', emoji: '🥤', example: 'Are you thirsty? Drink water.', exampleKo: '목마르니? 물을 마셔.' },
            { word: 'sandwich', phonics: 's · 샌드위치', meaning: '샌드위치', emoji: '🥪', example: 'I want a chicken sandwich.', exampleKo: '치킨 샌드위치를 먹고 싶어요.' },
            { word: 'juice', phonics: 'j · 주스', meaning: '주스', emoji: '🧃', example: 'Can I have orange juice?', exampleKo: '오렌지 주스 좀 마실 수 있을까요?' },
            { word: 'tired', phonics: 't · 타이어드', meaning: '피곤한', emoji: '😪', example: 'I feel a little tired.', exampleKo: '조금 피곤한 기분이에요.' },
            { word: 'excited', phonics: 'ex · 익사이티드', meaning: '신난, 들뜬', emoji: '🤩', example: 'We are so excited!', exampleKo: '우리는 정말 신났어요!' }
          ]
        },
        {
          id: 'g4_s11', unitId: 'u4', stepNum: 11, type: 'match', icon: '🥪',
          title: '감정·음식 짝 맞추기', typeLabel: '그림 ↔ 영단어 매칭',
          rounds: [
            {
              instruction: '기분과 상태를 나타내는 단어를 연결해 보세요!',
              pairs: [
                { id: 'g4p25', left: '😋 배고픈', right: 'hungry', speak: 'hungry' },
                { id: 'g4p26', left: '🥤 목마른', right: 'thirsty', speak: 'thirsty' },
                { id: 'g4p27', left: '😪 피곤한', right: 'tired', speak: 'tired' },
                { id: 'g4p28', left: '🤩 신난', right: 'excited', speak: 'excited' }
              ]
            },
            {
              instruction: '맛있는 간식 영단어를 짝지어 보세요!',
              pairs: [
                { id: 'g4p29', left: '🥪 샌드위치', right: 'sandwich', speak: 'sandwich' },
                { id: 'g4p30', left: '🧃 주스', right: 'juice', speak: 'juice' },
                { id: 'g4p31', left: '🥗 샐러드', right: 'salad', speak: 'salad' },
                { id: 'g4p32', left: '🍪 쿠키', right: 'cookie', speak: 'cookie' }
              ]
            }
          ]
        },
        {
          id: 'g4_s12', unitId: 'u4', stepNum: 12, type: 'quiz', icon: '🍽️',
          title: '간식 주문·기분 대화 퀴즈', typeLabel: '초4 생활 표현 퀴즈',
          questions: [
            {
              id: 'g4_q13', emoji: '🥪',
              situation: '식당에서 "샌드위치 하나 주세요."라고 정중히 주문할 때는?',
              speakText: 'I would like a sandwich, please.',
              choices: ['I would like a sandwich, please.', 'I am a sandwich.', 'Close the sandwich.'],
              answerIndex: 0,
              translation: 'I would like a sandwich, please. = 샌드위치 하나 주세요.',
              explanation: '"I would like ~, please."는 가게에서 정중하게 주문할 때 쓰는 표현이에요.',
              tip: 'would like = ~을 원해요(정중한 표현)!'
            },
            {
              id: 'g4_q14', emoji: '🥤',
              situation: '목마른 친구에게 "물 좀 마실래?"라고 권할 때는?',
              speakText: 'Do you want some water?',
              choices: ['Do you want some water?', 'What time is water?', 'Where is Monday?'],
              answerIndex: 0,
              translation: 'Do you want some water? = 물 좀 마실래?',
              explanation: 'Do you want ~? 는 "너 ~ 원하니?"라고 물어볼 때 써요.',
              tip: 'want = 원하다, 먹고/마시고 싶다!'
            },
            {
              id: 'g4_q15', emoji: '🤩',
              situation: '"오늘 소풍 가서 정말 신나!"에 어울리는 문장은?',
              speakText: 'I am so excited today!',
              choices: ['I am so tired today.', 'I am so excited today!', 'It is rainy today.'],
              answerIndex: 1,
              translation: 'I am so excited today! = 오늘 정말 신나요!',
              explanation: 'excited는 기대되어서 "신난, 들뜬" 기분을 나타내요.',
              tip: 'happy(행복한) · excited(신난)!'
            },
            {
              id: 'g4_q16', emoji: '🙏',
              situation: '친구가 "Thank you!"라고 했을 때 "천만에요!"라고 답하려면?',
              speakText: "You're welcome!",
              choices: ['See you!', "You're welcome!", 'Good morning!'],
              answerIndex: 1,
              translation: "You're welcome! = 천만에요!",
              explanation: '고맙다는 인사에 기분 좋게 답하는 짝꿍 표현은 "You\'re welcome!"이에요.',
              tip: 'Thank you! ↔ You\'re welcome!'
            }
          ]
        }
      ]
    },

    g5: {
      units: [
        { id: 'u3', kicker: 'UNIT 3 · 초5 일상과 건강', title: '습관·운동 영단어와 조언 문장 만들기', icon: '🏃' },
        { id: 'u4', kicker: 'UNIT 4 · 초5 자연과 우주', title: '별·동물 이야기 문장 배열과 리딩', icon: '🌌' }
      ],
      stages: [
        {
          id: 'g5_s7', unitId: 'u3', stepNum: 7, type: 'flashcards', icon: '🏃',
          title: '교과 필수 영단어 3 (건강·습관)', typeLabel: '영단어 플래시카드',
          cards: [
            { word: 'exercise', pos: '동사/명사', meaning: '운동하다, 운동', example: 'I exercise in the park every morning.', exampleKo: '나는 매일 아침 공원에서 운동해.' },
            { word: 'vegetable', pos: '명사', meaning: '채소', example: 'Fresh vegetables are good for you.', exampleKo: '신선한 채소는 몸에 좋아.' },
            { word: 'enough', pos: '형용사/부사', meaning: '충분한', example: 'Get enough sleep every night.', exampleKo: '매일 밤 충분한 잠을 자.' },
            { word: 'headache', pos: '명사', meaning: '두통, 머리 아픔', example: 'I have a bad headache today.', exampleKo: '오늘 머리가 많이 아파.' },
            { word: 'rest', pos: '명사/동사', meaning: '휴식, 쉬다', example: 'Take a short rest now.', exampleKo: '지금 잠깐 휴식을 취해.' },
            { word: 'stretch', pos: '동사', meaning: '스트레칭하다, 뻗다', example: 'Let us stretch our arms first.', exampleKo: '먼저 팔을 쭉 스트레칭하자.' }
          ]
        },
        {
          id: 'g5_s8', unitId: 'u3', stepNum: 8, type: 'sentence', icon: '💪',
          title: '건강 습관 문장 배열', typeLabel: '단어 카드 눌러 문장 만들기',
          items: [
            {
              id: 'g5_sen11', korean: '나는 매일 아침 공원에서 운동해요.',
              answer: ['I', 'exercise', 'in', 'the', 'park', 'every', 'morning.'],
              hint: '주어(I) + 동사(exercise) + 장소 + 시간 순서예요.',
              explanation: '영어 문장은 [누가 + 한다 + 어디서 + 언제] 순서로 자연스럽게 이어져요.',
              tip: '장소(in the park)가 시간(every morning)보다 먼저 와요!'
            },
            {
              id: 'g5_sen12', korean: '충분한 물을 마시는 것을 잊지 마세요.',
              answer: ['Drink', 'enough', 'water', 'every', 'day.'],
              hint: '동사원형(Drink)으로 시작하는 건강 조언 문장이에요.',
              explanation: '동사원형으로 시작하면 "~하세요"라는 조언 명령문이 돼요.',
              tip: 'enough + 명사 = 충분한 ~!'
            },
            {
              id: 'g5_sen13', korean: '오늘 어디가 아프니?',
              answer: ['What', 'is', 'wrong', 'with', 'you?'],
              hint: 'What is wrong with ~ (~에 무슨 문제 있니?) 패턴이에요.',
              explanation: '아프거나 속상해 보이는 친구에게 "What is wrong?"이라고 물어요.',
              tip: 'What is wrong? = 무슨 일이야? / 어디 아파?'
            },
            {
              id: 'g5_sen14', korean: '잠깐 휴식을 취하고 따뜻하게 지내세요.',
              answer: ['Take', 'a', 'good', 'rest', 'today.'],
              hint: '휴식을 취하다 = Take a rest!',
              explanation: 'take a rest는 "휴식을 취하다, 쉬다"라는 초5 필수 표현이에요.',
              tip: 'take a good rest = 푹 쉬다!'
            }
          ]
        },
        {
          id: 'g5_s9', unitId: 'u3', stepNum: 9, type: 'reading', icon: '🥗',
          title: '짧은 리딩 · 나의 건강한 하루', typeLabel: '리딩 + 빈칸 채우기',
          titleEn: 'My Healthy Morning Routine',
          fullText: 'To stay strong and happy, I keep three healthy habits every day. First, I wake up early and stretch my body for five minutes. Second, I eat fresh vegetables and fruit with my breakfast. Finally, I exercise outside and get enough sleep at night. These simple habits give me lots of energy!',
          translation: '튼튼하고 행복하게 지내기 위해 나는 매일 세 가지 건강한 습관을 지켜요. 첫째, 일찍 일어나 5분 동안 몸을 스트레칭해요. 둘째, 아침 식사와 함께 신선한 채소와 과일을 먹어요. 마지막으로 밖에서 운동하고 밤에는 충분한 잠을 자요. 이 간단한 습관들이 나에게 많은 에너지를 준답니다!',
          questions: [
            {
              id: 'g5_r9', sentenceBefore: 'I wake up early and', sentenceAfter: 'my body for five minutes.',
              prompt: '아침에 일어나 몸을 쭉 펴는 동작은?',
              choices: ['stretch', 'forget', 'borrow'], answerIndex: 0,
              translation: '나는 일찍 일어나 5분 동안 몸을 스트레칭해요.',
              explanation: 'stretch는 근육을 쭉 늘리는 "스트레칭하다"예요.',
              tip: 'for five minutes = 5분 동안!'
            },
            {
              id: 'g5_r10', sentenceBefore: 'I eat fresh', sentenceAfter: 'and fruit with my breakfast.',
              prompt: '"채소"를 뜻하는 단어는?',
              choices: ['cameras', 'vegetables', 'islands'], answerIndex: 1,
              translation: '나는 아침 식사와 함께 신선한 채소와 과일을 먹어요.',
              explanation: 'vegetable은 건강에 좋은 "채소"를 뜻해요.',
              tip: 'fresh vegetables = 신선한 채소!'
            },
            {
              id: 'g5_r11', sentenceBefore: 'I get', sentenceAfter: 'sleep at night.',
              prompt: '"충분한"을 뜻하는 단어는?',
              choices: ['enough', 'heavy', 'noisy'], answerIndex: 0,
              translation: '나는 밤에 충분한 잠을 자요.',
              explanation: 'enough sleep = 충분한 수면!',
              tip: 'enough는 명사 앞에서 "충분한 ~"으로 쓰여요.'
            }
          ]
        },
        {
          id: 'g5_s10', unitId: 'u4', stepNum: 10, type: 'flashcards', icon: '🌌',
          title: '교과 필수 영단어 4 (자연·우주)', typeLabel: '영단어 플래시카드',
          cards: [
            { word: 'telescope', pos: '명사', meaning: '망원경', example: 'I saw the moon through a telescope.', exampleKo: '망원경으로 달을 보았어.' },
            { word: 'bright', pos: '형용사', meaning: '밝은, 빛나는', example: 'The stars are very bright tonight.', exampleKo: '오늘 밤 별들이 정말 밝아.' },
            { word: 'forest', pos: '명사', meaning: '숲', example: 'Many wild animals live in the forest.', exampleKo: '많은 야생 동물이 숲에 살아.' },
            { word: 'explore', pos: '동사', meaning: '탐험하다', example: 'I want to explore space someday.', exampleKo: '언젠가 우주를 탐험하고 싶어.' },
            { word: 'curious', pos: '형용사', meaning: '호기심이 많은', example: 'She is always curious about nature.', exampleKo: '그녀는 언제나 자연에 호기심이 많아.' },
            { word: 'discover', pos: '동사', meaning: '발견하다', example: 'Scientists discover new stars every year.', exampleKo: '과학자들은 매년 새로운 별을 발견해.' }
          ]
        },
        {
          id: 'g5_s11', unitId: 'u4', stepNum: 11, type: 'sentence', icon: '🔭',
          title: '우주·자연 탐험 문장 배열', typeLabel: '단어 카드 눌러 문장 만들기',
          items: [
            {
              id: 'g5_sen15', korean: '오늘 밤 하늘의 별들이 정말 밝아요.',
              answer: ['The', 'stars', 'are', 'very', 'bright', 'tonight.'],
              hint: 'The stars(복수) 뒤에는 are가 와요.',
              explanation: '별들이 여러 개(stars)이므로 be동사 are를 쓰고 형용사 bright를 연결해요.',
              tip: 'tonight = 오늘 밤!'
            },
            {
              id: 'g5_sen16', korean: '나는 언젠가 우주를 탐험하고 싶어요.',
              answer: ['I', 'want', 'to', 'explore', 'space', 'someday.'],
              hint: 'want to + 동사원형(~하고 싶다) 순서를 기억해요.',
              explanation: 'want to explore = 탐험하고 싶다!',
              tip: 'someday = 언젠가!'
            },
            {
              id: 'g5_sen17', korean: '우리는 숲속에서 작은 사슴을 발견했어요.',
              answer: ['We', 'saw', 'a', 'small', 'deer', 'in', 'the', 'forest.'],
              hint: 'see의 과거형 saw를 사용해 보세요.',
              explanation: '과거에 본 일이라 saw를 쓰고, 장소(in the forest)를 뒤에 놓아요.',
              tip: 'in the forest = 숲속에서!'
            },
            {
              id: 'g5_sen18', korean: '그녀는 별과 행성에 호기심이 많아요.',
              answer: ['She', 'is', 'curious', 'about', 'the', 'stars.'],
              hint: 'be curious about ~ (~에 대해 호기심이 많다)',
              explanation: 'curious와 about은 자주 함께 쓰이는 짝꿍 표현이에요.',
              tip: 'be curious about = ~을 궁금해하다!'
            }
          ]
        },
        {
          id: 'g5_s12', unitId: 'u4', stepNum: 12, type: 'reading', icon: '🌠',
          title: '짧은 리딩 · 밤하늘 캠핑', typeLabel: '리딩 + 빈칸 채우기',
          titleEn: 'Camping Under the Bright Stars',
          fullText: 'Last weekend, my family went camping near a quiet forest. At night, the sky was clear and full of bright stars. My dad set up a small telescope so we could look at the moon closely. I felt very curious about space and dreamed of becoming an astronaut who can explore new planets!',
          translation: '지난 주말에 우리 가족은 조용한 숲 근처로 캠핑을 갔어요. 밤이 되자 하늘이 맑고 밝은 별들로 가득 찼어요. 아빠가 작은 망원경을 설치해 주셔서 달을 가까이 볼 수 있었어요. 나는 우주에 큰 호기심이 생겼고 새로운 행성을 탐험하는 우주비행사가 되는 꿈을 꾸었답니다!',
          questions: [
            {
              id: 'g5_r12', sentenceBefore: 'My family went camping near a quiet', sentenceAfter: '.',
              prompt: '나무가 우거진 "숲"을 뜻하는 단어는?',
              choices: ['forest', 'kitchen', 'subway'], answerIndex: 0,
              translation: '우리 가족은 조용한 숲 근처로 캠핑을 갔어요.',
              explanation: 'forest는 나무가 많은 "숲"이에요.',
              tip: 'go camping = 캠핑 가다!'
            },
            {
              id: 'g5_r13', sentenceBefore: 'My dad set up a small', sentenceAfter: 'to look at the moon.',
              prompt: '멀리 있는 달과 별을 보는 "망원경"은?',
              choices: ['eraser', 'telescope', 'sandwich'], answerIndex: 1,
              translation: '아빠는 달을 보기 위해 작은 망원경을 설치하셨어요.',
              explanation: 'tele(멀리) + scope(보다) = telescope(망원경)예요!',
              tip: 'telescope = 망원경!'
            },
            {
              id: 'g5_r14', sentenceBefore: 'I want to', sentenceAfter: 'new planets someday!',
              prompt: '"탐험하다"라는 뜻의 동사는?',
              choices: ['explore', 'sleep', 'drop'], answerIndex: 0,
              translation: '나는 언젠가 새로운 행성들을 탐험하고 싶어요!',
              explanation: 'explore는 미지의 세계를 "탐험하다"예요.',
              tip: 'explorer = 탐험가!'
            }
          ]
        }
      ]
    },

    g6: {
      units: [
        { id: 'u3', kicker: 'UNIT 3 · 초6 세계 문화와 여행', title: '세계 문화 어휘·과거 경험 문장과 리딩', icon: '🗺️' },
        { id: 'u4', kicker: 'UNIT 4 · 초6 미래 기술과 협력', title: '로봇·AI·팀워크 문장 배열과 리딩', icon: '🤖' }
      ],
      stages: [
        {
          id: 'g6_s7', unitId: 'u3', stepNum: 7, type: 'flashcards', icon: '🗺️',
          title: '초6 필수 영단어 3 (세계 문화)', typeLabel: '교과 필수 플래시카드',
          cards: [
            { word: 'culture', pos: '명사', meaning: '문화', example: 'We learned about Korean culture.', exampleKo: '우리는 한국 문화에 대해 배웠어.' },
            { word: 'traditional', pos: '형용사', meaning: '전통적인', example: 'Hanbok is a traditional Korean outfit.', exampleKo: '한복은 한국의 전통 의상이야.' },
            { word: 'foreign', pos: '형용사', meaning: '외국의', example: 'Learning a foreign language is fun.', exampleKo: '외국어를 배우는 것은 재미있어.' },
            { word: 'souvenir', pos: '명사', meaning: '기념품', example: 'I bought a magnet as a souvenir.', exampleKo: '기념품으로 자석을 샀어.' },
            { word: 'famous', pos: '형용사', meaning: '유명한', example: 'Gyeongju is famous for its history.', exampleKo: '경주는 역사로 유명해.' },
            { word: 'greeting', pos: '명사', meaning: '인사, 인사말', example: 'Each country has a unique greeting.', exampleKo: '나라마다 독특한 인사법이 있어.' }
          ]
        },
        {
          id: 'g6_s8', unitId: 'u3', stepNum: 8, type: 'sentence', icon: '✈️',
          title: '세계 문화·추천 문장 배열', typeLabel: '단어 카드 문장 만들기',
          items: [
            {
              id: 'g6_sen9', korean: '경주는 아름다운 역사로 유명해요.',
              answer: ['Gyeongju', 'is', 'famous', 'for', 'its', 'history.'],
              hint: 'be famous for ~ (~로 유명하다) 표현을 떠올려 보세요.',
              explanation: 'be famous for는 어떤 지역이나 사람이 "~로 유명하다"고 소개할 때 써요.',
              tip: 'be famous for + 이유/특산물!'
            },
            {
              id: 'g6_sen10', korean: '우리는 박물관에서 전통 음악을 들었어요.',
              answer: ['We', 'listened', 'to', 'traditional', 'music', 'there.'],
              hint: 'listen to의 과거형 listened to를 써 보세요.',
              explanation: 'listen은 항상 to와 짝을 이루고, 과거형은 -ed를 붙여 listened가 돼요.',
              tip: 'listen to = ~을 듣다!'
            },
            {
              id: 'g6_sen11', korean: '다른 나라 문화를 배우는 것은 신나요.',
              answer: ['Learning', 'about', 'new', 'cultures', 'is', 'exciting.'],
              hint: 'Learning about new cultures가 주어 덩어리예요.',
              explanation: '동사에 -ing를 붙여 "배우는 것(Learning)"처럼 주어로 쓸 수 있어요.',
              tip: '동명사 주어(Learning ~) 뒤에는 단수 동사 is!'
            },
            {
              id: 'g6_sen12', korean: '나는 친구를 위해 작은 기념품을 샀어요.',
              answer: ['I', 'bought', 'a', 'small', 'souvenir', 'for', 'him.'],
              hint: 'buy(사다)의 과거형은 bought예요.',
              explanation: 'buy - bought(사다 - 샀다)는 꼭 외워야 할 불규칙 과거형이에요.',
              tip: 'for + 사람 = ~를 위해서!'
            }
          ]
        },
        {
          id: 'g6_s9', unitId: 'u3', stepNum: 9, type: 'reading', icon: '🏮',
          title: '짧은 리딩 · 세계의 인사법', typeLabel: '리딩 + 빈칸 채우기',
          titleEn: 'Greetings Around the World',
          fullText: 'Every country has its own special greeting and culture. In Korea and Japan, people often bow politely when they meet someone new. In Thailand, people press their hands together and say "Sawasdee." In France, close friends greet each other with a warm smile and "Bonjour." Understanding traditional greetings helps us respect foreign friends!',
          translation: '모든 나라에는 각자 특별한 인사법과 문화가 있어요. 한국과 일본에서는 새 사람을 만날 때 정중하게 고개를 숙여 인사해요. 태국에서는 두 손을 모아 "사와디"라고 말해요. 프랑스에서는 가까운 친구끼리 따뜻한 미소와 함께 "봉주르"라고 인사해요. 전통 인사법을 이해하면 외국 친구들을 존중하는 데 도움이 돼요!',
          questions: [
            {
              id: 'g6_r7', sentenceBefore: 'Every country has its own special', sentenceAfter: 'and culture.',
              prompt: '"인사, 인사법"을 뜻하는 단어는?',
              choices: ['greeting', 'weather', 'medicine'], answerIndex: 0,
              translation: '모든 나라에는 각자 특별한 인사법과 문화가 있어요.',
              explanation: 'greet(인사하다)에서 나온 greeting은 "인사말, 인사법"이에요.',
              tip: 'greeting = 인사!'
            },
            {
              id: 'g6_r8', sentenceBefore: 'Understanding', sentenceAfter: 'greetings helps us respect friends.',
              prompt: '"전통적인"을 뜻하는 형용사는?',
              choices: ['heavy', 'traditional', 'sleepy'], answerIndex: 1,
              translation: '전통 인사법을 이해하면 친구들을 존중하는 데 도움이 돼요.',
              explanation: 'tradition(전통) + -al = traditional(전통적인)이에요.',
              tip: 'traditional food = 전통 음식!'
            },
            {
              id: 'g6_r9', sentenceBefore: 'It helps us respect', sentenceAfter: 'friends!',
              prompt: '"외국의"를 뜻하는 단어는?',
              choices: ['foreign', 'hungry', 'shortest'], answerIndex: 0,
              translation: '외국 친구들을 존중하는 데 도움이 돼요!',
              explanation: 'foreign은 "외국의, 다른 나라의"라는 뜻이에요.',
              tip: 'foreign language = 외국어!'
            }
          ]
        },
        {
          id: 'g6_s10', unitId: 'u4', stepNum: 10, type: 'flashcards', icon: '🤖',
          title: '초6 필수 영단어 4 (미래·기술)', typeLabel: '교과 필수 플래시카드',
          cards: [
            { word: 'invent', pos: '동사', meaning: '발명하다', example: 'I want to invent a helpful robot.', exampleKo: '도움이 되는 로봇을 발명하고 싶어.' },
            { word: 'future', pos: '명사', meaning: '미래', example: 'What will our future look like?', exampleKo: '우리의 미래는 어떤 모습일까?' },
            { word: 'creative', pos: '형용사', meaning: '창의적인', example: 'That is a very creative idea!', exampleKo: '정말 창의적인 아이디어야!' },
            { word: 'convenient', pos: '형용사', meaning: '편리한', example: 'Smart maps make travel convenient.', exampleKo: '스마트 지도는 여행을 편리하게 해 줘.' },
            { word: 'solve', pos: '동사', meaning: '해결하다, 풀다', example: 'We worked together to solve the puzzle.', exampleKo: '우리는 퍼즐을 풀기 위해 함께 협력했어.' },
            { word: 'share', pos: '동사', meaning: '나누다, 공유하다', example: 'Let us share our ideas with the class.', exampleKo: '반 친구들과 우리 아이디어를 나누자.' }
          ]
        },
        {
          id: 'g6_s11', unitId: 'u4', stepNum: 11, type: 'sentence', icon: '💡',
          title: '미래·발명 문장 배열', typeLabel: '단어 카드 문장 만들기',
          items: [
            {
              id: 'g6_sen13', korean: '나는 사람들을 돕는 로봇을 발명할 거예요.',
              answer: ['I', 'will', 'invent', 'a', 'helpful', 'robot.'],
              hint: 'I will + 동사원형(invent) 순서로 배열해 보세요.',
              explanation: 'will은 미래 계획("~할 것이다")을 말할 때 동사원형 앞에 써요.',
              tip: 'helpful = 도움이 되는!'
            },
            {
              id: 'g6_sen14', korean: '그것은 정말 창의적인 아이디어예요!',
              answer: ['That', 'is', 'a', 'very', 'creative', 'idea!'],
              hint: 'a + very + 형용사(creative) + 명사(idea)!',
              explanation: '형용사 creative는 명사 idea 바로 앞에서 꾸며 줘요.',
              tip: 'creative idea = 창의적인 아이디어!'
            },
            {
              id: 'g6_sen15', korean: '우리는 함께 그 어려운 문제를 해결했어요.',
              answer: ['We', 'solved', 'the', 'hard', 'problem', 'together.'],
              hint: 'solve의 과거형 solved를 주어 뒤에 놓아요.',
              explanation: 'solve(해결하다)의 과거형은 solved예요.',
              tip: 'solve a problem = 문제를 해결하다!'
            },
            {
              id: 'g6_sen16', korean: '우리의 미래는 훨씬 더 편리해질 거예요.',
              answer: ['Our', 'future', 'will', 'be', 'more', 'convenient.'],
              hint: 'will be + 비교급(more convenient) 순서예요.',
              explanation: 'convenient처럼 긴 형용사의 비교급은 -er 대신 앞에 more를 붙여요!',
              tip: '긴 형용사 비교급 = more + 형용사!'
            }
          ]
        },
        {
          id: 'g6_s12', unitId: 'u4', stepNum: 12, type: 'reading', icon: '🚀',
          title: '짧은 리딩 · 우리 반 발명 대회', typeLabel: '리딩 + 빈칸 채우기',
          titleEn: 'Our Class Invention Day',
          fullText: 'Last Friday, our school held a fun invention day for sixth graders. My team wanted to solve a real problem in our classroom. We decided to invent a smart umbrella stand that dries wet umbrellas quickly. It was a creative and convenient design. When we shared our project on stage, everyone cheered loudly!',
          translation: '지난 금요일, 우리 학교에서 6학년을 위한 재미있는 발명 대회가 열렸어요. 우리 팀은 교실의 실제 문제를 해결하고 싶었어요. 젖은 우산을 빨리 말려 주는 스마트 우산꽂이를 발명하기로 했죠. 창의적이고 편리한 디자인이었어요. 무대에서 프로젝트를 발표했을 때 모두가 크게 응원해 주었답니다!',
          questions: [
            {
              id: 'g6_r10', sentenceBefore: 'My team wanted to', sentenceAfter: 'a real problem in our classroom.',
              prompt: '문제를 "해결하다"라는 뜻의 동사는?',
              choices: ['solve', 'forget', 'catch'], answerIndex: 0,
              translation: '우리 팀은 교실의 실제 문제를 해결하고 싶었어요.',
              explanation: 'solve a problem = 문제를 해결하다!',
              tip: 'want to + 동사원형!'
            },
            {
              id: 'g6_r11', sentenceBefore: 'We decided to', sentenceAfter: 'a smart umbrella stand.',
              prompt: '새로운 물건을 "발명하다"라는 동사는?',
              choices: ['invent', 'eat', 'borrow'], answerIndex: 0,
              translation: '우리는 스마트 우산꽂이를 발명하기로 결정했어요.',
              explanation: 'invent는 세상에 없던 물건을 새로 "발명하다"예요.',
              tip: 'invention = 발명품, inventor = 발명가!'
            },
            {
              id: 'g6_r12', sentenceBefore: 'It was a', sentenceAfter: 'and convenient design.',
              prompt: '"창의적인"이라는 뜻의 형용사는?',
              choices: ['creative', 'angry', 'sleepy'], answerIndex: 0,
              translation: '그것은 창의적이고 편리한 디자인이었어요.',
              explanation: 'create(만들다)에서 나온 creative는 "창의적인"이라는 뜻이에요.',
              tip: 'creative & convenient = 창의적이고 편리한!'
            }
          ]
        }
      ]
    },

    m1: {
      units: [
        { id: 'u3', kicker: 'UNIT 3 · 중1 필수 문법 확장', title: '비교급·최상급·접속사 퀴즈 & 독해', icon: '⚡' },
        { id: 'u4', kicker: 'UNIT 4 · 중1 실전 내신 마무리', title: 'to부정사·동명사 기초 & 실전 독해', icon: '🏆' }
      ],
      stages: [
        {
          id: 'm1_s7', unitId: 'u3', stepNum: 7, type: 'timed_quiz', icon: '⏱️',
          title: '중1 핵심 문법 1분 퀴즈 4', typeLabel: '비교급 · 최상급 · 접속사', timeLimitSec: 60,
          questions: [
            {
              id: 'm1_q15', category: '비교급',
              question: 'My dog is ( _____ ) than my cat.',
              choices: ['big', 'bigger', 'biggest', 'more big'], answerIndex: 1,
              translation: '내 강아지는 내 고양이보다 더 크다.',
              explanation: '뒤에 than(~보다)이 있으므로 비교급을 써야 해요. big은 단모음+단자음이라 g를 하나 더 써서 bigger가 돼요!',
              tip: 'than이 보이면 비교급! big → bigger → biggest!'
            },
            {
              id: 'm1_q16', category: '최상급',
              question: 'Mount Hallasan is the ( _____ ) mountain in South Korea.',
              choices: ['high', 'higher', 'highest', 'most high'], answerIndex: 2,
              translation: '한라산은 대한민국에서 가장 높은 산이다.',
              explanation: '앞에 the가 있고 in South Korea(한국에서)라는 범위가 있으므로 "가장 ~한" 최상급 highest를 써요.',
              tip: '최상급 공식: the + 형용사-est + in/of ~!'
            },
            {
              id: 'm1_q17', category: '접속사 because vs so',
              question: 'I stayed at home ( _____ ) it was raining heavily.',
              choices: ['so', 'but', 'because', 'or'], answerIndex: 2,
              translation: '비가 많이 오고 있었기 때문에 나는 집에 머물렀다.',
              explanation: '뒤 문장(비가 많이 왔다)이 앞 문장(집에 머물렀다)의 "이유"이므로 "왜냐하면 ~때문에" 뜻의 because가 정답이에요.',
              tip: '[결과] because [원인] vs [원인] so [결과]!'
            },
            {
              id: 'm1_q18', category: '빈도부사 위치',
              question: 'Sujin ( _____ ) late for school.',
              choices: ['never is', 'is never', 'does never', 'never does'], answerIndex: 1,
              translation: '수진이는 결코 학교에 지각하지 않는다.',
              explanation: 'always, usually, often, never 같은 빈도부사는 "be동사·조동사 뒤, 일반동사 앞"에 위치해요!',
              tip: '빈도부사 위치 암기송: "조·비 뒤, 일 앞!" (is never / never goes)'
            },
            {
              id: 'm1_q19', category: '조동사 must',
              question: 'You ( _____ ) wear a helmet when riding a bike.',
              choices: ['must', 'musts', 'must to', 'musting'], answerIndex: 0,
              translation: '자전거를 탈 때는 헬멧을 꼭 써야 한다.',
              explanation: 'must는 "~해야 한다"는 강한 의무를 나타내는 조동사로, 뒤에 to 없이 동사원형(wear)이 바로 와요.',
              tip: '조동사(must/should/can/will) + 동사원형! (-s나 to 금지!)'
            }
          ]
        },
        {
          id: 'm1_s8', unitId: 'u3', stepNum: 8, type: 'reading', icon: '🚲',
          title: '중1 실전 독해 4 · 자전거 천국 네덜란드', typeLabel: '짧은 실전 독해 (3문제)',
          titleEn: 'Why Do Dutch People Love Bicycles?',
          passage: 'In the Netherlands, there are actually more bicycles than people! Almost everyone rides a bike to school, work, or the supermarket. Why are bicycles so popular there? First, the country is very flat, so cycling is easy and relaxing. Second, cities have wide, safe bike lanes everywhere. Riding a bike every day keeps people healthy and makes the air much cleaner.',
          translation: '네덜란드에는 사실 사람보다 자전거가 더 많습니다! 거의 모든 사람이 학교, 직장, 마트에 갈 때 자전거를 탑니다. 왜 그곳에서는 자전거가 그렇게 인기가 많을까요? 첫째, 나라가 매우 평탄해서 자전거 타기가 쉽고 편안합니다. 둘째, 도시 곳곳에 넓고 안전한 자전거 도로가 있습니다. 매일 자전거를 타면 건강도 지키고 공기도 훨씬 깨끗해집니다.',
          vocab: 'flat: 평탄한 · relaxing: 편안한 · bike lane: 자전거 도로 · cleaner: 더 깨끗한',
          questions: [
            {
              id: 'm1_r4_1', category: '독해·사실확인',
              question: '글의 내용에 따르면 네덜란드에서 사람 수보다 더 많은 것은?',
              choices: ['자동차', '자전거', '기차', '비행기'], answerIndex: 1,
              translation: 'there are actually more bicycles than people',
              explanation: '첫 문장에서 사람보다 자전거가 실제로 더 많다(more bicycles than people)고 말해요.',
              tip: 'more A than B = B보다 더 많은 A!'
            },
            {
              id: 'm1_r4_2', category: '독해·이유',
              question: '네덜란드에서 자전거 타기가 쉽고 편안한 지리적 이유는?',
              choices: ['높은 산이 많아서', '땅이 매우 평탄해서(flat)', '비가 절대 안 와서', '거리가 아주 좁아서'], answerIndex: 1,
              translation: 'the country is very flat, so cycling is easy and relaxing.',
              explanation: 'flat은 언덕 없이 "평평한, 평탄한"이라는 뜻이에요.',
              tip: 'First ~, Second ~ 는 이유나 방법을 차례대로 정리할 때 써요.'
            },
            {
              id: 'm1_r4_3', category: '독해·효과',
              question: '매일 자전거를 타면 얻는 두 가지 좋은 점은?',
              choices: ['건강 유지와 더 깨끗한 공기', '빠른 시험 합격과 용돈 증가', '더 많은 주차장과 건물', '더 긴 방학과 여행'], answerIndex: 0,
              translation: 'keeps people healthy and makes the air much cleaner.',
              explanation: '마지막 문장에서 사람들을 건강하게 하고 공기를 훨씬 더 깨끗하게 만든다고 했어요.',
              tip: 'keep + 사람 + 형용사 = ~를 …한 상태로 유지하다!'
            }
          ]
        },
        {
          id: 'm1_s9', unitId: 'u3', stepNum: 9, type: 'timed_quiz', icon: '🔥',
          title: '중1 핵심 문법 1분 퀴즈 5', typeLabel: 'to부정사 기초 · 동명사 · 수여동사', timeLimitSec: 60,
          questions: [
            {
              id: 'm1_q20', category: 'to부정사 목적어',
              question: 'Mina wants ( _____ ) a famous webtoon artist.',
              choices: ['become', 'to become', 'becoming', 'became'], answerIndex: 1,
              translation: '미나는 유명한 웹툰 작가가 되고 싶어 한다.',
              explanation: 'want(원하다), hope(희망하다), plan(계획하다) 뒤에는 "to + 동사원형"이 와야 해요.',
              tip: 'want to + 동사원형 = ~하고 싶다!'
            },
            {
              id: 'm1_q21', category: '동명사 목적어',
              question: 'My brother enjoys ( _____ ) comic books on weekends.',
              choices: ['read', 'to read', 'reading', 'reads'], answerIndex: 2,
              translation: '내 남동생은 주말에 만화책 읽는 것을 즐긴다.',
              explanation: 'enjoy(즐기다)와 finish(끝내다) 뒤에는 동명사(-ing)만 목적어로 와요!',
              tip: 'enjoy + -ing = ~하는 것을 즐기다!'
            },
            {
              id: 'm1_q22', category: '4형식 → 3형식 전치사',
              question: 'He bought a birthday cake ( _____ ) his mom.',
              choices: ['to', 'for', 'of', 'at'], answerIndex: 1,
              translation: '그는 엄마를 위해 생일 케이크를 사 드렸다.',
              explanation: 'buy(사 주다), make(만들어 주다), cook(요리해 주다)처럼 정성이 들어가는 동사는 사람 앞에 전치사 for를 써요!',
              tip: 'MBC(Make, Buy, Cook) 동사는 전치사 for!'
            },
            {
              id: 'm1_q23', category: '과거진행형',
              question: 'At 8 p.m. yesterday, I ( _____ ) my favorite song.',
              choices: ['listen to', 'was listening to', 'am listening to', 'listens to'], answerIndex: 1,
              translation: '어제 저녁 8시에 나는 내가 가장 좋아하는 노래를 듣고 있었다.',
              explanation: '"어제 저녁 8시에(특정 과거 시점) ~하고 있었다"는 과거진행형 [was/were + 동사-ing]을 써요.',
              tip: '과거의 특정 시각 + 하고 있던 중 = was/were + -ing!'
            }
          ]
        },
        {
          id: 'm1_s10', unitId: 'u4', stepNum: 10, type: 'reading', icon: '🐝',
          title: '중1 실전 독해 5 · 꿀벌이 사라지면?', typeLabel: '짧은 실전 독해 (3문제)',
          titleEn: 'Why Are Honeybees So Important?',
          passage: 'Honeybees are tiny insects, but they do a huge job for our planet. When bees fly from flower to flower to collect nectar, they carry pollen on their legs. This helps plants grow fruits and vegetables like apples, strawberries, and pumpkins. Without bees, supermarkets would have much less fresh food. Planting colorful flowers on a balcony is one simple way we can help bees!',
          translation: '꿀벌은 아주 작은 곤충이지만 지구를 위해 엄청난 일을 합니다. 벌들이 꿀을 모으려 이 꽃 저 꽃 날아다닐 때 다리에 꽃가루를 묻혀 옮겨 줍니다. 이 과정이 사과, 딸기, 호박 같은 과일과 채소가 자라도록 돕습니다. 벌이 없다면 마트에는 신선한 음식이 훨씬 줄어들 것입니다. 베란다에 알록달록한 꽃을 심는 것은 우리가 벌을 도울 수 있는 간단한 방법입니다!',
          vocab: 'nectar: 꽃꿀 · pollen: 꽃가루 · without: ~없이 · insect: 곤충',
          questions: [
            {
              id: 'm1_r5_1', category: '독해·역할',
              question: '꿀벌이 꽃 사이를 날아다니며 식물에게 해 주는 중요한 일은?',
              choices: ['나뭇잎을 모두 먹어 치운다.', '다리에 꽃가루를 묻혀 옮겨 주어 열매가 자라게 돕는다.', '땅속에 물을 채워 준다.', '추운 바람을 막아 준다.'], answerIndex: 1,
              translation: 'they carry pollen on their legs. This helps plants grow fruits and vegetables',
              explanation: '꿀벌이 꽃가루(pollen)를 옮겨 주면서 식물이 과일과 채소를 맺도록 도와요.',
              tip: 'carry = 나르다, 옮기다!'
            },
            {
              id: 'm1_r5_2', category: '독해·결과',
              question: '꿀벌이 사라진다면(Without bees) 생길 일로 알맞은 것은?',
              choices: ['마트에 신선한 음식(과일·채소)이 훨씬 줄어든다.', '꿀 가격이 무료가 된다.', '겨울이 더 짧아진다.', '꽃이 더 빨리 자란다.'], answerIndex: 0,
              translation: 'supermarkets would have much less fresh food.',
              explanation: 'much less는 "훨씬 더 적은"이라는 뜻이에요.',
              tip: 'less는 little(적은)의 비교급!'
            },
            {
              id: 'm1_r5_3', category: '독해·실천방법',
              question: '글에서 제안하는 우리가 꿀벌을 돕는 간단한 방법은?',
              choices: ['베란다에 꽃을 심기', '불을 켜 놓고 자기', '종이비행기 접기', '과일 주스만 마시기'], answerIndex: 0,
              translation: 'Planting colorful flowers on a balcony is one simple way',
              explanation: '마지막 문장에 베란다에 알록달록한 꽃을 심는 것이 꿀벌을 돕는 방법이라고 나와 있어요.',
              tip: 'one simple way = 한 가지 간단한 방법!'
            }
          ]
        },
        {
          id: 'm1_s11', unitId: 'u4', stepNum: 11, type: 'timed_quiz', icon: '🎯',
          title: '중1 핵심 문법 1분 퀴즈 6', typeLabel: '의문사 · 부가의문문 · 필수 숙어', timeLimitSec: 60,
          questions: [
            {
              id: 'm1_q24', category: '의문사 How often',
              question: '( _____ ) do you visit your grandparents? — Twice a month.',
              choices: ['How long', 'How often', 'How many', 'How old'], answerIndex: 1,
              translation: '조부모님 댁에 얼마나 자주 가니? — 한 달에 두 번 가요.',
              explanation: '대답이 "Twice a month(한 달에 두 번)"라는 횟수/빈도이므로 "얼마나 자주"를 묻는 How often이 정답이에요!',
              tip: 'How often = 얼마나 자주! (대답: once/twice a week, every day)'
            },
            {
              id: 'm1_q25', category: '재귀대명사',
              question: 'I made this chocolate cake by ( _____ ).',
              choices: ['me', 'my', 'myself', 'mine'], answerIndex: 2,
              translation: '나는 혼자 힘으로 이 초콜릿 케이크를 만들었다.',
              explanation: 'by oneself는 "혼자서, 스스로"라는 뜻이에요. 주어가 I이므로 by myself가 맞아요.',
              tip: 'by myself = 나 혼자서! enjoy oneself = 즐거운 시간을 보내다!'
            },
            {
              id: 'm1_q26', category: '필수 숙어',
              question: 'My sister is very good ( _____ ) drawing animals.',
              choices: ['in', 'at', 'on', 'to'], answerIndex: 1,
              translation: '내 여동생은 동물 그리기를 매우 잘한다.',
              explanation: 'be good at ~ 은 "~을 잘하다"라는 중1 단골 시험 숙어예요! (at 뒤에는 명사 또는 -ing!)',
              tip: 'be good at = ~을 잘하다 (반대말: be poor at)!'
            },
            {
              id: 'm1_q27', category: '감탄문',
              question: '( _____ ) a wonderful view this is!',
              choices: ['How', 'What', 'Which', 'Who'], answerIndex: 1,
              translation: '정말 멋진 풍경이구나!',
              explanation: '감탄문에서 뒤에 [a + 형용사 + 명사]가 올 때는 What으로 시작해요! (형용사만 오면 How!)',
              tip: 'What + a + 형용사 + 명사! vs How + 형용사!'
            }
          ]
        },
        {
          id: 'm1_s12', unitId: 'u4', stepNum: 12, type: 'reading', icon: '🎵',
          title: '중1 실전 독해 6 · 음악과 집중력', typeLabel: '짧은 실전 독해 (3문제)',
          titleEn: 'Does Music Help You Study?',
          passage: 'Many students listen to music while doing homework. Does music really help us focus? Scientists say it depends on the type of music. Songs with loud lyrics often distract our brain because we try to read and listen to words at the same time. On the other hand, soft instrumental music or gentle rain sounds can help some students stay calm and finish their tasks smoothly.',
          translation: '많은 학생이 숙제하면서 음악을 듣습니다. 음악이 정말 집중에 도움이 될까요? 과학자들은 음악의 종류에 따라 다르다고 말합니다. 큰 가사가 있는 노래는 우리가 글을 읽으면서 동시에 가사를 들으려 하기 때문에 뇌를 방해하는 경우가 많습니다. 반면 부드러운 연주곡이나 잔잔한 빗소리는 일부 학생들이 차분함을 유지하고 과제를 매끄럽게 끝내는 데 도움이 됩니다.',
          vocab: 'depend on: ~에 달려 있다 · lyrics: 가사 · distract: 주의를 산만하게 하다 · instrumental: 기악의, 가사 없는 연주곡',
          questions: [
            {
              id: 'm1_r6_1', category: '독해·원인',
              question: '가사가 크게 들리는 노래가 공부할 때 방해가 되는 이유는?',
              choices: ['소리가 너무 작아서', '글을 읽으면서 동시에 가사를 들으려 해 뇌가 산만해져서', '배터리가 빨리 닳아서', '노래 길이가 너무 짧아서'], answerIndex: 1,
              translation: 'because we try to read and listen to words at the same time.',
              explanation: 'at the same time은 "동시에"라는 뜻으로, 읽기와 가사 듣기가 겹쳐 집중을 방해해요.',
              tip: 'at the same time = 동시에!'
            },
            {
              id: 'm1_r6_2', category: '독해·대조',
              question: '공부할 때 차분함을 유지하는 데 도움이 될 수 있는 소리는?',
              choices: ['부드러운 연주곡이나 잔잔한 빗소리', '시끄러운 공사장 소리', '빠른 랩 가사가 있는 노래', 'TV 뉴스 소리'], answerIndex: 0,
              translation: 'soft instrumental music or gentle rain sounds can help some students stay calm',
              explanation: 'On the other hand(반면에) 뒤에 부드러운 연주곡과 잔잔한 빗소리가 추천되고 있어요.',
              tip: 'On the other hand = 반면에 (앞 내용과 반대 이야기 시작!)'
            },
            {
              id: 'm1_r6_3', category: '독해·표현',
              question: '글의 "depend on"의 뜻으로 알맞은 것은?',
              choices: ['~을 포기하다', '~에 따라 다르다 / ~에 달려 있다', '~을 잊어버리다', '~을 기다리다'], answerIndex: 1,
              translation: 'it depends on the type of music = 음악의 종류에 따라 다르다',
              explanation: 'depend on은 "~에 달려 있다, ~에 따라 다르다"라는 필수 숙어예요.',
              tip: 'It depends on you! = 그건 너에게 달렸어!'
            }
          ]
        }
      ]
    },

    m2: {
      units: [
        { id: 'u3', kicker: 'UNIT 3 · 중2 내신 심화 문법', title: '5형식·사역·지각·분사 퀴즈 & 독해', icon: '⚡' },
        { id: 'u4', kicker: 'UNIT 4 · 중2 고득점 완성', title: '간접의문문·관계사·논리 독해 실전', icon: '🏆' }
      ],
      stages: [
        {
          id: 'g8_s7', unitId: 'u3', stepNum: 7, type: 'timed_quiz', icon: '⏱️',
          title: '문법·숙어 1분 퀴즈 4', typeLabel: '5형식 · 사역동사 · 지각동사', timeLimitSec: 60,
          questions: [
            {
              id: 'g8_q19', category: '5형식 want/ask/tell',
              question: 'The coach advised us ( _____ ) enough water before the match.',
              choices: ['drink', 'to drink', 'drinking', 'drank'], answerIndex: 1,
              translation: '코치님은 경기 전에 우리가 충분한 물을 마시라고 조언하셨다.',
              explanation: 'want, ask, tell, advise, allow 같은 5형식 동사는 목적어 뒤에 목적격보어로 "to부정사(to drink)"를 취해요!',
              tip: 'ask/tell/want/advise + 사람 + to 동사원형!'
            },
            {
              id: 'g8_q20', category: '사역동사 let/make/have',
              question: 'My parents let me ( _____ ) a movie on Friday nights.',
              choices: ['watch', 'to watch', 'watched', 'watching'], answerIndex: 0,
              translation: '부모님은 금요일 밤에 내가 영화를 보도록 허락해 주신다.',
              explanation: 'let, make, have(사역동사) 뒤에는 목적어와 능동 관계일 때 to 없이 동사원형(watch)을 써요!',
              tip: '사역동사(make/have/let) + 사람 + 동사원형! (to 넣으면 함정!)'
            },
            {
              id: 'g8_q21', category: '지각동사 see/hear/watch',
              question: 'I heard someone ( _____ ) the piano in the music room.',
              choices: ['played', 'to play', 'playing', 'plays'], answerIndex: 2,
              translation: '나는 음악실에서 누군가가 피아노를 치고 있는 소리를 들었다.',
              explanation: 'see, watch, hear, feel 같은 지각동사는 목적어가 동작을 하는 중일 때 동사원형(play)이나 현재분사(playing)를 써요.',
              tip: '지각동사(보고·듣고·느끼고) + 목적어 + 동사원형 / -ing!'
            },
            {
              id: 'g8_q22', category: '현재분사 vs 과거분사',
              question: 'The students were really ( _____ ) by the magic show.',
              choices: ['amaze', 'amazing', 'amazed', 'amazes'], answerIndex: 2,
              translation: '학생들은 그 마술 쇼에 정말 깜짝 놀랐다.',
              explanation: '주어(The students)가 놀람이라는 감정을 "느낀" 입장이므로 과거분사 amazed를 써요!',
              tip: '사람이 감정을 느끼면 -ed (amazed, bored, surprised)!'
            },
            {
              id: 'g8_q23', category: '필수 숙어',
              question: 'Please turn ( _____ ) the volume; I cannot hear the news.',
              choices: ['up', 'off', 'down', 'out'], answerIndex: 0,
              translation: '뉴스가 안 들리니 볼륨을 좀 높여 주세요.',
              explanation: '소리가 안 들리니 볼륨을 높여야 해요! turn up은 "소리를 높이다", turn down은 "줄이다"예요.',
              tip: 'turn up(올리다) ↔ turn down(줄이다)!'
            }
          ]
        },
        {
          id: 'g8_s8', unitId: 'u3', stepNum: 8, type: 'reading', icon: '🍫',
          title: '실전 독해 4 · 우연이 만든 발명품', typeLabel: '짧은 실전 독해 (3문제)',
          titleEn: 'Famous Inventions Made by Accident',
          passage: 'Not every great invention starts with a careful plan. Sometimes, a lucky mistake changes everyday life. In 1945, an engineer named Percy Spencer was testing radar equipment when he noticed that a chocolate bar in his pocket had melted. Curious about why this happened, he tried placing popcorn kernels near the machine—and they popped right away! That surprising moment led to the invention of the microwave oven, which millions of families use today.',
          translation: '모든 위대한 발명이 치밀한 계획에서 시작되는 것은 아닙니다. 때로는 행운의 실수가 일상을 바꿉니다. 1945년, 퍼시 스펜서라는 엔지니어가 레이더 장비를 시험하던 중 주머니 속 초콜릿 바가 녹은 것을 알아차렸습니다. 왜 그런 일이 일어났는지 궁금해진 그는 기계 근처에 팝콘 알갱이를 놓아 보았고, 팝콘이 바로 터졌습니다! 그 놀라운 순간이 오늘날 수백만 가정이 사용하는 전자레인지의 발명으로 이어졌습니다.',
          vocab: 'by accident: 우연히 · equipment: 장비 · melt: 녹다 · kernel: (곡물) 알갱이 · lead to: ~로 이어지다',
          questions: [
            {
              id: 'g8_r4_1', category: '독해·주제',
              question: '위 글의 중심 내용으로 가장 알맞은 것은?',
              choices: ['초콜릿을 시원하게 보관하는 방법', '우연한 발견과 호기심이 전자레인지 발명으로 이어진 이야기', '레이더 장비가 위험한 이유', '팝콘을 맛있게 만드는 비법'], answerIndex: 1,
              translation: 'a lucky mistake changes everyday life ... led to the invention of the microwave oven',
              explanation: '주머니 속 초콜릿이 녹은 우연한 사건에 호기심을 가져 전자레인지를 발명하게 된 일화예요.',
              tip: 'by accident = 우연히 (= by chance)!'
            },
            {
              id: 'g8_r4_2', category: '독해·세부내용',
              question: '퍼시 스펜서가 초콜릿이 녹은 이유를 확인하기 위해 기계 근처에 놓아 본 것은?',
              choices: ['얼음 조각', '팝콘 알갱이', '종이컵', '뜨거운 물'], answerIndex: 1,
              translation: 'he tried placing popcorn kernels near the machine',
              explanation: 'popcorn kernels(팝콘 알갱이)를 기계 근처에 놓아 보고 바로 터지는 것을 확인했어요.',
              tip: 'try -ing = 시험 삼아 한 번 ~해 보다!'
            },
            {
              id: 'g8_r4_3', category: '독해·표현',
              question: '글의 "led to"의 의미로 가장 알맞은 것은?',
              choices: ['~을 막았다', '~로 이어졌다 / 결과를 낳았다', '~을 숨겼다', '~을 취소했다'], answerIndex: 1,
              translation: 'That surprising moment led to the invention of the microwave oven',
              explanation: 'lead to(과거형 led to)는 어떤 원인이나 사건이 "~라는 결과로 이어지다"라는 핵심 숙어예요.',
              tip: 'lead - led - led! lead to + 결과!'
            }
          ]
        },
        {
          id: 'g8_s9', unitId: 'u3', stepNum: 9, type: 'timed_quiz', icon: '⚡',
          title: '문법·숙어 1분 퀴즈 5', typeLabel: 'so~that · too~to · enough to', timeLimitSec: 60,
          questions: [
            {
              id: 'g8_q24', category: 'too ~ to 구문',
              question: 'The box was ( _____ ) heavy for me to lift alone.',
              choices: ['so', 'very', 'too', 'enough'], answerIndex: 2,
              translation: '그 상자는 내가 혼자 들기에 너무 무거웠다.',
              explanation: '[too + 형용사 + (for 사람) + to부정사]는 "너무 ~해서 …할 수 없다"는 부정의 뜻을 가져요!',
              tip: 'too ~ to … = 너무 ~해서 …할 수 없다 (= so ~ that … cannot)!'
            },
            {
              id: 'g8_q25', category: '형용사 + enough to',
              question: 'Yuna is ( _____ ) to join the school orchestra.',
              choices: ['enough talented', 'talented enough', 'too talented', 'so talented'], answerIndex: 1,
              translation: '유나는 학교 오케스트라에 들어갈 만큼 충분히 재능이 있다.',
              explanation: 'enough가 형용사나 부사를 꾸밀 때는 반드시 "형용사/부사 + enough + to부정사" 순서로 뒤에 와요!',
              tip: '어순 주의! [형용사 + enough to] (명사일 때만 enough money!)'
            },
            {
              id: 'g8_q26', category: '간접의문문',
              question: 'Do you know ( _____ )?',
              choices: ['what time does the bus arrive', 'what time the bus arrives', 'what time arrives the bus', 'does what time the bus arrive'], answerIndex: 1,
              translation: '버스가 몇 시에 도착하는지 알고 있니?',
              explanation: 'Do you know 뒤에 의문문이 들어갈 때는 [의문사(what time) + 주어(the bus) + 동사(arrives)] 어순으로 써요!',
              tip: '간접의문문 = 의문사 + 주어 + 동사! (do/does는 사라지고 동사에 -s!)'
            },
            {
              id: 'g8_q27', category: '접속사 that 생략/구별',
              question: 'I believe ( _____ ) honest effort never betrays you.',
              choices: ['what', 'that', 'which', 'who'], answerIndex: 1,
              translation: '나는 정직한 노력이 결코 너를 배신하지 않는다고 믿는다.',
              explanation: '동사 believe 뒤에 주어·동사·목적어가 모두 갖춘 완전한 문장이 왔으므로 명사절 접속사 that이 정답이에요.',
              tip: '뒤가 완전한 문장 = 접속사 that! 뒤가 불완전하면 what!'
            },
            {
              id: 'g8_q28', category: '필수 숙어',
              question: 'Even though we disagree, we should respect each ( _____ ).',
              choices: ['another', 'other', 'others', 'one'], answerIndex: 1,
              translation: '비록 의견이 다르더라도, 우리는 서로를 존중해야 한다.',
              explanation: 'each other는 "서로"라는 뜻의 필수 대명사 숙어예요.',
              tip: 'each other = 서로!'
            }
          ]
        },
        {
          id: 'g8_s10', unitId: 'u4', stepNum: 10, type: 'reading', icon: '🌿',
          title: '실전 독해 5 · 도시 속 작은 숲', typeLabel: '짧은 실전 독해 (3문제)',
          titleEn: 'Pocket Forests in Big Cities',
          passage: 'Big cities often feel much hotter than the countryside in summer because concrete roads and buildings trap heat. To solve this problem, some cities are planting "pocket forests"—tiny dense forests the size of a tennis court. Even though they are small, pocket forests grow up to ten times faster than ordinary forests. They cool down nearby streets, absorb rainwater during heavy storms, and give birds and butterflies a safe home right inside the city.',
          translation: '대도시는 콘크리트 도로와 건물이 열을 가두기 때문에 여름에 시골보다 훨씬 더 덥게 느껴집니다. 이 문제를 해결하기 위해 일부 도시는 테니스장 크기만 한 빽빽한 작은 숲인 "포켓 숲"을 심고 있습니다. 크기는 작지만 포켓 숲은 일반 숲보다 최대 10배 빠르게 자랍니다. 주변 거리를 식혀 주고 폭우 때 빗물을 흡수하며, 도시 한가운데서 새와 나비에게 안전한 보금자리를 제공합니다.',
          vocab: 'trap heat: 열을 가두다 · dense: 빽빽한 · ordinary: 보통의 · absorb: 흡수하다',
          questions: [
            {
              id: 'g8_r5_1', category: '독해·원인',
              question: '여름에 대도시가 시골보다 훨씬 더 덥게 느껴지는 이유는?',
              choices: ['바다가 너무 가까워서', '콘크리트 도로와 건물이 열을 가두기 때문에', '테니스장이 너무 많아서', '바람이 너무 세게 불어서'], answerIndex: 1,
              translation: 'because concrete roads and buildings trap heat.',
              explanation: '첫 문장의 because 뒤에 콘크리트 도로와 건물이 열을 가둔다(trap heat)고 원인이 나와 있어요.',
              tip: 'much hotter = 훨씬 더 더운 (비교급 강조 much)!'
            },
            {
              id: 'g8_r5_2', category: '독해·세부내용',
              question: '포켓 숲(pocket forests)에 대한 설명으로 일치하지 않는 것은?',
              choices: ['테니스장 크기 정도의 작은 숲이다.', '일반 숲보다 최대 10배 빠르게 자란다.', '주변 거리를 식히고 빗물을 흡수한다.', '새와 나비가 살 수 없도록 막아 준다.'], answerIndex: 3,
              translation: 'give birds and butterflies a safe home right inside the city.',
              explanation: '마지막 문장에서 새와 나비에게 안전한 집을 제공한다고 했으므로 4번이 틀린 설명이에요.',
              tip: 'Even though = 비록 ~이지만!'
            },
            {
              id: 'g8_r5_3', category: '독해·어휘',
              question: '글의 "absorb"의 뜻으로 가장 가까운 것은?',
              choices: ['흡수하다', '버리다', '얼리다', '반사하다'], answerIndex: 0,
              translation: 'absorb rainwater during heavy storms = 폭우 때 빗물을 흡수하다',
              explanation: '스펀지나 숲의 흙이 빗물을 빨아들이는 것이 absorb(흡수하다)예요.',
              tip: 'during + 특정 기간/사건 (during heavy storms)!'
            }
          ]
        },
        {
          id: 'g8_s11', unitId: 'u4', stepNum: 11, type: 'timed_quiz', icon: '🏆',
          title: '문법·숙어 1분 퀴즈 6', typeLabel: '현재완료 · 수동태 · 관계대명사 종합', timeLimitSec: 60,
          questions: [
            {
              id: 'g8_q29', category: '현재완료 vs 과거시제',
              question: 'I ( _____ ) my umbrella on the subway last Tuesday.',
              choices: ['have left', 'left', 'has left', 'leaving'], answerIndex: 1,
              translation: '나는 지난 화요일에 지하철에 우산을 두고 내렸다.',
              explanation: 'last Tuesday(지난 화요일), yesterday, ago 같은 명백한 과거 시점 표현은 현재완료(have p.p.)와 함께 쓸 수 없고 단순 과거(left)를 써요!',
              tip: 'yesterday / last ~ / ~ ago가 보이면 현재완료 금지! 무조건 단순 과거!'
            },
            {
              id: 'g8_q30', category: '조동사 수동태',
              question: 'This glass bottle can ( _____ ) into a new vase.',
              choices: ['recycle', 'recycled', 'be recycled', 'recycling'], answerIndex: 2,
              translation: '이 유리병은 새 꽃병으로 재활용될 수 있다.',
              explanation: '조동사(can, will, must)가 들어간 수동태는 [조동사 + be + 과거분사(p.p.)] 형태예요.',
              tip: '조동사 수동태 공식: can / will / should + be + p.p.!'
            },
            {
              id: 'g8_q31', category: '관계대명사 that 선호',
              question: 'This is the best documentary ( _____ ) I have ever watched.',
              choices: ['who', 'what', 'that', 'where'], answerIndex: 2,
              translation: '이것은 내가 여태껏 본 것 중 최고의 다큐멘터리다.',
              explanation: '앞의 명사(선행사)에 the best 같은 최상급이나 the only, all이 붙으면 관계대명사 that을 가장 자연스럽게 써요.',
              tip: '선행사에 최상급(the best) / the only / all → 관계대명사 that!'
            },
            {
              id: 'g8_q32', category: 'neither A nor B / both A and B',
              question: 'Both Minjun and Seoyeon ( _____ ) excited about the school trip.',
              choices: ['is', 'are', 'was', 'be'], answerIndex: 1,
              translation: '민준이와 서연이 둘 다 수학여행에 신이 나 있다.',
              explanation: '[Both A and B]는 "A와 B 둘 다"라는 뜻으로 항상 복수 취급하므로 동사 are가 와요!',
              tip: 'Both A and B = 무조건 복수 동사(are / were / have)!'
            },
            {
              id: 'g8_q33', category: '필수 숙어',
              question: 'The outdoor concert was called ( _____ ) because of the typhoon.',
              choices: ['in', 'off', 'up', 'for'], answerIndex: 1,
              translation: '야외 콘서트는 태풍 때문에 취소되었다.',
              explanation: 'call off는 예정된 행사나 계획을 "취소하다(= cancel)"라는 중2·중3 단골 숙어예요.',
              tip: 'call off = cancel(취소하다) · put off = delay(미루다)!'
            }
          ]
        },
        {
          id: 'g8_s12', unitId: 'u4', stepNum: 12, type: 'reading', icon: '🧭',
          title: '실전 독해 6 · 2분 법칙의 마법', typeLabel: '짧은 실전 독해 (3문제)',
          titleEn: 'Start Small with the Two-Minute Rule',
          passage: 'Have you ever put off studying because a task felt too big? Habit expert James Clear suggests a clever strategy called the "Two-Minute Rule." When you start a new habit, make it take less than two minutes to begin. Instead of saying "I will read a whole English book," tell yourself, "I will read just one page." Once you start, the hardest part is already over, and it becomes much easier to keep going!',
          translation: '과제가 너무 커 보여서 공부를 미룬 적이 있나요? 습관 전문가 제임스 클리어는 "2분 법칙"이라는 영리한 전략을 제안합니다. 새 습관을 시작할 때 시작하는 데 2분도 걸리지 않게 만드는 것입니다. "영어 책 한 권을 다 읽겠어"라고 말하는 대신 "딱 한 페이지만 읽자"라고 자신에게 말해 보세요. 일단 시작하면 가장 어려운 부분은 이미 끝난 것이고, 계속 이어 가기가 훨씬 쉬워집니다!',
          vocab: 'put off: 미루다 · strategy: 전략 · instead of: ~대신에 · keep going: 계속 나아가다',
          questions: [
            {
              id: 'g8_r6_1', category: '독해·핵심전략',
              question: '글에서 소개하는 "2분 법칙(Two-Minute Rule)"의 핵심 내용은?',
              choices: ['하루에 딱 2분만 공부하고 바로 그만두는 것', '새 습관을 2분 안에 시작할 수 있을 만큼 아주 작게 줄여 시작하는 것', '시험 문제를 2분 안에 모두 푸는 것', '2분마다 알람을 맞추고 쉬는 것'], answerIndex: 1,
              translation: 'make it take less than two minutes to begin.',
              explanation: '시작의 벽을 낮춰 2분 안에 가볍게 시작하면, 그다음부터는 계속 이어 가기 쉬워진다는 전략이에요.',
              tip: 'less than = ~미만, ~보다 적은!'
            },
            {
              id: 'g8_r6_2', category: '독해·예시',
              question: '글에서 "영어 책 한 권 다 읽기" 대신 추천하는 작은 시작은?',
              choices: ['딱 한 페이지만 읽기', '책 표지만 사기', '단어 100개 외우기', '도서관에 안 가기'], answerIndex: 0,
              translation: 'Instead of saying "I will read a whole English book," tell yourself, "I will read just one page."',
              explanation: 'Instead of(~대신에) 뒤에 "딱 한 페이지만 읽자(read just one page)"가 예시로 제시되어 있어요.',
              tip: 'Instead of + -ing = ~하는 대신에!'
            },
            {
              id: 'g8_r6_3', category: '독해·이유',
              question: '일단 작게라도 시작하면 계속하기 쉬워지는 이유는?',
              choices: ['가장 어려운 부분(시작)이 이미 끝났기 때문에', '시간이 천천히 흐르기 때문에', '친구가 대신 해 주기 때문에', '문제가 자동으로 쉬워지기 때문에'], answerIndex: 0,
              translation: 'Once you start, the hardest part is already over',
              explanation: 'Once(일단 ~하면) 시작하면 가장 힘든 첫발을 이미 넘겼으므로 계속하기가 쉬워져요.',
              tip: 'Once + 주어 + 동사 = 일단 ~하고 나면!'
            }
          ]
        }
      ]
    },

    m3: {
      units: [
        { id: 'u3', kicker: 'UNIT 3 · 중3 핵심 구문 심화', title: '과거완료·관계부사·도치 퀴즈 & 독해', icon: '🔭' },
        { id: 'u4', kicker: 'UNIT 4 · 예비 고등 실전 완성', title: '가정법·복합관계사·비판적 독해', icon: '🎓' }
      ],
      stages: [
        {
          id: 'm3_s7', unitId: 'u3', stepNum: 7, type: 'timed_quiz', icon: '⏱️',
          title: '중3 핵심 문법 1분 퀴즈 4', typeLabel: '과거완료 · 관계부사 · 분사구문', timeLimitSec: 60,
          questions: [
            {
              id: 'm3_q14', category: '과거완료(대과거)',
              question: 'When I arrived at the station, the train ( _____ ) already left.',
              choices: ['has', 'had', 'was', 'did'], answerIndex: 1,
              translation: '내가 역에 도착했을 때, 기차는 이미 떠나고 없었다.',
              explanation: '역에 도착한 시점(arrived, 과거)보다 기차가 떠난 일이 "더 먼저 일어난 과거(대과거)"이므로 과거완료 [had + p.p.]를 써요!',
              tip: '과거보다 한 시제 더 앞선 일 = had + p.p.!'
            },
            {
              id: 'm3_q15', category: '관계부사 where',
              question: 'This is the cozy cafe ( _____ ) we first met last winter.',
              choices: ['which', 'where', 'what', 'who'], answerIndex: 1,
              translation: '이곳이 지난겨울 우리가 처음 만났던 아늑한 카페다.',
              explanation: '앞이 장소(cafe)이고 뒷문장(we first met)이 빠진 성분 없이 완전하므로 관계부사 where(= in which)를 써요!',
              tip: '장소 + 완전한 문장 = where! (뒷문장에 목적어가 비어 있으면 which!)'
            },
            {
              id: 'm3_q16', category: '수동 분사구문',
              question: '( _____ ) in easy Korean, the guidebook was helpful to everyone.',
              choices: ['Writing', 'Written', 'Write', 'To writing'], answerIndex: 1,
              translation: '쉬운 한국어로 쓰여 있어서, 그 안내서는 모두에게 도움이 되었다.',
              explanation: '주절의 주어(the guidebook)는 스스로 쓰는 게 아니라 "쓰여진" 수동 관계이므로 과거분사 Written으로 시작해요!',
              tip: '주어가 당하는 입장(책이 쓰여짐) = 과거분사(p.p.) 분사구문!'
            },
            {
              id: 'm3_q17', category: '관계대명사 계속적 용법',
              question: 'He lent me his umbrella, ( _____ ) was very kind of him.',
              choices: ['that', 'what', 'which', 'who'], answerIndex: 2,
              translation: '그는 나에게 우산을 빌려주었는데, 그것은 정말 친절한 행동이었다.',
              explanation: '콤마(,) 뒤에 이어져 앞 문장 전체를 받는 계속적 용법에는 that이나 what을 쓸 수 없고 which만 가능해요!',
              tip: '콤마(,) 뒤 관계대명사: that 절대 금지! 앞 내용 전체는 which!'
            }
          ]
        },
        {
          id: 'm3_s8', unitId: 'u3', stepNum: 8, type: 'reading', icon: '📚',
          title: '중3 실전 독해 4 · 아날로그 메모의 힘', typeLabel: '심화 실전 독해 (3문제)',
          titleEn: 'Why Writing by Hand Boosts Memory',
          passage: 'Typing notes on a laptop is fast and neat, yet researchers have discovered a surprising advantage of writing by hand. Because handwriting is slower than typing, students cannot copy every single word a teacher says. Instead, their brain must listen actively, select key ideas, and summarize them in their own words. This deeper processing builds stronger memory pathways, helping learners recall concepts much better during exams.',
          translation: '노트북으로 필기하는 것은 빠르고 깔끔하지만, 연구자들은 손글씨 필기의 놀라운 장점을 발견했습니다. 손으로 쓰는 것은 타이핑보다 느리기 때문에 학생들은 선생님의 말을 한 단어씩 그대로 베껴 쓸 수 없습니다. 대신 뇌가 능동적으로 듣고 핵심 아이디어를 골라 자신의 말로 요약해야 합니다. 이러한 더 깊은 정보 처리가 더 탄탄한 기억 회로를 만들어 시험 때 개념을 훨씬 더 잘 떠올리게 돕습니다.',
          vocab: 'boost: 높이다 · actively: 능동적으로 · summarize: 요약하다 · recall: 떠올리다',
          questions: [
            {
              id: 'm3_r4_1', category: '독해·인과관계',
              question: '글에 따르면 손글씨 필기가 오히려 기억력에 유리한 핵심 이유는?',
              choices: ['속도가 느려서 뇌가 핵심을 골라 자기 말로 요약하게 되기 때문에', '노트북 배터리를 아낄 수 있어서', '글씨를 무조건 예쁘게 쓸 수 있어서', '선생님의 모든 말을 빠짐없이 그대로 적기 때문에'], answerIndex: 0,
              translation: 'their brain must listen actively, select key ideas, and summarize them in their own words.',
              explanation: '느린 속도 덕분에 그대로 받아 적는 대신 핵심을 요약하며 뇌가 더 깊게 처리하기 때문이에요.',
              tip: 'Instead(대신에) 뒤의 문장이 글쓴이의 핵심 주장인 경우가 많아요!'
            },
            {
              id: 'm3_r4_2', category: '독해·어휘',
              question: '글의 "recall"과 뜻이 가장 가까운 우리말은?',
              choices: ['지우다', '떠올리다 / 기억해 내다', '미루다', '숨기다'], answerIndex: 1,
              translation: 'helping learners recall concepts much better during exams',
              explanation: 're-(다시) + call(부르다) = 기억을 다시 불러내다, 즉 "떠올리다"예요.',
              tip: 'recall = remember(기억해 내다)!'
            },
            {
              id: 'm3_r4_3', category: '독해·내용일치',
              question: '글의 내용과 일치하는 것은?',
              choices: ['타이핑은 손글씨보다 속도가 느리다.', '손글씨 필기는 더 깊은 정보 처리를 통해 강한 기억 회로를 만든다.', '연구자들은 노트북 사용을 전면 금지해야 한다고 주장한다.', '핵심을 요약하면 시험 점수가 낮아진다.'], answerIndex: 1,
              translation: 'This deeper processing builds stronger memory pathways',
              explanation: '마지막 문장에서 더 깊은 정보 처리가 더 탄탄한 기억 회로를 만든다고 설명하고 있어요.',
              tip: 'in one\'s own words = 자신의 말로 (바꾸어)!'
            }
          ]
        },
        {
          id: 'm3_s9', unitId: 'u3', stepNum: 9, type: 'timed_quiz', icon: '⚡',
          title: '중3 핵심 문법 1분 퀴즈 5', typeLabel: 'I wish 가정법 · 조동사 have p.p. · 숙어', timeLimitSec: 60,
          questions: [
            {
              id: 'm3_q18', category: 'I wish 가정법 과거',
              question: 'I wish I ( _____ ) speak Spanish fluently right now.',
              choices: ['can', 'could', 'will', 'may'], answerIndex: 1,
              translation: '지금 스페인어를 유창하게 말할 수 있다면 좋을 텐데.',
              explanation: '현재 사실과 반대되는 소망을 말할 때 [I wish + 주어 + 과거동사(could/were)]를 써요!',
              tip: 'I wish + 과거형 = 지금 ~라면 좋을 텐데!'
            },
            {
              id: 'm3_q19', category: '조동사 + have p.p.',
              question: 'The ground is completely wet. It must ( _____ ) rained last night.',
              choices: ['be', 'have', 'had', 'has'], answerIndex: 1,
              translation: '땅이 완전히 젖어 있다. 어젯밤에 비가 왔음에 틀림없다.',
              explanation: '과거 일에 대한 강한 추측("~했음에 틀림없다")은 [must have + p.p.]로 표현해요!',
              tip: 'must have p.p. = ~했음에 틀림없다 · should have p.p. = ~했어야 했는데!'
            },
            {
              id: 'm3_q20', category: '접속사 unless',
              question: 'You will miss the first train ( _____ ) you hurry up now.',
              choices: ['if', 'unless', 'because', 'so'], answerIndex: 1,
              translation: '지금 서두르지 않으면 첫차를 놓칠 것이다.',
              explanation: 'unless는 "만약 ~하지 않으면(= if ... not)"이라는 부정의 조건 접속사예요.',
              tip: 'unless = if ~ not! (unless 절 안에 not을 또 쓰지 않아요!)'
            },
            {
              id: 'm3_q21', category: '필수 숙어',
              question: 'Good friends always stand ( _____ ) each other in tough times.',
              choices: ['by', 'off', 'out', 'down'], answerIndex: 0,
              translation: '좋은 친구는 힘든 시기에 언제나 서로의 곁을 지켜 준다.',
              explanation: 'stand by ~ 는 어려운 상황에서도 "~의 편이 되어 주다, 곁을 지키다"라는 멋진 숙어예요.',
              tip: 'stand by = 곁을 지키다, 지지하다!'
            }
          ]
        },
        {
          id: 'm3_s10', unitId: 'u4', stepNum: 10, type: 'reading', icon: '🌊',
          title: '중3 실전 독해 5 · 바다 청소 프로젝트', typeLabel: '심화 실전 독해 (3문제)',
          titleEn: 'A Teenager\'s Idea to Clean the Ocean',
          passage: 'At age 16, Boyan Slat went scuba diving in Greece and was shocked to see more plastic bags than fish. Instead of simply feeling sad, he asked a bold question: "Why move through the ocean to chase plastic when the ocean currents can bring the plastic to us?" He designed a floating barrier that works with natural waves to gather ocean plastic safely for recycling. His story proves that creative questions from young people can inspire global solutions.',
          translation: '16살 때 보얀 슬랫은 그리스에서 스쿠버다이빙을 하다가 물고기보다 비닐봉지가 더 많은 것을 보고 충격을 받았습니다. 그저 슬퍼하는 대신 그는 대담한 질문을 던졌습니다. "해류가 플라스틱을 우리 쪽으로 가져다줄 수 있는데, 왜 우리가 바다를 돌아다니며 플라스틱을 쫓아다녀야 할까?" 그는 자연 파도와 함께 작동해 바다 플라스틱을 안전하게 모아 재활용하는 부유식 장벽을 설계했습니다. 그의 이야기는 젊은이들의 창의적인 질문이 전 세계적 해결책에 영감을 줄 수 있음을 증명합니다.',
          vocab: 'ocean current: 해류 · floating barrier: 부유식 장벽 · gather: 모으다 · inspire: 영감을 주다',
          questions: [
            {
              id: 'm3_r5_1', category: '독해·계기',
              question: '보얀 슬랫이 바다 청소 프로젝트를 시작하게 된 직접적인 계기는?',
              choices: ['스쿠버다이빙 중 물고기보다 비닐봉지가 더 많은 것을 보고 충격을 받아서', '학교에서 벌점을 받아서', '어부가 되고 싶어서', '그리스로 이사를 가서'], answerIndex: 0,
              translation: 'was shocked to see more plastic bags than fish.',
              explanation: '첫 문장에서 다이빙 중 물고기보다 비닐봉지가 많은 충격적 광경을 본 것이 계기였어요.',
              tip: 'be shocked to ~ = ~해서 충격을 받다!'
            },
            {
              id: 'm3_r5_2', category: '독해·핵심아이디어',
              question: '그가 고안한 플라스틱 수거 장치의 독창적인 원리는?',
              choices: ['잠수함이 직접 바닥을 긁어 모은다.', '자연 해류와 파도의 흐름을 이용해 플라스틱이 스스로 모이게 한다.', '바닷물을 모두 끓여 증발시킨다.', '큰 그물로 물고기까지 함께 잡는다.'], answerIndex: 1,
              translation: 'ocean currents can bring the plastic to us ... works with natural waves',
              explanation: '배로 쫓아다니는 대신 자연 해류(ocean currents)와 파도가 플라스틱을 장벽으로 데려오게 했어요.',
              tip: 'work with ~ = ~와 함께 작동하다/협력하다!'
            },
            {
              id: 'm3_r5_3', category: '독해·요지',
              question: '마지막 문장에서 글쓴이가 전하고자 하는 메시지는?',
              choices: ['젊은이들의 창의적인 질문도 전 세계적 해결책에 영감을 줄 수 있다.', '바다 여행은 위험하므로 피해야 한다.', '재활용은 과학자만 할 수 있다.', '16살에는 발명을 하기 너무 이르다.'], answerIndex: 0,
              translation: 'creative questions from young people can inspire global solutions.',
              explanation: '나이보다 중요한 것은 문제를 바라보는 창의적인 질문과 실행력이라는 메시지예요.',
              tip: 'prove that ~ = ~임을 증명하다!'
            }
          ]
        },
        {
          id: 'm3_s11', unitId: 'u4', stepNum: 11, type: 'timed_quiz', icon: '🏆',
          title: '중3 핵심 문법 1분 퀴즈 6', typeLabel: 'the 비교급 · 복합관계사 · 도치 기초', timeLimitSec: 60,
          questions: [
            {
              id: 'm3_q22', category: 'the 비교급, the 비교급',
              question: 'The ( _____ ) you practice speaking, the more confident you will become.',
              choices: ['much', 'more', 'most', 'many'], answerIndex: 1,
              translation: '말하기를 더 많이 연습할수록, 너는 더 자신감을 갖게 될 것이다.',
              explanation: '"~하면 할수록 더 …하다"는 [The + 비교급 ~, the + 비교급 …] 구문을 써요!',
              tip: 'The + 비교급, the + 비교급 = ~할수록 더 …하다!'
            },
            {
              id: 'm3_q23', category: '복합관계대명사 whatever',
              question: '( _____ ) happens tomorrow, we will stay calm and work as a team.',
              choices: ['Whatever', 'Whoever', 'Whenever', 'Wherever'], answerIndex: 0,
              translation: '내일 무슨 일이 일어나더라도, 우리는 침착하게 한 팀으로 일할 것이다.',
              explanation: '"무엇이 ~하더라도(= no matter what)"를 뜻하며 주어(무슨 일이) 역할을 하는 복합관계대명사 Whatever가 정답이에요.',
              tip: 'Whatever = 무엇이 ~하더라도! Whoever = 누가 ~하더라도!'
            },
            {
              id: 'm3_q24', category: '가목적어 it',
              question: 'I found ( _____ ) hard to wake up early in winter.',
              choices: ['that', 'this', 'it', 'them'], answerIndex: 2,
              translation: '나는 겨울에 일찍 일어나는 것이 어렵다는 것을 알았다.',
              explanation: 'make, find, think 뒤에 목적어(to wake up early)가 길 때 그 자리에 가목적어 it을 쓰고 진목적어는 뒤로 보내요!',
              tip: 'find/make/think + it + 형용사 + to부정사! (가목적어 it 필수!)'
            },
            {
              id: 'm3_q25', category: '필수 숙어',
              question: 'Do not take your parents\' love for ( _____ ).',
              choices: ['grant', 'granted', 'granting', 'grants'], answerIndex: 1,
              translation: '부모님의 사랑을 당연하게 여기지 마라.',
              explanation: 'take A for granted는 "A를 당연하게 여기다"라는 예비 고등 필수 관용 표현이에요!',
              tip: 'take ~ for granted = ~을 당연시하다!'
            }
          ]
        },
        {
          id: 'm3_s12', unitId: 'u4', stepNum: 12, type: 'reading', icon: '✨',
          title: '중3 실전 독해 6 · 감사 일기의 과학', typeLabel: '심화 실전 독해 (3문제)',
          titleEn: 'How a Gratitude Journal Changes Your Brain',
          passage: 'Can writing down three good things each night actually make you happier? Neuroscientists say yes. Our brain naturally pays more attention to worries and dangers to keep us safe—a habit known as "negativity bias." However, keeping a daily gratitude journal gently trains the brain to notice positive moments too. After just a few weeks, people who practice gratitude report better sleep, lower stress, and stronger relationships with family and friends.',
          translation: '매일 밤 좋은 일 세 가지를 적는 것만으로 실제로 더 행복해질 수 있을까요? 뇌과학자들은 그렇다고 말합니다. 우리 뇌는 우리를 안전하게 지키기 위해 자연스럽게 걱정과 위험에 더 많은 주의를 기울이는데, 이를 "부정 편향"이라고 부릅니다. 하지만 매일 감사 일기를 쓰면 뇌가 긍정적인 순간도 알아차리도록 부드럽게 훈련됩니다. 단 몇 주 만에 감사를 실천한 사람들은 더 나은 수면, 낮은 스트레스, 그리고 가족·친구와의 더 돈독한 관계를 경험한다고 보고합니다.',
          vocab: 'gratitude: 감사 · neuroscientist: 뇌과학자 · negativity bias: 부정 편향 · notice: 알아차리다',
          questions: [
            {
              id: 'm3_r6_1', category: '독해·개념',
              question: '글에서 설명하는 "negativity bias(부정 편향)"란 무엇인가요?',
              choices: ['우리 뇌가 안전을 위해 걱정과 위험에 더 주의를 기울이는 습관', '매일 밤 일기를 세 줄씩 쓰는 습관', '좋은 기억만 남기고 나쁜 기억을 지우는 능력', '잠을 많이 잘수록 스트레스가 쌓이는 현상'], answerIndex: 0,
              translation: 'pays more attention to worries and dangers to keep us safe',
              explanation: '생존을 위해 위험과 걱정에 먼저 눈이 가는 뇌의 자연스러운 성향을 부정 편향이라고 해요.',
              tip: 'pay attention to = ~에 주의를 기울이다!'
            },
            {
              id: 'm3_r6_2', category: '독해·효과',
              question: '감사 일기를 몇 주간 실천했을 때 나타나는 긍정적 변화가 아닌 것은?',
              choices: ['더 나은 수면', '스트레스 감소', '가족·친구와의 더 돈독한 관계', '위험을 전혀 못 느끼게 됨'], answerIndex: 3,
              translation: 'better sleep, lower stress, and stronger relationships',
              explanation: '마지막 문장에 수면 개선, 스트레스 감소, 인간관계 강화는 나오지만 위험을 못 느끼게 된다는 말은 없어요.',
              tip: 'a few + 복수명사 = 몇몇의, 약간의!'
            },
            {
              id: 'm3_r6_3', category: '독해·요지',
              question: '위 글의 제목으로 가장 알맞은 것은?',
              choices: ['매일 밤 감사 일기가 뇌와 삶에 주는 긍정적 변화', '뇌과학자가 되기 위해 필요한 공부', '스마트폰으로 일기 쓰는 방법', '걱정을 완벽하게 없애는 약'], answerIndex: 0,
              translation: 'How a Gratitude Journal Changes Your Brain',
              explanation: '감사 일기가 뇌의 부정 편향을 균형 있게 훈련시켜 행복과 건강을 높여 준다는 내용이에요.',
              tip: 'keep a journal / diary = 일기를 쓰다!'
            }
          ]
        }
      ]
    }
  };
})(window);
