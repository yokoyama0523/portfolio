import { addDays, ymd } from "../lib/dates";

type Part = [kanji: string, kana: string, roman: string];

const surnames: Part[] = [
  ["佐藤", "サトウ", "sato"],
  ["鈴木", "スズキ", "suzuki"],
  ["高橋", "タカハシ", "takahashi"],
  ["田中", "タナカ", "tanaka"],
  ["伊藤", "イトウ", "ito"],
  ["渡辺", "ワタナベ", "watanabe"],
  ["山本", "ヤマモト", "yamamoto"],
  ["中村", "ナカムラ", "nakamura"],
  ["小林", "コバヤシ", "kobayashi"],
  ["加藤", "カトウ", "kato"],
  ["吉田", "ヨシダ", "yoshida"],
  ["山田", "ヤマダ", "yamada"],
  ["佐々木", "ササキ", "sasaki"],
  ["山口", "ヤマグチ", "yamaguchi"],
  ["松本", "マツモト", "matsumoto"],
  ["井上", "イノウエ", "inoue"],
  ["木村", "キムラ", "kimura"],
  ["林", "ハヤシ", "hayashi"],
  ["斎藤", "サイトウ", "saito"],
  ["清水", "シミズ", "shimizu"],
  ["山崎", "ヤマザキ", "yamazaki"],
  ["森", "モリ", "mori"],
  ["池田", "イケダ", "ikeda"],
  ["橋本", "ハシモト", "hashimoto"],
  ["阿部", "アベ", "abe"],
  ["石川", "イシカワ", "ishikawa"],
  ["山下", "ヤマシタ", "yamashita"],
  ["中島", "ナカジマ", "nakajima"],
  ["石井", "イシイ", "ishii"],
  ["小川", "オガワ", "ogawa"],
  ["前田", "マエダ", "maeda"],
  ["岡田", "オカダ", "okada"],
  ["長谷川", "ハセガワ", "hasegawa"],
  ["藤田", "フジタ", "fujita"],
  ["後藤", "ゴトウ", "goto"],
  ["近藤", "コンドウ", "kondo"],
  ["村上", "ムラカミ", "murakami"],
  ["遠藤", "エンドウ", "endo"],
  ["青木", "アオキ", "aoki"],
  ["坂本", "サカモト", "sakamoto"],
  ["福田", "フクダ", "fukuda"],
  ["太田", "オオタ", "ota"],
  ["西村", "ニシムラ", "nishimura"],
  ["藤井", "フジイ", "fujii"],
  ["岡本", "オカモト", "okamoto"],
  ["松田", "マツダ", "matsuda"],
  ["中川", "ナカガワ", "nakagawa"],
  ["原田", "ハラダ", "harada"],
  ["小野", "オノ", "ono"],
  ["竹内", "タケウチ", "takeuchi"],
];

const givenNames: Part[] = [
  ["美咲", "ミサキ", "misaki"],
  ["彩", "アヤ", "aya"],
  ["麻衣", "マイ", "mai"],
  ["真理子", "マリコ", "mariko"],
  ["由美", "ユミ", "yumi"],
  ["恵", "メグミ", "megumi"],
  ["陽子", "ヨウコ", "yoko"],
  ["智子", "トモコ", "tomoko"],
  ["直美", "ナオミ", "naomi"],
  ["香織", "カオリ", "kaori"],
  ["理恵", "リエ", "rie"],
  ["沙織", "サオリ", "saori"],
  ["千尋", "チヒロ", "chihiro"],
  ["菜摘", "ナツミ", "natsumi"],
  ["綾香", "アヤカ", "ayaka"],
  ["葵", "アオイ", "aoi"],
  ["結衣", "ユイ", "yui"],
  ["七海", "ナナミ", "nanami"],
  ["遥", "ハルカ", "haruka"],
  ["優子", "ユウコ", "yuko"],
  ["典子", "ノリコ", "noriko"],
  ["京子", "キョウコ", "kyoko"],
  ["久美子", "クミコ", "kumiko"],
  ["玲奈", "レナ", "rena"],
  ["詩織", "シオリ", "shiori"],
  ["早紀", "サキ", "saki"],
  ["明日香", "アスカ", "asuka"],
  ["美穂", "ミホ", "miho"],
  ["加奈子", "カナコ", "kanako"],
  ["紀子", "ノリコ", "noriko"],
  ["由紀", "ユキ", "yuki"],
  ["瞳", "ヒトミ", "hitomi"],
  ["浩二", "コウジ", "koji"],
  ["健一", "ケンイチ", "kenichi"],
  ["大輔", "ダイスケ", "daisuke"],
  ["拓也", "タクヤ", "takuya"],
];

const domains = ["example.jp", "example.com", "example.net", "example.co.jp"];

export type Member = {
  email: string;
  name: string;
  kana: string;
  since: string;
  news: boolean;
};

const MEMBER_COUNT = 360;
const MEMBER_SEED = 1206;
const HISTORY_DAYS = 1100;
const NEWS_RATE = 0.72;

const generator = (seed: number) => {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
};

export const extraMembers = (now: Date, taken: Set<string>): Member[] => {
  const random = generator(MEMBER_SEED);
  const pick = <T>(list: T[]) => list[Math.floor(random() * list.length)];
  const members: Member[] = [];
  while (members.length < MEMBER_COUNT) {
    const [family, familyKana, familyRoman] = pick(surnames);
    const [given, givenKana, givenRoman] = pick(givenNames);
    const base = `${givenRoman}.${familyRoman}`;
    let email = `${base}@${pick(domains)}`;
    for (let n = 2; taken.has(email); n += 1) email = `${base}${n}@${pick(domains)}`;
    taken.add(email);
    members.push({
      email,
      name: `${family} ${given}`,
      kana: `${familyKana} ${givenKana}`,
      since: ymd(addDays(now, -Math.floor(random() ** 1.6 * HISTORY_DAYS) - 1)),
      news: random() < NEWS_RATE,
    });
  }
  return members;
};
