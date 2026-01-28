
import { BirdDataMap } from './types';

export const BIRD_DATASET: BirdDataMap = {
  'Orthotomus sutorius': {
    scientificName: 'Orthotomus sutorius',
    commonName: '長尾縫葉鶯',
    description: '又名長尾縫葉鶯，是鶯科縫葉鶯屬的鳥類。分布於印度、中南半島至爪哇。在台灣亦可見，常在灌木叢中活動，鳴聲清脆悅耳。',
    image: 'https://picsum.photos/seed/tailorbird/800/600',
    wikiUrl: 'https://zh.wikipedia.org/wiki/长尾缝叶莺'
  },
  'Zosterops japonicus': {
    scientificName: 'Zosterops japonicus',
    commonName: '綠繡眼',
    description: '常見於都市公園與山林間，體型纖小，背部羽毛呈橄欖綠色，眼周有一圈明顯的白色羽毛，鳴聲清脆嘹亮，極具辨識度。',
    image: 'https://picsum.photos/seed/whiteeye/800/600',
    wikiUrl: 'https://zh.wikipedia.org/wiki/暗绿绣眼鸟'
  },
  'Stachyridopsis ruficeps': {
    scientificName: 'Stachyridopsis ruficeps',
    commonName: '山紅頭',
    description: '常見於低海拔灌木叢，頭頂呈紅褐色，性格害羞，常在密林底層活動，發出連續不斷的哨音。',
    image: 'https://picsum.photos/seed/babbler/800/600',
    wikiUrl: 'https://zh.wikipedia.org/wiki/红头穗鹛'
  },
  'Parus major': {
    scientificName: 'Parus major',
    commonName: '大山雀',
    description: '分佈廣泛的雀形目鳥類，腹部有一條明顯的黑色縱帶，鳴聲多樣且具節奏感。',
    image: 'https://picsum.photos/seed/tit/800/600',
    wikiUrl: 'https://zh.wikipedia.org/wiki/大山雀'
  }
};

export const DEFAULT_BIRD: BirdDataMap[string] = {
  scientificName: 'Unknown',
  commonName: '未知鳥類',
  description: '目前資料庫中尚未有此鳥類的詳細描述，但牠在大自然中扮演著獨特的角色。',
  image: 'https://picsum.photos/seed/bird/800/600',
  wikiUrl: '#'
};
