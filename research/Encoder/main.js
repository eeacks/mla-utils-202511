import { UnyRandom } from './libs/uny-random.min.js';
// proto

const rng = new UnyRandom();
rng.initState(Date.now());

// lvl 999 = 10069920
// lvl 500 = 2545000
var GUARD_EXP = 17017000;
var HEALER_EXP = 17017000;
var ATTACKER_EXP = 17017000;
var PlayedTime = 114666;
// FinalJudgment
var CheckSaved = 9612; // SEED? check? it refreshes each time you joined, and the old one is use for current game by setting into jobUI CheckSaved


const startPoint = new Date("2025-01-01T00:00:00Z");

function generateSeed() {
    const now = Date.now();
    const diffMs = now - startPoint.getTime();
    const totalMinutes = diffMs / 1000 / 60;
    const seed = Math.trunc(totalMinutes);
    return seed;
}


function expToLevel(exp) {
    return Math.floor((Math.sqrt(8100 + (exp * 40)) - 90) / 20);

    // const a = 40 * exp;
    // const b = 8100 + a;
    // const c = Math.sqrt(b);
    // const d = -90.000 + c;
    // const e = d / 20.000;
    // return Math.floor(e);
}
function levelToExp(level) {
    return (10 * level * level) + (90 * level);
}

function encode() {
    let TemoID = rng.range(1, 9);
    const salt = rng.range(1, 9).toString();

    const encodedGuardLevel = (expToLevel(GUARD_EXP) + 17) * 12 + 421;
    const encodedHealerLevel = (expToLevel(HEALER_EXP) + 32) * 7 + encodedGuardLevel;
    const encodedAttackerLevel = (expToLevel(ATTACKER_EXP) + 8) * 7 + encodedHealerLevel;
    const encodedAll = ((PlayedTime + 3) * 4 + encodedAttackerLevel).toString();
    const str = salt + encodedAll; // 'x' + encoded
    const str1 = str + rng.range(1, 9).toString(); // 'x' + encoded + 'y'

    //console.log(TemoID, salt, encodedAll, str , str1);

    // "FinalJudgment"
    const x = BigInt(str1) * BigInt(TemoID);
    return BigInt(x.toString() + TemoID.toString()); //'x' + encoded + 'y' + 'TemoID' 
}

// bigint
function decode(FinalJudgment) {
    const a = FinalJudgment / 10n * 10n;

    let TemoID = FinalJudgment - a;
    const b = FinalJudgment - TemoID;
    
    let encryptedValue =  b / TemoID;
    let encryptedStr = encryptedValue.toString();
    if(encryptedStr.length >= 3) {
        let baseValueStr = encryptedStr.substring(1, encryptedStr.length - 2);
        let baseValue = BigInt(baseValueStr);

        let i78 = (expToLevel(GUARD_EXP) + 17) * 12 + 421;
        let i83 = (expToLevel(HEALER_EXP) + 32) * 7 + i78;
        let i88 = (expToLevel(ATTACKER_EXP) + 8) * 7 + i83;
        let i92 = (PlayedTime + 3) * 4 + i88;
        let expectedBaseValue = BigInt(i92);
        if(baseValue == expectedBaseValue)
        {
            //WeaponUsing = true;
            return true;
        }
    }
    return false;
}

function start() {
    CheckSaved = rng.range(1, 10000);
    const seed = generateSeed();
    rng.initState(seed);

    // {
    //     const lvl = expToLevel(GUARD_EXP);
    //     const exp = levelToExp(lvl);
    //     console.log(lvl, exp);
    // }
    
    // 900 < danger < 1100
    {        
        GUARD_EXP = levelToExp(900);
        HEALER_EXP = levelToExp(703);
        ATTACKER_EXP = levelToExp(724);
        console.log(`GUARD: ${GUARD_EXP}, HEALER: ${HEALER_EXP}, ATTACKER: ${ATTACKER_EXP}`);
    }

    const encoded = encode();

    console.log("Encode Result: ", encoded);
    console.log("Decode Result: ", decode(encoded));
    
}
start();

// PlayerItem