(function (global) {
  const stickers = [
    { id: 'st_star', emoji: '⭐', name: '반짝 별님', desc: '첫 영단어 탐험 완료!' },
    { id: 'st_rabbit', emoji: '🐰', name: '총명 토끼', desc: '짝 맞추기 척척!' },
    { id: 'st_rainbow', emoji: '🌈', name: '무지개 인사', desc: '생활 표현 퀴즈 완료!' },
    { id: 'st_butterfly', emoji: '🦋', name: '나비 날개', desc: '새 단어 카드를 읽었어요!' },
    { id: 'st_unicorn', emoji: '🦄', name: '파닉스 요정', desc: '파닉스 매칭 성공!' },
    { id: 'st_crown', emoji: '👑', name: '영어 공주 왕관', desc: '초3 코스 완주!' },
    { id: 'st_cake', emoji: '🧁', name: '달콤 컵케이크', desc: '꾸준히 복습했어요!' },
    { id: 'st_sun', emoji: '🌻', name: '해바라기 미소', desc: '오늘도 즐겁게 공부!' }
  ];

  const badges = [
    { id: 'first_step', emoji: '🌱', name: '첫 걸음', desc: '첫 단계 클리어' },
    { id: 'daily_goal', emoji: '🔥', name: '오늘 목표 달성', desc: '하루 30XP 채우기' },
    { id: 'combo_3', emoji: '✨', name: '콤보 요정', desc: '3연속 정답 달성' },
    { id: 'streak_3', emoji: '🗓️', name: '3일 연속', desc: '3일 연속 공부하기' },
    { id: 'xp_100', emoji: '🏆', name: '100 XP 돌파', desc: '누적 100XP 모으기' },
    { id: 'stage_3', emoji: '🗺️', name: '중간 탐험가', desc: '3개 단계 완료' },
    { id: 'reviewer', emoji: '💡', name: '복습 천재', desc: '오답·단어·스티커 복습' },
    { id: 'all_clear', emoji: '👑', name: '코스 정복', desc: '전체 6단계 완주' }
  ];

  const cheers = {
    correct: [
      '정말 잘했어요! 귀에 쏙쏙 들어오죠?',
      '정확해요! 실력이 쑥쑥 자라고 있어요!',
      '멋져요! 자신감 있게 잘 골랐어요!',
      '완벽해요! 한 걸음 더 가까워졌어요!',
      '최고예요! 오늘 집중력이 반짝반짝해요!'
    ],
    wrong: [
      '괜찮아요! 틀려도 다시 만나면 꼭 기억나요.',
      '조금 아쉽지만 괜찮아요! 끝에서 한 번 더 풀어봐요.',
      '좋은 시도였어요! 정답을 눈으로 콕 기억해 볼까요?',
      '실수는 실력이 크는 과정이에요. 우리 다시 도전해요!'
    ],
    dailyTips: [
      '하루 5분이라도 매일 들으면 영어가 친구처럼 가까워져요.',
      '소리 내어 따라 읽으면 기억이 두 배로 오래 남아요!',
      '쉬고 싶은 날엔 휴식권이 연속 기록을 따뜻하게 지켜줘요.'
    ]
  };

  function pickRandom(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  global.AppBadges = {
    stickers,
    badges,
    cheers,
    pickCorrectCheer: () => pickRandom(cheers.correct),
    pickWrongCheer: () => pickRandom(cheers.wrong),
    pickDailyTip: () => pickRandom(cheers.dailyTips)
  };
})(window);
