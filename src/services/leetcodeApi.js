const BASE_URL = 'https://leetcode-api-faisalshohag.vercel.app';

export const fetchUserStats = async (username) => {
  let response;
  try {
    response = await fetch(`${BASE_URL}/${username}`);
  } catch (err) {
    throw new Error('Network error — check your internet connection.');
  }

  if (!response.ok) {
    throw new Error(`Server returned ${response.status}`);
  }

  const data = await response.json();

  if (data.errors || (!data.totalSolved && data.totalSolved !== 0)) {
    throw new Error('User not found');
  }

  // Normalise fields so components never see undefined
  return {
    totalSolved:        data.totalSolved        ?? 0,
    totalQuestions:     data.totalQuestions      ?? 0,
    easySolved:         data.easySolved          ?? 0,
    totalEasy:          data.totalEasy           || 1,
    mediumSolved:       data.mediumSolved        ?? 0,
    totalMedium:        data.totalMedium         || 1,
    hardSolved:         data.hardSolved          ?? 0,
    totalHard:          data.totalHard           || 1,
    acceptanceRate:     data.matchedUserStats
      ? Math.round(
          (data.matchedUserStats.acSubmissionNum[0].count /
            Math.max(data.matchedUserStats.totalSubmissionNum[0].count, 1)) *
            10000
        ) / 100
      : 0,
    ranking:            data.ranking             ?? 0,
    contributionPoints: data.contributionPoint   ?? data.contributionPoints ?? 0,
    reputation:         data.reputation          ?? 0,
  };
};
