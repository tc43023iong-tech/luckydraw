import { Prize } from './types';

export const PRIZES: Prize[] = [
  {
    id: 1,
    label: "再來一次",
    description: "再試試手氣！",
    color: "#FF6B6B", // Retro Red
    icon: "🎰"
  },
  {
    id: 2,
    label: "生字減量",
    description: "下次抄生字一中兩英就可以",
    color: "#4ECDC4", // Retro Teal
    icon: "📝"
  },
  {
    id: 3,
    label: "糖果",
    description: "甜蜜蜜的糖果一顆",
    color: "#FFE66D", // Retro Yellow
    icon: "🍬"
  },
  {
    id: 4,
    label: "巧克力",
    description: "香濃巧克力",
    color: "#FF8B94", // Retro Pink
    icon: "🍫"
  },
  {
    id: 5,
    label: "禮物任選",
    description: "禮物任選一個",
    color: "#45B7D1", // Retro Blue
    icon: "🎁"
  },
  {
    id: 6,
    label: "加30分",
    description: "超棒的加分獎勵",
    color: "#FFA07A", // Retro Orange
    icon: "💯"
  },
  {
    id: 7,
    label: "手冊表揚",
    description: "老師在聯絡簿寫好話表揚",
    color: "#D980FA", // Retro Lavender
    icon: "📒"
  },
  {
    id: 8,
    label: "精美書籤",
    description: "送你一張超可愛書籤",
    color: "#B8E994", // Retro Green
    icon: "🔖"
  }
];

export const WHEEL_SIZE = 340; // Slightly larger for better visibility