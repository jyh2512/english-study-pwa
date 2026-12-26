(function (global) {
  global.Grade8Data = {
    units: [
      { id: 'u1', kicker: 'UNIT 1 · 중2 핵심 내신', title: '준동사·시제 1분 퀴즈 & 실전 독해', icon: '🚀' },
      { id: 'u2', kicker: 'UNIT 2 · 중2 실력 완성', title: '접속사·관계사 퀴즈 & 논리 독해', icon: '📘' }
    ],
    stages: [
      {
        id: 'g8_s1',
        unitId: 'u1',
        stepNum: 1,
        type: 'timed_quiz',
        icon: '⏱️',
        title: '문법·숙어 1분 퀴즈 1',
        typeLabel: 'to부정사 · 동명사 · 숙어',
        timeLimitSec: 60,
        questions: [
          {
            id: 'g8_q1',
            category: 'to부정사',
            question: 'Minho decided ( _____ ) a new coding club this semester.',
            choices: ['join', 'to join', 'joining', 'joined'],
            answerIndex: 1,
            explanation: 'decide는 목적어로 to부정사를 취하는 동사예요. (decide to + 동사원형)'
          },
          {
            id: 'g8_q2',
            category: '동명사',
            question: 'She finished ( _____ ) her science report before dinner.',
            choices: ['write', 'to write', 'writing', 'wrote'],
            answerIndex: 2,
            explanation: 'finish, enjoy, give up, mind 등은 동명사(-ing)를 목적어로 써요.'
          },
          {
            id: 'g8_q3',
            category: '필수 숙어',
            question: 'I am really looking forward to ( _____ ) you next Friday.',
            choices: ['see', 'seeing', 'saw', 'seen'],
            answerIndex: 1,
            explanation: 'look forward to의 to는 전치사이므로 뒤에 동명사(seeing)가 와요!'
          },
          {
            id: 'g8_q4',
            category: 'to부정사(가주어)',
            question: '( _____ ) is important to get enough sleep every night.',
            choices: ['That', 'This', 'It', 'What'],
            answerIndex: 2,
            explanation: 'to get enough sleep이 진주어이므로 문장 앞에는 가주어 It을 써요.'
          },
          {
            id: 'g8_q5',
            category: '필수 숙어',
            question: '"~을 돌보다"의 뜻으로 빈칸에 알맞은 것은? Please take care ( ___ ) my puppy.',
            choices: ['for', 'of', 'at', 'with'],
            answerIndex: 1,
            explanation: 'take care of ~ (= look after ~)는 "~을 돌보다"라는 핵심 숙어예요.'
          },
          {
            id: 'g8_q6',
            category: '동명사 관용',
            question: 'How about ( _____ ) a short break after this quiz?',
            choices: ['take', 'to take', 'taking', 'took'],
            answerIndex: 2,
            explanation: 'How about + -ing?는 "~하는 게 어때?"라는 제안 표현이에요.'
          }
        ]
      },
      {
        id: 'g8_s2',
        unitId: 'u1',
        stepNum: 2,
        type: 'reading',
        icon: '📰',
        title: '실전 독해 1 · 수면의 힘',
        typeLabel: '짧은 실전 독해 (3문제)',
        titleEn: 'The Secret of Good Sleep',
        passage: 'Many middle school students stay up late using their smartphones. However, getting enough sleep is one of the best ways to improve memory. While we sleep, our brain organizes what we learned during the day. Studies show that teens who sleep about eight hours perform better on tests and feel less stressed. Turning off screens 30 minutes before bed can help you fall asleep faster.',
        translation: '많은 중학생들이 스마트폰을 보느라 늦게까지 깨어 있습니다. 하지만 충분한 수면을 취하는 것은 기억력을 높이는 가장 좋은 방법 중 하나입니다. 우리가 자는 동안 뇌는 낮에 배운 내용을 정리합니다. 연구에 따르면 약 8시간 자는 청소년들이 시험에서 더 좋은 성적을 내고 스트레스도 덜 받습니다. 잠들기 30분 전에 화면을 끄는 것이 더 빨리 잠드는 데 도움이 됩니다.',
        vocab: 'stay up late: 늦게까지 깨어 있다 · improve: 향상시키다 · organize: 정리하다 · perform: 수행하다, 성적을 내다',
        questions: [
          {
            id: 'g8_r1_1',
            category: '독해·주제',
            question: '위 글의 주제로 가장 알맞은 것은?',
            choices: [
              '스마트폰의 새로운 기능',
              '충분한 수면이 뇌와 학업에 주는 도움',
              '시험 공부 시간표 짜는 방법',
              '아침 운동의 중요성'
            ],
            answerIndex: 1,
            explanation: '글 전체가 충분한 수면이 기억력 정리, 시험 성적, 스트레스 완화에 도움이 된다고 설명하고 있어요.'
          },
          {
            id: 'g8_r1_2',
            category: '독해·세부내용',
            question: '글의 내용에 따르면 우리가 자는 동안 뇌가 하는 일은?',
            choices: [
              '스마트폰 알림을 확인한다.',
              '낮에 배운 내용을 정리한다.',
              '새로운 운동 기술을 만든다.',
              '아무 활동도 하지 않고 완전히 멈춘다.'
            ],
            answerIndex: 1,
            explanation: '"While we sleep, our brain organizes what we learned during the day."에 답이 나와 있어요.'
          },
          {
            id: 'g8_r1_3',
            category: '독해·실천방법',
            question: '더 빨리 잠들기 위해 글에서 추천하는 습관은?',
            choices: [
              '잠들기 직전에 차가운 물 마시기',
              '잠들기 30분 전에 화면 끄기',
              '하루에 5시간만 자기',
              '밤에 시험 문제 10개 풀기'
            ],
            answerIndex: 1,
            explanation: '마지막 문장에서 잠자기 30분 전 화면 끄기(Turning off screens 30 minutes before bed)를 권장해요.'
          }
        ]
      },
      {
        id: 'g8_s3',
        unitId: 'u1',
        stepNum: 3,
        type: 'timed_quiz',
        icon: '⚡',
        title: '문법·숙어 1분 퀴즈 2',
        typeLabel: '현재완료 · 수동태 · 비교급',
        timeLimitSec: 60,
        questions: [
          {
            id: 'g8_q7',
            category: '현재완료',
            question: 'Jisu has lived in Busan ( _____ ) five years.',
            choices: ['since', 'for', 'during', 'ago'],
            answerIndex: 1,
            explanation: 'five years처럼 "기간의 길이" 앞에는 for, 시작 시점 앞에는 since를 써요.'
          },
          {
            id: 'g8_q8',
            category: '수동태',
            question: 'This old bridge ( _____ ) built in 1985.',
            choices: ['is', 'was', 'were', 'has'],
            answerIndex: 1,
            explanation: 'in 1985(과거 시점)이고 주어가 단수(This old bridge)이므로 과거 수동태 was built가 맞아요.'
          },
          {
            id: 'g8_q9',
            category: '비교급 강조',
            question: 'Today is ( _____ ) colder than yesterday.',
            choices: ['very', 'much', 'so', 'many'],
            answerIndex: 1,
            explanation: '비교급(colder)을 강조할 때는 much, even, still, far, a lot을 쓰며 very는 쓰지 않아요!'
          },
          {
            id: 'g8_q10',
            category: '현재완료(경험)',
            question: 'Have you ever ( _____ ) to London?',
            choices: ['go', 'went', 'been', 'being'],
            answerIndex: 2,
            explanation: '"~에 가 본 적이 있다"는 경험을 나타낼 때는 have been to를 써요.'
          },
          {
            id: 'g8_q11',
            category: '필수 숙어',
            question: 'The stadium was filled ( _____ ) excited fans.',
            choices: ['with', 'by', 'of', 'from'],
            answerIndex: 0,
            explanation: 'be filled with ~ (= be full of ~)는 "~로 가득 차 있다"라는 뜻이에요.'
          },
          {
            id: 'g8_q12',
            category: '최상급',
            question: 'This is one of the most popular ( _____ ) in Korea.',
            choices: ['movie', 'movies', 'a movie', 'moving'],
            answerIndex: 1,
            explanation: 'one of the + 최상급 + 복수명사! 따라서 movies가 정답이에요.'
          }
        ]
      },
      {
        id: 'g8_s4',
        unitId: 'u2',
        stepNum: 4,
        type: 'reading',
        icon: '💧',
        title: '실전 독해 2 · 물 절약 습관',
        typeLabel: '짧은 실전 독해 (3문제)',
        titleEn: 'Small Habits That Save Water',
        passage: 'Fresh water is a precious resource, yet many people waste it without thinking. For example, leaving the tap running while brushing your teeth can waste up to 10 liters of water each time. Taking a shower for just two minutes less also saves a surprising amount of water. When millions of people practice these small habits every day, they can make a huge difference for our planet.',
        translation: '민물은 소중한 자원이지만 많은 사람들이 무심코 낭비합니다. 예를 들어 양치질하는 동안 수도꼭지를 틀어 놓으면 매번 최대 10리터의 물을 낭비할 수 있습니다. 샤워 시간을 단 2분만 줄여도 놀라운 양의 물을 아낄 수 있습니다. 수백만 명의 사람들이 매일 이 작은 습관들을 실천하면 지구를 위해 큰 변화를 만들 수 있습니다.',
        vocab: 'precious: 소중한 · resource: 자원 · tap: 수도꼭지 · make a difference: 변화를 만들다',
        questions: [
          {
            id: 'g8_r2_1',
            category: '독해·내용일치',
            question: '글의 내용과 일치하는 것은?',
            choices: [
              '양치 중 물을 틀어 놓아도 물은 거의 낭비되지 않는다.',
              '샤워 시간을 2분만 줄여도 많은 물을 절약할 수 있다.',
              '물 절약은 어른들만 할 수 있는 일이다.',
              '지구의 민물은 무한히 많아 아낄 필요가 없다.'
            ],
            answerIndex: 1,
            explanation: '"Taking a shower for just two minutes less also saves a surprising amount of water."와 일치해요.'
          },
          {
            id: 'g8_r2_2',
            category: '독해·어휘',
            question: '글에서 밑줄 친 "precious"의 뜻으로 가장 가까운 것은?',
            choices: ['값이 싼', '소중한', '위험한', '지루한'],
            answerIndex: 1,
            explanation: '아껴야 하는 자원이라는 문맥에서 precious는 "소중한, 귀중한"이라는 뜻이에요.'
          },
          {
            id: 'g8_r2_3',
            category: '독해·요지',
            question: '글쓴이가 마지막 문장에서 강조하고자 하는 바는?',
            choices: [
              '작은 습관도 많은 사람이 함께 실천하면 큰 변화를 만든다.',
              '수도꼭지를 새로 교체하는 것이 가장 중요하다.',
              '하루에 샤워를 세 번 하는 것이 건강에 좋다.',
              '물보다 전기를 아끼는 것이 우선이다.'
            ],
            answerIndex: 0,
            explanation: 'small habits가 모여 make a huge difference(큰 변화)를 만든다는 것이 핵심 요지예요.'
          }
        ]
      },
      {
        id: 'g8_s5',
        unitId: 'u2',
        stepNum: 5,
        type: 'timed_quiz',
        icon: '🎯',
        title: '문법·숙어 1분 퀴즈 3',
        typeLabel: '접속사 · 관계대명사 · 숙어',
        timeLimitSec: 60,
        questions: [
          {
            id: 'g8_q13',
            category: '관계대명사',
            question: 'I have a friend ( _____ ) speaks three languages.',
            choices: ['which', 'who', 'what', 'where'],
            answerIndex: 1,
            explanation: '선행사가 사람(a friend)이고 뒤에 주어가 빠졌으므로 주격 관계대명사 who(또는 that)를 써요.'
          },
          {
            id: 'g8_q14',
            category: '접속사(조건)',
            question: 'If it ( _____ ) tomorrow, we will stay inside.',
            choices: ['will rain', 'rains', 'rained', 'raining'],
            answerIndex: 1,
            explanation: '시간·조건의 부사절(If ~)에서는 미래의 일이라도 현재시제(rains)를 써요!'
          },
          {
            id: 'g8_q15',
            category: '접속사(양보)',
            question: '( _____ ) he was tired, he helped his sister with her homework.',
            choices: ['Because', 'Although', 'If', 'So'],
            answerIndex: 1,
            explanation: '피곤했음에도 도왔다는 반대 흐름이므로 "비록 ~이지만" 뜻의 Although가 알맞아요.'
          },
          {
            id: 'g8_q16',
            category: '관계대명사',
            question: 'The book ( _____ ) I borrowed yesterday is very exciting.',
            choices: ['who', 'which', 'what', 'whose'],
            answerIndex: 1,
            explanation: '선행사가 사물(The book)이므로 목적격 관계대명사 which(또는 that)를 써요.'
          },
          {
            id: 'g8_q17',
            category: '필수 숙어',
            question: 'Never ( _____ ) up even when a problem looks hard.',
            choices: ['give', 'take', 'put', 'turn'],
            answerIndex: 0,
            explanation: 'give up은 "포기하다"라는 필수 숙어예요.'
          },
          {
            id: 'g8_q18',
            category: '필수 숙어',
            question: 'We have to hand ( ___ ) our English essay by Friday.',
            choices: ['out', 'in', 'off', 'at'],
            answerIndex: 1,
            explanation: 'hand in은 "(과제·서류를) 제출하다"라는 학교 생활 필수 숙어예요.'
          }
        ]
      },
      {
        id: 'g8_s6',
        unitId: 'u2',
        stepNum: 6,
        type: 'reading',
        icon: '😮',
        title: '실전 독해 3 · 하품의 비밀',
        typeLabel: '짧은 실전 독해 (3문제)',
        titleEn: 'Why Do We Yawn?',
        passage: 'Have you ever noticed that when someone near you yawns, you often yawn too? Scientists call this "contagious yawning." One popular theory says that yawning helps cool down our brain when it gets tired or warm. Another interesting fact is that contagious yawning is linked to empathy—the ability to understand others\' feelings. Even dogs sometimes yawn when they see their owners yawn!',
        translation: '주변의 누군가가 하품을 하면 나도 따라 하품하게 되는 것을 느껴본 적 있나요? 과학자들은 이것을 "전염성 하품"이라고 부릅니다. 한 가지 유력한 이론은 뇌가 피곤하거나 열이 날 때 하품이 뇌를 식혀 주는 데 도움이 된다고 말합니다. 또 다른 흥미로운 사실은 전염성 하품이 타인의 감정을 이해하는 능력인 공감(empathy)과 관련이 있다는 점입니다. 심지어 강아지들도 주인이 하품하는 것을 보면 따라 하품할 때가 있답니다!',
        vocab: 'notice: 알아차리다 · contagious: 전염성의 · theory: 이론 · empathy: 공감 능력',
        questions: [
          {
            id: 'g8_r3_1',
            category: '독해·세부내용',
            question: '글에서 설명하는 하품의 신체적 역할(이론)은 무엇인가요?',
            choices: [
              '목소리를 크게 만들어 준다.',
              '피곤하거나 열이 난 뇌를 식혀 준다.',
              '소화를 빠르게 도와준다.',
              '시력을 좋게 만들어 준다.'
            ],
            answerIndex: 1,
            explanation: '"yawning helps cool down our brain when it gets tired or warm."에서 찾을 수 있어요.'
          },
          {
            id: 'g8_r3_2',
            category: '독해·빈칸/어휘',
            question: '글에서 "empathy"의 의미로 풀이된 내용은?',
            choices: [
              '빨리 잠드는 습관',
              '다른 사람의 감정을 이해하는 능력',
              '과학 실험을 설계하는 기술',
              '동물을 훈련하는 방법'
            ],
            answerIndex: 1,
            explanation: '대시(—) 뒤에 "the ability to understand others\' feelings"라고 직접 풀이되어 있어요.'
          },
          {
            id: 'g8_r3_3',
            category: '독해·내용일치',
            question: '글의 내용과 일치하지 않는 것은?',
            choices: [
              '남이 하품할 때 따라 하는 현상을 전염성 하품이라 부른다.',
              '전염성 하품은 공감 능력과 관련이 있다.',
              '강아지도 주인의 하품을 보고 따라 할 때가 있다.',
              '하품은 사람에게만 일어나고 동물에게는 절대 일어나지 않는다.'
            ],
            answerIndex: 3,
            explanation: '마지막 문장에서 강아지도 주인을 보고 하품할 때가 있다고 했으므로 4번이 일치하지 않아요.'
          }
        ]
      }
    ]
  };
})(window);
