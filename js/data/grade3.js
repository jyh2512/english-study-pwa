(function (global) {
  global.Grade3Data = {
    units: [
      { id: 'u1', kicker: 'UNIT 1 · 첫 영어 탐험', title: '그림과 소리로 만나는 기초 영어', icon: '🌷' },
      { id: 'u2', kicker: 'UNIT 2 · 반짝 생활 영어', title: '파닉스·생활 표현 한 걸음 더', icon: '🌈' }
    ],
    stages: [
      {
        id: 'g3_s1',
        unitId: 'u1',
        stepNum: 1,
        type: 'cards',
        icon: '🍎',
        title: '과일·동물 그림 카드',
        typeLabel: '그림·이모지 듣기',
        items: [
          { word: 'apple', phonics: 'a · 애플', meaning: '사과', emoji: '🍎', example: 'I like red apples.', exampleKo: '나는 빨간 사과를 좋아해.' },
          { word: 'banana', phonics: 'b · 버내너', meaning: '바나나', emoji: '🍌', example: 'This banana is sweet.', exampleKo: '이 바나나는 달콤해.' },
          { word: 'cat', phonics: 'c · 캣', meaning: '고양이', emoji: '🐱', example: 'The cat is cute.', exampleKo: '그 고양이는 귀여워.' },
          { word: 'dog', phonics: 'd · 도그', meaning: '강아지', emoji: '🐶', example: 'My dog can run fast.', exampleKo: '내 강아지는 빨리 달릴 수 있어.' },
          { word: 'rabbit', phonics: 'r · 래빗', meaning: '토끼', emoji: '🐰', example: 'Look at the white rabbit.', exampleKo: '하얀 토끼를 봐.' },
          { word: 'milk', phonics: 'm · 밀크', meaning: '우유', emoji: '🥛', example: 'I drink milk every day.', exampleKo: '나는 매일 우유를 마셔.' }
        ]
      },
      {
        id: 'g3_s2',
        unitId: 'u1',
        stepNum: 2,
        type: 'match',
        icon: '🧩',
        title: '파닉스·단어 짝 맞추기',
        typeLabel: '그림 ↔ 영단어 매칭',
        rounds: [
          {
            instruction: '그림과 알맞은 영어 단어를 짝지어 보세요!',
            pairs: [
              { id: 'p1', left: '🍎 사과', right: 'apple', speak: 'apple' },
              { id: 'p2', left: '🐶 강아지', right: 'dog', speak: 'dog' },
              { id: 'p3', left: '🐱 고양이', right: 'cat', speak: 'cat' },
              { id: 'p4', left: '🍌 바나나', right: 'banana', speak: 'banana' }
            ]
          },
          {
            instruction: '파닉스 첫소리를 떠올리며 짝을 찾아보세요!',
            pairs: [
              { id: 'p5', left: '🐰 /r/ 토끼', right: 'rabbit', speak: 'rabbit' },
              { id: 'p6', left: '🥛 /m/ 우유', right: 'milk', speak: 'milk' },
              { id: 'p7', left: '☀️ /s/ 해', right: 'sun', speak: 'sun' },
              { id: 'p8', left: '🐟 /f/ 물고기', right: 'fish', speak: 'fish' }
            ]
          }
        ]
      },
      {
        id: 'g3_s3',
        unitId: 'u1',
        stepNum: 3,
        type: 'quiz',
        icon: '💬',
        title: '인사·기분 생활 표현',
        typeLabel: '짧은 생활 표현 퀴즈',
        questions: [
          {
            id: 'g3_q1',
            emoji: '👋',
            situation: '아침에 친구를 만났을 때 하는 인사는?',
            speakText: 'Good morning!',
            choices: ['Good morning!', 'Good night!', 'See you later.'],
            answerIndex: 0,
            explanation: 'Good morning!은 "좋은 아침이야!"라는 아침 인사예요.'
          },
          {
            id: 'g3_q2',
            emoji: '😊',
            situation: '친구가 "How are you?"라고 물었을 때 "기분이 좋아!"라고 답하려면?',
            speakText: 'I am happy.',
            choices: ['I am hungry.', 'I am happy.', 'I am nine.'],
            answerIndex: 1,
            explanation: 'I am happy.는 "나는 행복해 / 기분이 좋아!"라는 표현이에요.'
          },
          {
            id: 'g3_q3',
            emoji: '🎁',
            situation: '친구가 선물을 주었을 때 고맙다고 말하는 표현은?',
            speakText: 'Thank you!',
            choices: ['Sorry!', 'Excuse me.', 'Thank you!'],
            answerIndex: 2,
            explanation: 'Thank you!는 "고마워!"라고 감사할 때 써요.'
          },
          {
            id: 'g3_q4',
            emoji: '🌙',
            situation: '밤에 잠자리에 들기 전에 부모님께 하는 인사는?',
            speakText: 'Good night!',
            choices: ['Good night!', 'Hello!', 'Nice to meet you.'],
            answerIndex: 0,
            explanation: 'Good night!은 "잘 자요!"라는 밤 인사예요.'
          },
          {
            id: 'g3_q5',
            emoji: '🤝',
            situation: '처음 만난 친구에게 "만나서 반가워!"라고 말할 때는?',
            speakText: 'Nice to meet you.',
            choices: ['How old are you?', 'Nice to meet you.', 'What is this?'],
            answerIndex: 1,
            explanation: 'Nice to meet you.는 "만나서 반가워!"라는 뜻이에요.'
          }
        ]
      },
      {
        id: 'g3_s4',
        unitId: 'u2',
        stepNum: 4,
        type: 'cards',
        icon: '🎒',
        title: '학교·색깔 그림 카드',
        typeLabel: '그림·이모지 듣기',
        items: [
          { word: 'book', phonics: 'b · 북', meaning: '책', emoji: '📘', example: 'Open your book.', exampleKo: '책을 펴세요.' },
          { word: 'pencil', phonics: 'p · 펜슬', meaning: '연필', emoji: '✏️', example: 'This is my pencil.', exampleKo: '이것은 내 연필이야.' },
          { word: 'flower', phonics: 'fl · 플라워', meaning: '꽃', emoji: '🌸', example: 'The pink flower is pretty.', exampleKo: '분홍 꽃이 예뻐.' },
          { word: 'star', phonics: 'st · 스타', meaning: '별', emoji: '⭐', example: 'Look at the bright star.', exampleKo: '반짝이는 별을 봐.' },
          { word: 'cake', phonics: 'c · 케이크', meaning: '케이크', emoji: '🎂', example: 'Happy birthday! Have some cake.', exampleKo: '생일 축하해! 케이크 좀 먹어.' },
          { word: 'rain', phonics: 'r · 레인', meaning: '비', emoji: '🌧️', example: 'It is rainy today.', exampleKo: '오늘은 비가 와요.' }
        ]
      },
      {
        id: 'g3_s5',
        unitId: 'u2',
        stepNum: 5,
        type: 'match',
        icon: '🔤',
        title: '파닉스 소리 짝 맞추기',
        typeLabel: '파닉스·어휘 매칭',
        rounds: [
          {
            instruction: '학교 물건과 그림을 영단어와 짝지어 보세요!',
            pairs: [
              { id: 'p9', left: '📘 책', right: 'book', speak: 'book' },
              { id: 'p10', left: '✏️ 연필', right: 'pencil', speak: 'pencil' },
              { id: 'p11', left: '🌸 꽃', right: 'flower', speak: 'flower' },
              { id: 'p12', left: '⭐ 별', right: 'star', speak: 'star' }
            ]
          },
          {
            instruction: '첫소리를 들으며 알맞은 단어를 연결해요!',
            pairs: [
              { id: 'p13', left: '🎂 /c/ 케이크', right: 'cake', speak: 'cake' },
              { id: 'p14', left: '🌧️ /r/ 비', right: 'rain', speak: 'rain' },
              { id: 'p15', left: '🏠 /h/ 집', right: 'house', speak: 'house' },
              { id: 'p16', left: '🎈 /b/ 풍선', right: 'balloon', speak: 'balloon' }
            ]
          }
        ]
      },
      {
        id: 'g3_s6',
        unitId: 'u2',
        stepNum: 6,
        type: 'quiz',
        icon: '☀️',
        title: '날씨·음식 생활 표현',
        typeLabel: '짧은 생활 표현 퀴즈',
        questions: [
          {
            id: 'g3_q6',
            emoji: '☀️',
            situation: '해가 쨍쨍한 맑은 날에 할 수 있는 말은?',
            speakText: 'It is sunny!',
            choices: ['It is snowy!', 'It is sunny!', 'It is cold!'],
            answerIndex: 1,
            explanation: 'It is sunny!는 "날씨가 맑아요!"라는 뜻이에요.'
          },
          {
            id: 'g3_q7',
            emoji: '🍕',
            situation: '"나는 피자를 좋아해."를 영어로 말하면?',
            speakText: 'I like pizza.',
            choices: ['I like pizza.', 'I have a dog.', 'It is a book.'],
            answerIndex: 0,
            explanation: 'I like ~ 는 "나는 ~를 좋아해."라는 아주 자주 쓰는 표현이에요.'
          },
          {
            id: 'g3_q8',
            emoji: '🙏',
            situation: '물 한 잔을 정중하게 부탁할 때 끝에 붙이는 마법의 단어는?',
            speakText: 'Water, please.',
            choices: ['Bye!', 'Please.', 'Look!'],
            answerIndex: 1,
            explanation: 'Please.를 붙이면 "부탁해요 / 주세요"라는 예쁜 표현이 돼요.'
          },
          {
            id: 'g3_q9',
            emoji: '🎂',
            situation: '친구의 생일을 축하할 때 하는 말은?',
            speakText: 'Happy birthday!',
            choices: ['Good job!', 'Happy birthday!', 'Watch out!'],
            answerIndex: 1,
            explanation: 'Happy birthday!는 "생일 축하해!"예요.'
          },
          {
            id: 'g3_q10',
            emoji: '👏',
            situation: '잘한 친구를 칭찬해 주고 싶을 때 쓰는 표현은?',
            speakText: 'Good job!',
            choices: ['Good job!', 'I am sorry.', 'Stand up.'],
            answerIndex: 0,
            explanation: 'Good job!은 "잘했어!"라는 따뜻한 칭찬이에요.'
          }
        ]
      }
    ]
  };
})(window);
