import { Hono } from 'hono'
import unyRandom from 'uny-random';

const app = new Hono()
 

function levelToExp(level: number) {
  return (10 * level * level) + (90 * level);
}
app.post('/levelToExp', async (c) => {
  const j = await c.req.json();
  return c.json({
    exp: levelToExp(j['lvl'])
  });
})

function expToLevel(exp: number) {
  return Math.floor((Math.sqrt(8100 + (exp * 40)) - 90) / 20);
}
app.post('/expToLevel', async (c) => {
  const j = await c.req.json();
  return c.json({
    lvl: expToLevel(j['exp'])
  });
})

const startPoint = new Date("2025-01-01T00:00:00Z");
function generateSeed() {
  const now = Date.now();
  const diffMs = now - startPoint.getTime();
  const totalMinutes = diffMs / 1000 / 60;
  const seed = Math.trunc(totalMinutes);
  return seed;
}

function encode(GUARD_EXP: number, HEALER_EXP: number, ATTACKER_EXP: number, PlayedTime: number) {
  const seed = generateSeed();
  unyRandom.initState(seed);
  let TemoID = unyRandom.range(1, 9);
  const salt = unyRandom.range(1, 9).toString();

  const encodedGuardLevel = (expToLevel(GUARD_EXP) + 17) * 12 + 421;
  const encodedHealerLevel = (expToLevel(HEALER_EXP) + 32) * 7 + encodedGuardLevel;
  const encodedAttackerLevel = (expToLevel(ATTACKER_EXP) + 8) * 7 + encodedHealerLevel;
  const encodedAll = ((PlayedTime + 3) * 4 + encodedAttackerLevel).toString();
  const str = salt + encodedAll; // 'x' + encoded
  const str1 = str + unyRandom.range(1, 9).toString(); // 'x' + encoded + 'y'

  // "FinalJudgment"
  const x = BigInt(str1) * BigInt(TemoID);
  return BigInt(x.toString() + TemoID.toString()); //'x' + encoded + 'y' + 'TemoID' 
}
app.post('/genChecksum', async (c) => {
  const j = await c.req.json();
  return c.json({
    FinalJudgment: encode(
      j['GUARD_EXP'],
      j['HEALER_EXP'],
      j['ATTACKER_EXP'],
      j['PlayedTime'],
    ).toString()
  });
})

export default app
