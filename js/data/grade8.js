(function (global) {
  global.Grade8Data = {
    units: [
      { id: 'u1', kicker: 'UNIT 1 · 중2 핵심 내신', title: '준동사·시제 1분 퀴즈 & 실전 독해', icon: '🚀' },
      { id: 'u2', kicker: 'UNIT 2 · 중2 실력 완성', title: '접속사·관계사 퀴즈 & 논리 독해', icon: '📘' }
    ],
    stages: [
      {
        id: 'g8_s1', unitId: 'u1', stepNum: 1, type: 'timed_quiz', icon: '⏱️',
        title: '문법·숙어 1분 퀴즈 1', typeLabel: 'to부정사 · 동명사 · 숙어', timeLimitSec: 60,
        questions: [
          {
            id: 'g8_q1', category: 'to부정사',
            question: 'Minho decided ( _____ ) a new coding club this semester.',
            choices: ['join', 'to join', 'joining', 'joined'], answerIndex: 1,
            translation: '민호는 이번 학기에 새 코딩 동아리에 가입하기로 결심했다.',
            explanation: 'decide(결심하다)는 앞으로 할 일을 정하는 동사라서 뒤에 "to + 동사원형(to부정사)"이 와요.',
            tip: '미래 지향 동사(want, hope, plan, decide) 뒤에는 무조건 "to + 동사원형"!',
            wrongTrap: 'joining(-ing)은 enjoy·finish처럼 이미 하거나 즐기는 동사 뒤에 써요.'
          },
          {
            id: 'g8_q2', category: '동명사',
            question: 'She finished ( _____ ) her science report before dinner.',
            choices: ['write', 'to write', 'writing', 'wrote'], answerIndex: 2,
            translation: '그녀는 저녁 식사 전에 과학 보고서 쓰는 것을 끝냈다.',
            explanation: 'finish(끝내다) 뒤에는 동사에 -ing를 붙여 "~하는 것"으로 만든 동명사(writing)만 올 수 있어요.',
            tip: 'finish, enjoy, give up, mind 뒤에는 무조건 "-ing"! (피·엔·기·마 = -ing!)',
            wrongTrap: 'finish to write라고 쓰면 어색해요. 끝내다 뒤엔 항상 -ing!'
          },
          {
            id: 'g8_q3', category: '필수 숙어',
            question: 'I am really looking forward to ( _____ ) you next Friday.',
            choices: ['see', 'seeing', 'saw', 'seen'], answerIndex: 1,
            translation: '다음 주 금요일에 너를 만나기를 정말 손꼽아 기다리고 있어.',
            explanation: '여기서 look forward to의 to는 to부정사가 아니라 "~에"라는 전치사예요! 전치사 뒤에는 명사나 동명사(-ing)가 와야 해서 seeing이 정답이에요.',
            tip: 'look forward to + -ing = "~하기를 고대하다" (시험 1순위 함정 문제!)',
            wrongTrap: 'to만 보고 동사원형 see를 고르기 쉬우니 꼭 주의하세요!'
          },
          {
            id: 'g8_q4', category: '가주어 It',
            question: '( _____ ) is important to get enough sleep every night.',
            choices: ['That', 'This', 'It', 'What'], answerIndex: 2,
            translation: '매일 밤 충분한 잠을 자는 것은 중요하다.',
            explanation: '원래 주어(to get enough sleep every night)가 너무 길어서 문장 뒤로 보내고, 맨 앞 빈자리를 가짜 주어(가주어) It으로 채운 문장이에요.',
            tip: '공식: It is [형용사] + to 동사원형 = "~하는 것은 …하다"!'
          },
          {
            id: 'g8_q5', category: '필수 숙어',
            question: '"~을 돌보다"의 뜻으로 빈칸에 알맞은 것은? Please take care ( ___ ) my puppy.',
            choices: ['for', 'of', 'at', 'with'], answerIndex: 1,
            translation: '내 강아지를 좀 돌봐 주세요.',
            explanation: 'take care of ~ (= look after ~)는 누군가를 소중히 "돌보다"라는 중학 필수 숙어예요.',
            tip: 'take care of = look after = ~을 돌보다!'
          },
          {
            id: 'g8_q6', category: '동명사 관용',
            question: 'How about ( _____ ) a short break after this quiz?',
            choices: ['take', 'to take', 'taking', 'took'], answerIndex: 2,
            translation: '이 퀴즈 끝나고 잠깐 쉬는 게 어때?',
            explanation: 'about은 전치사이므로 뒤에 동사가 오려면 -ing를 붙여 동명사(taking)로 만들어야 해요.',
            tip: 'How about + -ing? = What about + -ing? = "~하는 게 어때?"'
          }
        ]
      },
      {
        id: 'g8_s2', unitId: 'u1', stepNum: 2, type: 'reading', icon: '📰',
        title: '실전 독해 1 · 수면의 힘', typeLabel: '짧은 실전 독해 (3문제)',
        titleEn: 'The Secret of Good Sleep',
        passage: 'Many middle school students stay up late using their smartphones. However, getting enough sleep is one of the best ways to improve memory. While we sleep, our brain organizes what we learned during the day. Studies show that teens who sleep about eight hours perform better on tests and feel less stressed. Turning off screens 30 minutes before bed can help you fall asleep faster.',
        translation: '많은 중학생들이 스마트폰을 보느라 늦게까지 깨어 있습니다. 하지만 충분한 수면을 취하는 것은 기억력을 높이는 가장 좋은 방법 중 하나입니다. 우리가 자는 동안 뇌는 낮에 배운 내용을 정리합니다. 연구에 따르면 약 8시간 자는 청소년들이 시험에서 더 좋은 성적을 내고 스트레스도 덜 받습니다. 잠들기 30분 전에 화면을 끄는 것이 더 빨리 잠드는 데 도움이 됩니다.',
        vocab: 'stay up late: 늦게까지 깨어 있다 · improve: 향상시키다 · organize: 정리하다 · perform: 성적을 내다',
        questions: [
          {
            id: 'g8_r1_1', category: '독해·주제',
            question: '위 글의 주제로 가장 알맞은 것은?',
            choices: ['스마트폰의 새로운 기능', '충분한 수면이 뇌와 학업에 주는 도움', '시험 공부 시간표 짜는 방법', '아침 운동의 중요성'],
            answerIndex: 1,
            translation: 'getting enough sleep is one of the best ways to improve memory.',
            explanation: '글의 핵심 문장(However 뒤)에서 충분한 수면이 기억력 정리, 시험 성적, 스트레스 감소에 도움을 준다고 말하고 있어요.',
            tip: '독해에서 However(하지만) 뒤에 나오는 문장이 거의 항상 글의 주제예요!'
          },
          {
            id: 'g8_r1_2', category: '독해·세부내용',
            question: '글의 내용에 따르면 우리가 자는 동안 뇌가 하는 일은?',
            choices: ['스마트폰 알림을 확인한다.', '낮에 배운 내용을 정리한다.', '새로운 운동 기술을 만든다.', '아무 활동도 하지 않고 완전히 멈춘다.'],
            answerIndex: 1,
            translation: 'While we sleep, our brain organizes what we learned during the day.',
            explanation: 'organize(정리하다)와 during the day(낮 동안)를 합쳐 보면 "낮에 배운 것을 정리한다"가 바로 나와요.',
            tip: 'while = ~하는 동안에!'
          },
          {
            id: 'g8_r1_3', category: '독해·실천방법',
            question: '더 빨리 잠들기 위해 글에서 추천하는 습관은?',
            choices: ['잠들기 직전에 차가운 물 마시기', '잠들기 30분 전에 화면 끄기', '하루에 5시간만 자기', '밤에 시험 문제 10개 풀기'],
            answerIndex: 1,
            translation: 'Turning off screens 30 minutes before bed can help you fall asleep faster.',
            explanation: '마지막 문장의 Turning off screens(화면 끄기)가 정답의 핵심 단서예요.',
            tip: 'fall asleep = 잠이 들다!'
          }
        ]
      },
      {
        id: 'g8_s3', unitId: 'u1', stepNum: 3, type: 'timed_quiz', icon: '⚡',
        title: '문법·숙어 1분 퀴즈 2', typeLabel: '현재완료 · 수동태 · 비교급', timeLimitSec: 60,
        questions: [
          {
            id: 'g8_q7', category: '현재완료',
            question: 'Jisu has lived in Busan ( _____ ) five years.',
            choices: ['since', 'for', 'during', 'ago'], answerIndex: 1,
            translation: '지수는 5년 동안 부산에 살아왔다.',
            explanation: 'five years(5년)처럼 숫자가 들어간 "기간의 길이" 앞에는 for(~동안)를 써요. since는 2021처럼 시작 시점 앞에 써요.',
            tip: 'for + 숫자 기간(5 years) vs since + 시작 시점(2020, last year)!'
          },
          {
            id: 'g8_q8', category: '수동태',
            question: 'This old bridge ( _____ ) built in 1985.',
            choices: ['is', 'was', 'were', 'has'], answerIndex: 1,
            translation: '이 오래된 다리는 1985년에 지어졌다.',
            explanation: '다리가 스스로 지은 게 아니라 "지어졌다"는 수동태(be + p.p.)예요. in 1985는 과거이고 다리 1개(단수)이므로 was가 맞아요.',
            tip: '수동태 시제 힌트: in + 과거 연도(1985)가 보이면 was / were!'
          },
          {
            id: 'g8_q9', category: '비교급 강조',
            question: 'Today is ( _____ ) colder than yesterday.',
            choices: ['very', 'much', 'so', 'many'], answerIndex: 1,
            translation: '오늘은 어제보다 훨씬 더 춥다.',
            explanation: 'colder(더 추운) 같은 비교급 앞에서 "훨씬"이라고 강조할 때는 much, even, still, far, a lot을 써요. very는 비교급을 못 꾸며요!',
            tip: '비교급 강조 5총사: much · even · still · far · a lot! (very는 절대 안 돼요!)',
            wrongTrap: '우리말 "매우 더 춥다"처럼 생각해서 very를 고르기 쉬워요!'
          },
          {
            id: 'g8_q10', category: '현재완료(경험)',
            question: 'Have you ever ( _____ ) to London?',
            choices: ['go', 'went', 'been', 'being'], answerIndex: 2,
            translation: '너는 런던에 가 본 적이 있니?',
            explanation: '"~에 가 본 적이 있다(다녀왔다)"는 경험을 말할 때는 have gone to가 아니라 have been to를 써요!',
            tip: 'have been to = ~에 가 본 적 있다! (have gone to는 가버리고 여기 없다는 뜻!)'
          },
          {
            id: 'g8_q11', category: '필수 숙어',
            question: 'The stadium was filled ( _____ ) excited fans.',
            choices: ['with', 'by', 'of', 'from'], answerIndex: 0,
            translation: '경기장은 신난 팬들로 가득 차 있었다.',
            explanation: 'be filled with ~ (= be full of ~)는 "~로 가득 차 있다"라는 단골 수동태 숙어예요.',
            tip: 'filled 뒤엔 with! full 뒤엔 of! (둘 다 "~로 가득 차다")'
          },
          {
            id: 'g8_q12', category: '최상급',
            question: 'This is one of the most popular ( _____ ) in Korea.',
            choices: ['movie', 'movies', 'a movie', 'moving'], answerIndex: 1,
            translation: '이것은 한국에서 가장 인기 있는 영화들 중 하나이다.',
            explanation: '"가장 ~한 것들 중 하나"는 여러 개 중에서 하나를 고르는 말이므로 뒤에 꼭 복수명사(-s)가 와야 해요.',
            tip: '공식: one of the + 최상급 + 복수명사(-s)!'
          }
        ]
      },
      {
        id: 'g8_s4', unitId: 'u2', stepNum: 4, type: 'reading', icon: '💧',
        title: '실전 독해 2 · 물 절약 습관', typeLabel: '짧은 실전 독해 (3문제)',
        titleEn: 'Small Habits That Save Water',
        passage: 'Fresh water is a precious resource, yet many people waste it without thinking. For example, leaving the tap running while brushing your teeth can waste up to 10 liters of water each time. Taking a shower for just two minutes less also saves a surprising amount of water. When millions of people practice these small habits every day, they can make a huge difference for our planet.',
        translation: '민물은 소중한 자원이지만 많은 사람들이 무심코 낭비합니다. 예를 들어 양치질하는 동안 수도꼭지를 틀어 놓으면 매번 최대 10리터의 물을 낭비할 수 있습니다. 샤워 시간을 단 2분만 줄여도 놀라운 양의 물을 아낄 수 있습니다. 수백만 명의 사람들이 매일 이 작은 습관들을 실천하면 지구를 위해 큰 변화를 만들 수 있습니다.',
        vocab: 'precious: 소중한 · resource: 자원 · tap: 수도꼭지 · make a difference: 변화를 만들다',
        questions: [
          {
            id: 'g8_r2_1', category: '독해·내용일치',
            question: '글의 내용과 일치하는 것은?',
            choices: ['양치 중 물을 틀어 놓아도 물은 거의 낭비되지 않는다.', '샤워 시간을 2분만 줄여도 많은 물을 절약할 수 있다.', '물 절약은 어른들만 할 수 있는 일이다.', '지구의 민물은 무한히 많아 아낄 필요가 없다.'],
            answerIndex: 1,
            translation: 'Taking a shower for just two minutes less also saves a surprising amount of water.',
            explanation: '세 번째 문장에서 샤워를 2분 덜(two minutes less) 하면 놀라운 양의 물을 아낀다고 했어요.',
            tip: 'a surprising amount of = 놀라운 양의!'
          },
          {
            id: 'g8_r2_2', category: '독해·어휘',
            question: '글에서 "precious"의 뜻으로 가장 가까운 것은?',
            choices: ['값이 싼', '소중한', '위험한', '지루한'],
            answerIndex: 1,
            translation: 'Fresh water is a precious resource = 민물은 소중한 자원이다',
            explanation: '낭비하지 말고 아껴야 하는 자원이므로 precious는 "소중한, 귀중한"이라는 뜻이에요.',
            tip: 'yet은 문장 중간에서 "하지만(= but)" 뜻으로 자주 쓰여요!'
          },
          {
            id: 'g8_r2_3', category: '독해·요지',
            question: '글쓴이가 마지막 문장에서 강조하고자 하는 바는?',
            choices: ['작은 습관도 많은 사람이 함께 실천하면 큰 변화를 만든다.', '수도꼭지를 새로 교체하는 것이 가장 중요하다.', '하루에 샤워를 세 번 하는 것이 건강에 좋다.', '물보다 전기를 아끼는 것이 우선이다.'],
            answerIndex: 0,
            translation: 'they can make a huge difference for our planet.',
            explanation: 'small habits(작은 습관)가 모여 make a huge difference(큰 변화)를 만든다는 것이 글의 핵심 메시지예요.',
            tip: 'make a difference = (좋은) 변화를 만들다!'
          }
        ]
      },
      {
        id: 'g8_s5', unitId: 'u2', stepNum: 5, type: 'timed_quiz', icon: '🎯',
        title: '문법·숙어 1분 퀴즈 3', typeLabel: '접속사 · 관계대명사 · 숙어', timeLimitSec: 60,
        questions: [
          {
            id: 'g8_q13', category: '관계대명사',
            question: 'I have a friend ( _____ ) speaks three languages.',
            choices: ['which', 'who', 'what', 'where'], answerIndex: 1,
            translation: '나는 3개 국어를 말하는 친구가 한 명 있다.',
            explanation: '빈칸 앞의 명사(a friend)가 사람이고 바로 뒤에 동사(speaks)가 나와서, 사람을 이어 주는 주격 관계대명사 who가 정답이에요.',
            tip: '앞이 사람 + 뒤가 동사 = who (또는 that)!'
          },
          {
            id: 'g8_q14', category: '조건 접속사 If',
            question: 'If it ( _____ ) tomorrow, we will stay inside.',
            choices: ['will rain', 'rains', 'rained', 'raining'], answerIndex: 1,
            translation: '만약 내일 비가 오면, 우리는 실내에 머무를 것이다.',
            explanation: 'tomorrow(내일)가 있어도 If(만약 ~라면)가 이끄는 조건절 안에서는 will을 쓰지 않고 현재시제(rains)로 써요!',
            tip: 'If / When 안에서는 미래라도 will 금지! 현재형(rains)이 미래를 대신해요!',
            wrongTrap: 'tomorrow를 보고 will rain을 고르는 게 가장 흔한 실수예요!'
          },
          {
            id: 'g8_q15', category: '양보 접속사',
            question: '( _____ ) he was tired, he helped his sister with her homework.',
            choices: ['Because', 'Although', 'If', 'So'], answerIndex: 1,
            translation: '그는 피곤했지만, 여동생의 숙제를 도와주었다.',
            explanation: '피곤했다 ↔ 도와주었다처럼 서로 반대되는 흐름을 이을 때는 "비록 ~이지만" 뜻의 Although를 써요.',
            tip: '앞뒤 내용이 반대이면 Although / Though ("비록 ~이지만")!'
          },
          {
            id: 'g8_q16', category: '관계대명사',
            question: 'The book ( _____ ) I borrowed yesterday is very exciting.',
            choices: ['who', 'which', 'what', 'whose'], answerIndex: 1,
            translation: '내가 어제 빌린 그 책은 매우 흥미진진하다.',
            explanation: '앞의 명사(The book)가 사물이고, 뒤의 borrowed 뒤에 목적어("무엇을 빌렸는지")가 비어 있으므로 사물 관계대명사 which가 맞아요.',
            tip: '앞이 사물(the book)이면 which / that!'
          },
          {
            id: 'g8_q17', category: '필수 숙어',
            question: 'Never ( _____ ) up even when a problem looks hard.',
            choices: ['give', 'take', 'put', 'turn'], answerIndex: 0,
            translation: '문제가 어려워 보일 때조차 절대 포기하지 마라.',
            explanation: 'give up은 "포기하다"라는 꼭 알아야 할 응원·필수 숙어예요.',
            tip: 'Never give up! = 절대 포기하지 마!'
          },
          {
            id: 'g8_q18', category: '필수 숙어',
            question: 'We have to hand ( ___ ) our English essay by Friday.',
            choices: ['out', 'in', 'off', 'at'], answerIndex: 1,
            translation: '우리는 금요일까지 영어 에세이를 제출해야 한다.',
            explanation: 'hand in은 선생님께 숙제나 서류를 "제출하다"예요. hand out은 "나눠 주다"랍니다!',
            tip: 'hand in(안으로 내다 = 제출하다) ↔ hand out(밖으로 나눠 주다)!'
          }
        ]
      },
      {
        id: 'g8_s6', unitId: 'u2', stepNum: 6, type: 'reading', icon: '😮',
        title: '실전 독해 3 · 하품의 비밀', typeLabel: '짧은 실전 독해 (3문제)',
        titleEn: 'Why Do We Yawn?',
        passage: 'Have you ever noticed that when someone near you yawns, you often yawn too? Scientists call this "contagious yawning." One popular theory says that yawning helps cool down our brain when it gets tired or warm. Another interesting fact is that contagious yawning is linked to empathy—the ability to understand others\' feelings. Even dogs sometimes yawn when they see their owners yawn!',
        translation: '주변의 누군가가 하품을 하면 나도 따라 하품하게 되는 것을 느껴본 적 있나요? 과학자들은 이것을 "전염성 하품"이라고 부릅니다. 한 가지 유력한 이론은 뇌가 피곤하거나 열이 날 때 하품이 뇌를 식혀 주는 데 도움이 된다고 말합니다. 또 다른 흥미로운 사실은 전염성 하품이 타인의 감정을 이해하는 능력인 공감(empathy)과 관련이 있다는 점입니다. 심지어 강아지들도 주인이 하품하는 것을 보면 따라 하품할 때가 있답니다!',
        vocab: 'notice: 알아차리다 · contagious: 전염성의 · theory: 이론 · empathy: 공감 능력',
        questions: [
          {
            id: 'g8_r3_1', category: '독해·세부내용',
            question: '글에서 설명하는 하품의 신체적 역할(이론)은 무엇인가요?',
            choices: ['목소리를 크게 만들어 준다.', '피곤하거나 열이 난 뇌를 식혀 준다.', '소화를 빠르게 도와준다.', '시력을 좋게 만들어 준다.'],
            answerIndex: 1,
            translation: 'yawning helps cool down our brain when it gets tired or warm.',
            explanation: 'cool down our brain이 "우리 뇌를 식혀 주다"라는 뜻이에요.',
            tip: 'cool down = 식히다, 진정시키다!'
          },
          {
            id: 'g8_r3_2', category: '독해·어휘',
            question: '글에서 "empathy"의 의미로 풀이된 내용은?',
            choices: ['빨리 잠드는 습관', '다른 사람의 감정을 이해하는 능력', '과학 실험을 설계하는 기술', '동물을 훈련하는 방법'],
            answerIndex: 1,
            translation: 'empathy—the ability to understand others\' feelings',
            explanation: '긴 대시(—) 뒤는 앞의 어려운 단어를 쉽게 풀어 주는 설명이에요!',
            tip: '지문 속 모르는 단어 뒤에 대시(—)나 콤마(,)가 있으면 바로 뜻풀이가 나와요!'
          },
          {
            id: 'g8_r3_3', category: '독해·내용일치',
            question: '글의 내용과 일치하지 않는 것은?',
            choices: ['남이 하품할 때 따라 하는 현상을 전염성 하품이라 부른다.', '전염성 하품은 공감 능력과 관련이 있다.', '강아지도 주인의 하품을 보고 따라 할 때가 있다.', '하품은 사람에게만 일어나고 동물에게는 절대 일어나지 않는다.'],
            answerIndex: 3,
            translation: 'Even dogs sometimes yawn when they see their owners yawn!',
            explanation: '마지막 문장에서 강아지도 주인을 보고 하품할 때가 있다고 했으므로 4번이 틀린 설명이에요.',
            tip: '보기에 "절대 ~하지 않는다(never/only)" 같은 극단적 표현이 있으면 오답인지 먼저 의심해 보세요!'
          }
        ]
      }
    ]
  };
})(window);
