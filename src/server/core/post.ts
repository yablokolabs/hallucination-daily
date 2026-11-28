import { reddit } from '@devvit/web/server';
import { PUZZLES } from '../content/puzzles';
import { puzzleForDay } from './logic';
import { nextDay, setPostDay } from './store';

export const createDailyPost = async () => {
  const day = await nextDay();
  const puzzle = puzzleForDay(PUZZLES, day);
  const post = await reddit.submitCustomPost({
    title: `Hallucination #${day}: ${puzzle.topic}. One of these bots is lying.`,
    postData: { day },
  });
  await setPostDay(post.id, day);
  return post;
};
