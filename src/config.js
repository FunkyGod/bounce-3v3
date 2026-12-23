// 全局尺寸与配置（世界单位：1 单位 ≈ 1 米，球场按真实比例缩小）

export const COURT = {
  // 球场（边线内）半长 / 半宽
  halfX: 14.0,
  halfZ: 7.5,
  // 含广告围挡的地板范围
  floorHalfX: 16.8,
  floorHalfZ: 10.3,
  // 篮筐
  rimX: 12.65,
  rimY: 3.05,
  rimRadius: 0.33,
  rimTube: 0.035,
  backboardX: 13.22,
  backboardHalfW: 0.92,
  backboardBottom: 2.9,
  backboardTop: 4.0,
  // 三分线 / 罚球区
  threeRadius: 6.75,
  threeCornerZ: 6.6,
  keyLength: 5.8,
  keyHalfW: 2.45,
  freeThrowR: 1.8,
  centerCircleR: 1.9,
  // 比赛
  quarterSeconds: 40,
  overtimeSeconds: 20,
  shotClock: 14,
  quarters: 4,
  deadBallSeconds: 0.9,
  breakSeconds: 1.5,
  // 球员活动范围（限制在篮板/篮筐前，杜绝板后出手）
  playerMaxX: 12.2,
  playerMaxZ: 7.0,
};

COURT.threeCornerX = Math.sqrt(
  COURT.threeRadius * COURT.threeRadius - COURT.threeCornerZ * COURT.threeCornerZ
); // 约 1.414

export const TEAMS = {
  BOS: {
    id: 'BOS',
    abbr: 'BOS',
    city: 'BOSTON',
    name: 'CELTICS',
    attack: 1, // 进攻右侧篮筐
    color: 0x0f8a4f,
    colorDark: 0x0a5c36,
    jersey: 0x0f7f49,
    shorts: 0x0b6a3c,
    trim: 0xffffff,
    accent: 0x39ff8a,
    trail: 0x4dff9a,
    scoreBg: '#b21f2d',
    scoreBg2: '#6d0f18',
  },
  HOU: {
    id: 'HOU',
    abbr: 'HOU',
    city: 'HOUSTON',
    name: 'ROCKETS',
    attack: -1, // 进攻左侧篮筐
    color: 0xd23232,
    colorDark: 0x8c1c1c,
    jersey: 0xc93030,
    shorts: 0x9e2020,
    trim: 0xffd34d,
    accent: 0xffc53d,
    trail: 0xff7a3c,
    scoreBg: '#1f6fd0',
    scoreBg2: '#0b3a86',
  },
};

// 球员名单：33 号是玩家操控的主队核心
export const ROSTERS = {
  BOS: [
    {
      number: 33,
      skin: 0x7a4a2b,
      hair: 0x14100e,
      hairStyle: 'afro',
      height: 1.0,
      accessory: null,
    },
    {
      number: 0,
      skin: 0xd8a37a,
      hair: 0x3b2416,
      hairStyle: 'short',
      height: 0.97,
      accessory: null,
    },
    {
      number: 7,
      skin: 0xa86b44,
      hair: 0x1a1412,
      hairStyle: 'short',
      height: 1.03,
      accessory: 'headband',
    },
  ],
  HOU: [
    {
      number: 24,
      skin: 0xe0b08a,
      hair: 0x6a4324,
      hairStyle: 'short',
      height: 0.98,
      accessory: null,
    },
    {
      number: 1,
      skin: 0x5f3a22,
      hair: 0x0f0c0a,
      hairStyle: 'bald',
      height: 1.03,
      accessory: 'headband',
    },
    {
      number: 34,
      skin: 0xb77a4e,
      hair: 0x120f0d,
      hairStyle: 'afro',
      height: 1.0,
      accessory: null,
    },
  ],
};

export const DIFFICULTY = {
  easy: {
    label: '简单',
    aiSpeed: 4.35,
    aiShot: -0.13,
    aiSteal: 0.09,
    aiReact: 1.15,
    userBonus: 0.07,
    aiDunk: 0.72,
    shootProb: 0.40,
    aiCharge: 'wild', // 简单档 AI 蓄力偏离绿区
  },
  normal: {
    label: '普通',
    aiSpeed: 4.9,
    aiShot: 0.0,
    aiSteal: 0.16,
    aiReact: 0.8,
    userBonus: 0.0,
    aiDunk: 0.86,
    shootProb: 0.52,
    aiCharge: 'neutral', // 普通档中性
  },
  hard: {
    label: '困难',
    aiSpeed: 5.35,
    aiShot: 0.06,
    aiSteal: 0.24,
    aiReact: 0.58,
    userBonus: -0.03,
    aiDunk: 0.93,
    shootProb: 0.64,
    aiCharge: 'green', // 困难档 AI 贴绿区
  },
};

// 投篮与手感参数
export const SHOT = {
  chargeTime: 0.62,
  // 绿窗 0.34–0.56s（以 charge 单位计：0.34/0.62≈0.55，0.56/0.62≈0.90）
  sweetMin: 0.55,
  sweetMax: 0.90,
  humanChargeTarget: 1.07, // 按满自动出手
  sweetBonus: 0.16,
  fullPenalty: 0.16, // 按满轻罚 −0.16（不做必进补偿）
  hotWindowPad: 0.035, // 火热：绿窗宽度 +20%（±0.035 charge ≈ ±0.022s，宽度 +0.07/0.35=20%）
  hotAIShot: 0.05,
  hotCap: 0.9,
  dunkBase: 0.55,
  dunkDefense: 0.30,
  dunkMin: 0.25,
  dunkMax: 0.75,
  dunkPowerThreshold: 0.32, // defense 高于此值视为暴扣
  closeBonus: 2.0, // 接球吸附半径
  stealPlayer: 0.52,
  stealAICoefBos: 0.45,
};

// 移动与物理
export const PHYS = {
  gravity: 20,
  ballRadius: 0.13,
  runSpeed: 5.25,
  sprintSpeed: 7.35,
  aiDefendSpeed: 5.0,
  accel: 26,
  playerRadius: 0.42,
  // 兼容旧引用（UI 的绿区文案仍读 PHYS.sweetMin/sweetMax）
  chargeTime: 0.62,
  sweetMin: 0.55,
  sweetMax: 0.90,
};
