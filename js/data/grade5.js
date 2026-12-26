(function (global) {
  global.Grade5Data = {
    units: [
      { id: 'u1', kicker: 'UNIT 1 · 초5 필수 표현', title: '학교생활과 주말 계획 영어', icon: '🌿' },
      { id: 'u2', kicker: 'UNIT 2 · 초5 문장 확장', title: '여행·취미 이야기 만들기', icon: '✈️' }
    ],
    stages: [
      {
        id: 'g5_s1',
        unitId: 'u1',
        stepNum: 1,
        type: 'flashcards',
        icon: '🃏',
        title: '교과 필수 영단어 1',
        typeLabel: '영단어 플래시카드',
        cards: [
          { word: 'favorite', pos: '형용사', meaning: '가장 좋아하는', example: 'My favorite subject is music.', exampleKo: '내가 가장 좋아하는 과목은 음악이야.' },
          { word: 'weekend', pos: '명사', meaning: '주말', example: 'What do you do on weekends?', exampleKo: '주말에 주로 무엇을 하니?' },
          { word: 'usually', pos: '부사', meaning: '보통, 대개', example: 'I usually get up at seven.', exampleKo: '나는 보통 7시에 일어나.' },
          { word: 'library', pos: '명사', meaning: '도서관', example: 'She reads books at the library.', exampleKo: '그녀는 도서관에서 책을 읽어.' },
          { word: 'practice', pos: '동사', meaning: '연습하다', example: 'I practice the piano after school.', exampleKo: '나는 방과 후에 피아노를 연습해.' },
          { word: 'delicious', pos: '형용사', meaning: '맛있는', example: 'The strawberry cake is delicious.', exampleKo: '그 딸기 케이크는 맛있어.' },
          { word: 'together', pos: '부사', meaning: '함께, 같이', example: 'Let us walk to school together.', exampleKo: '우리 같이 학교에 걸어가자.' }
        ]
      },
      {
        id: 'g5_s2',
        unitId: 'u1',
        stepNum: 2,
        type: 'sentence',
        icon: '🧱',
        title: '하루 일과 문장 배열',
        typeLabel: '단어 카드 눌러 문장 만들기',
        items: [
          {
            id: 'g5_sen1',
            korean: '나는 아침 7시에 일어나요.',
            answer: ['I', 'get', 'up', 'at', 'seven.'],
            hint: '주어(I) + 동사(get up) + 시간 순서로 놓아 보세요.'
          },
          {
            id: 'g5_sen2',
            korean: '내가 가장 좋아하는 과목은 영어예요.',
            answer: ['My', 'favorite', 'subject', 'is', 'English.'],
            hint: 'My favorite subject로 시작해 보세요.'
          },
          {
            id: 'g5_sen3',
            korean: '너는 주말에 무엇을 하니?',
            answer: ['What', 'do', 'you', 'do', 'on', 'weekends?'],
            hint: '질문하는 말 What이 맨 앞에 와요.'
          },
          {
            id: 'g5_sen4',
            korean: '우리는 함께 도서관에 가요.',
            answer: ['We', 'go', 'to', 'the', 'library', 'together.'],
            hint: 'We go to ~ 순서로 이어 보세요.'
          },
          {
            id: 'g5_sen5',
            korean: '나는 방과 후에 피아노를 연습해요.',
            answer: ['I', 'practice', 'the', 'piano', 'after', 'school.'],
            hint: '누가(I) + 무엇을 하다(practice) 순서예요.'
          }
        ]
      },
      {
        id: 'g5_s3',
        unitId: 'u1',
        stepNum: 3,
        type: 'reading',
        icon: '📖',
        title: '짧은 리딩 · 나의 토요일',
        typeLabel: '리딩 + 빈칸 채우기',
        titleEn: 'My Favorite Saturday',
        fullText: 'Saturday is my favorite day of the week. In the morning, I usually eat warm pancakes with my family. They are very delicious! In the afternoon, I go to the library with my best friend Mina. We read comic books together and talk about our dreams.',
        translation: '토요일은 일주일 중 내가 가장 좋아하는 날이에요. 아침에는 보통 가족들과 따뜻한 팬케이크를 먹어요. 정말 맛있어요! 오후에는 가장 친한 친구 미나와 도서관에 가요. 우리는 함께 만화책을 읽고 꿈에 대해 이야기해요.',
        questions: [
          {
            id: 'g5_r1',
            sentenceBefore: 'Saturday is my',
            sentenceAfter: 'day of the week.',
            prompt: '빈칸에 들어갈 "가장 좋아하는" 뜻의 단어는?',
            choices: ['favorite', 'sleepy', 'heavy'],
            answerIndex: 0,
            explanation: 'favorite는 "가장 좋아하는"이라는 뜻이에요.'
          },
          {
            id: 'g5_r2',
            sentenceBefore: 'In the morning, I',
            sentenceAfter: 'eat warm pancakes with my family.',
            prompt: '빈칸에 들어갈 "보통, 대개" 뜻의 단어는?',
            choices: ['never', 'usually', 'slowly'],
            answerIndex: 1,
            explanation: 'usually는 "보통, 대개"라는 빈도를 나타내요.'
          },
          {
            id: 'g5_r3',
            sentenceBefore: 'In the afternoon, I go to the',
            sentenceAfter: 'with my best friend Mina.',
            prompt: '책을 읽으러 가는 장소인 "도서관"은?',
            choices: ['kitchen', 'hospital', 'library'],
            answerIndex: 2,
            explanation: 'library는 책을 읽는 "도서관"이에요.'
          },
          {
            id: 'g5_r4',
            sentenceBefore: 'We read comic books',
            sentenceAfter: 'and talk about our dreams.',
            prompt: '"함께"라는 뜻으로 어울리는 단어는?',
            choices: ['together', 'alone', 'yesterday'],
            answerIndex: 0,
            explanation: 'together는 "함께, 같이"라는 뜻이에요.'
          }
        ]
      },
      {
        id: 'g5_s4',
        unitId: 'u2',
        stepNum: 4,
        type: 'flashcards',
        icon: '🗺️',
        title: '교과 필수 영단어 2',
        typeLabel: '영단어 플래시카드',
        cards: [
          { word: 'vacation', pos: '명사', meaning: '방학, 휴가', example: 'I am excited for summer vacation.', exampleKo: '여름 방학이 정말 기대돼.' },
          { word: 'island', pos: '명사', meaning: '섬', example: 'Jeju is a beautiful island.', exampleKo: '제주는 아름다운 섬이야.' },
          { word: 'weather', pos: '명사', meaning: '날씨', example: 'How is the weather today?', exampleKo: '오늘 날씨가 어때?' },
          { word: 'excited', pos: '형용사', meaning: '신난, 들뜬', example: 'We are excited about the trip.', exampleKo: '우리는 여행 생각에 신이 났어.' },
          { word: 'visit', pos: '동사', meaning: '방문하다', example: 'I will visit my grandma tomorrow.', exampleKo: '내일 할머니 댁에 방문할 거야.' },
          { word: 'camera', pos: '명사', meaning: '카메라', example: 'Take a picture with your camera.', exampleKo: '네 카메라로 사진을 찍어 봐.' },
          { word: 'wonderful', pos: '형용사', meaning: '멋진, 훌륭한', example: 'We had a wonderful time!', exampleKo: '우리는 정말 멋진 시간을 보냈어!' }
        ]
      },
      {
        id: 'g5_s5',
        unitId: 'u2',
        stepNum: 5,
        type: 'sentence',
        icon: '✈️',
        title: '여행·계획 문장 배열',
        typeLabel: '단어 카드 눌러 문장 만들기',
        items: [
          {
            id: 'g5_sen6',
            korean: '나는 이번 여름에 제주도를 방문할 거예요.',
            answer: ['I', 'will', 'visit', 'Jeju', 'this', 'summer.'],
            hint: '미래를 말할 때는 I will + 동사원형을 써요.'
          },
          {
            id: 'g5_sen7',
            korean: '오늘 날씨가 어때요?',
            answer: ['How', 'is', 'the', 'weather', 'today?'],
            hint: 'How is the weather ~ 로 물어봐요.'
          },
          {
            id: 'g5_sen8',
            korean: '우리는 공원에서 많은 사진을 찍었어요.',
            answer: ['We', 'took', 'many', 'pictures', 'at', 'the', 'park.'],
            hint: 'take의 과거형 took을 사용해 보세요.'
          },
          {
            id: 'g5_sen9',
            korean: '그 섬은 정말 아름다워요.',
            answer: ['The', 'island', 'is', 'really', 'beautiful.'],
            hint: 'The island가 주어예요.'
          },
          {
            id: 'g5_sen10',
            korean: '나는 그 여행이 정말 기대돼요.',
            answer: ['I', 'am', 'excited', 'about', 'the', 'trip.'],
            hint: 'be excited about ~ (~에 신나다)'
          }
        ]
      },
      {
        id: 'g5_s6',
        unitId: 'u2',
        stepNum: 6,
        type: 'reading',
        icon: '🏝️',
        title: '짧은 리딩 · 제주 여행',
        typeLabel: '리딩 + 빈칸 채우기',
        titleEn: 'A Fun Trip to Jeju',
        fullText: 'Last summer vacation, my family visited Jeju Island. The weather was sunny and warm. I brought my small camera and took many pictures of the blue sea. We also ate sweet oranges. It was a wonderful trip!',
        translation: '지난 여름방학에 우리 가족은 제주도에 갔어요. 날씨가 맑고 따뜻했어요. 나는 작은 카메라를 챙겨 가서 푸른 바다 사진을 많이 찍었어요. 달콤한 귤도 먹었답니다. 정말 멋진 여행이었어요!',
        questions: [
          {
            id: 'g5_r5',
            sentenceBefore: 'Last summer',
            sentenceAfter: ', my family visited Jeju Island.',
            prompt: '"방학"을 뜻하는 영어 단어는?',
            choices: ['vacation', 'homework', 'breakfast'],
            answerIndex: 0,
            explanation: 'summer vacation은 "여름방학"이에요.'
          },
          {
            id: 'g5_r6',
            sentenceBefore: 'The',
            sentenceAfter: 'was sunny and warm.',
            prompt: '맑고 따뜻했던 것은 무엇일까요? ("날씨")',
            choices: ['season', 'weather', 'color'],
            answerIndex: 1,
            explanation: 'weather는 "날씨"를 뜻해요.'
          },
          {
            id: 'g5_r7',
            sentenceBefore: 'I brought my small',
            sentenceAfter: 'and took many pictures of the blue sea.',
            prompt: '사진을 찍기 위해 가져간 물건은?',
            choices: ['umbrella', 'eraser', 'camera'],
            answerIndex: 2,
            explanation: 'camera는 사진을 찍는 "카메라"예요.'
          },
          {
            id: 'g5_r8',
            sentenceBefore: 'It was a',
            sentenceAfter: 'trip!',
            prompt: '"멋진, 훌륭한"이라는 뜻의 단어는?',
            choices: ['wonderful', 'angry', 'boring'],
            answerIndex: 0,
            explanation: 'wonderful은 "멋진, 훌륭한"이라는 긍정 표현이에요.'
          }
        ]
      }
    ]
  };
})(window);
