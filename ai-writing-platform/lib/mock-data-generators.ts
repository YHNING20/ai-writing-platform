import { Notification } from './types';
import { studios } from './mock-data';

const SURNAMES = ['星辰', '北冥', '落笔', '墨染', '清风', '明月', '浮生', '流云', '白露', '寒江', '暮雪', '听雨', '飞花', '孤舟'];
const GIVENS = ['大海', '有鱼', '成诗', '青衣', '公子', '书生', '剑客', '散人', '墨客', '行者', '居士', '钓翁', '画师', '琴师'];
const WORK_TITLES = [
  '穿越千年遇见你', '最后的嫌疑人', '甜度超标', '星辰大海', '暗夜追光',
  '仙途漫漫', '合约恋人', '末世便利店', '王妃升职记', '我的AI男友',
  '重生之逆袭人生', '诡秘公寓', '武林萌主', '银河恋歌', '猎心游戏',
];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomId(): string {
  return Math.random().toString(36).slice(2, 10);
}

export function generateChineseUserName(): string {
  return pick(SURNAMES) + pick(GIVENS);
}

export function generateNotification(): Notification {
  const studio = pick(studios);
  return {
    id: randomId(),
    userName: generateChineseUserName(),
    workTitle: pick(WORK_TITLES),
    studioName: studio.studioName,
    timestamp: Date.now() - Math.floor(Math.random() * 60000),
  };
}

export function generateOnlineCount(): number {
  return Math.floor(Math.random() * 3000) + 1500;
}
