import type { PhotoWallConfig } from '../types/profile';

export interface WallPhotoItem {
  id: string;
  filename: string;
  src: string;
  frameCode: string;
  roll: string;
  caption: string;
  exif: string;
  isPick: boolean;
  isPlaceholder: boolean;
  aspectClass?: string;
  aspectLabel?: string;
}

const friend1Modules = import.meta.glob<string>(
  '../assets/friend1/wall/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' }
);

const friend2Modules = import.meta.glob<string>(
  '../assets/friend2/wall/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' }
);

const WALL_MODULE_MAP: Record<string, Record<string, string>> = {
  friend1: friend1Modules,
  friend2: friend2Modules,
};

const ROLL_KEYWORD_ALIASES: Record<string, string[]> = {
  日常出片: ['日常', '出片', 'daily', 'portrait', 'street', 'ootd'],
  东北自驾: ['东北', '自驾', 'dongbei', 'northeast', 'roadtrip', 'snow'],
  校园与聚会: ['校园', '聚会', 'campus', 'party', 'school', 'dinner', 'guangzhou', '广州'],
  东北与云南: ['东北', '云南', 'dongbei', 'yunnan', 'trip', 'travel', 'roadtrip'],
  打鸟与尼康: ['打鸟', '尼康', 'nikon', 'bird', 'telephoto', 'camera', '观鸟'],
  赛道与聚会: ['赛道', '海湾', '摩托', 'paddock', 'race', 'party', 'quzhou', '衢州', '聚会'],
};

const naturalCollator = new Intl.Collator('zh-Hans-CN', {
  numeric: true,
  sensitivity: 'base',
});

function formatFrameCode(index: number): string {
  return `${String(index + 1).padStart(2, '0')}A`;
}

function inferRollFromFilename(
  filename: string,
  rolls: string[],
  defaultRoll: string
): string {
  const validRolls = rolls.filter((r) => r !== '全部');
  const lower = filename.toLowerCase();

  for (const roll of validRolls) {
    if (filename.includes(roll)) {
      return roll;
    }
    const aliases = ROLL_KEYWORD_ALIASES[roll];
    if (aliases?.some((alias) => lower.includes(alias.toLowerCase()))) {
      return roll;
    }
  }

  return defaultRoll;
}

function inferCaptionFromFilename(filename: string, roll: string): string {
  const stem = filename.replace(/\.[^.]+$/, '');
  const parts = stem
    .split(/[_\-\s]+/)
    .map((p) => p.trim())
    .filter(Boolean);

  const meaningful = parts.filter((part) => {
    const low = part.toLowerCase();
    if (/^\d+[a-z]?$/i.test(part)) return false;
    if (part === roll) return false;
    if (['pick', 'select', 'star', 'fav', 'best'].includes(low)) return false;
    for (const aliases of Object.values(ROLL_KEYWORD_ALIASES)) {
      if (aliases.includes(low)) return false;
    }
    return true;
  });

  if (meaningful.length > 0) {
    return meaningful.join(' · ');
  }
  return `${roll} · 画册印样归档`;
}

function inferIsPickFromFilename(filename: string): boolean {
  const low = filename.toLowerCase();
  return (
    /(^|[_\-\s])(pick|select|star|fav)([_\-\s.]|$)/i.test(low) ||
    filename.includes('★') ||
    filename.includes('精选')
  );
}

interface PlaceholderSpec {
  aspectClass: string;
  aspectLabel: string;
  rollIdx: number;
  caption: string;
  exif: string;
  isPick: boolean;
}

const FRIEND1_PLACEHOLDERS: PlaceholderSpec[] = [
  { aspectClass: 'aspect-[3/4]', aspectLabel: '3:4', rollIdx: 0, caption: '午后斜阳掠过窗框，松弛感刚刚好。', exif: '50MM · F/1.8 · ISO 200', isPick: false },
  { aspectClass: 'aspect-[4/5]', aspectLabel: '4:5', rollIdx: 1, caption: '东北公路远景，车窗外的风与云都很有叙事感。', exif: '35MM · F/2.0 · ISO 400', isPick: true },
  { aspectClass: 'aspect-[4/3]', aspectLabel: '4:3', rollIdx: 2, caption: '校园傍晚散步后的小聚，烟火气满格。', exif: '28MM · F/2.8 · ISO 800', isPick: false },
  { aspectClass: 'aspect-[16/10]', aspectLabel: '16:10', rollIdx: 1, caption: '广角定格东北旷野与笔直公路的尽头。', exif: '24MM · F/4.0 · ISO 100', isPick: false },
  { aspectClass: 'aspect-[3/4]', aspectLabel: '3:4', rollIdx: 0, caption: '街角咖啡馆门口抓拍，自带胶片电影感。', exif: '50MM · F/1.4 · ISO 200', isPick: false },
  { aspectClass: 'aspect-[4/5]', aspectLabel: '4:5', rollIdx: 0, caption: '年度精选底片：眼神里有光，构图零废片。', exif: '85MM · F/1.8 · ISO 160', isPick: true },
  { aspectClass: 'aspect-[4/3]', aspectLabel: '4:3', rollIdx: 2, caption: '研学途中顺手按下的一张纪念帧。', exif: '35MM · F/2.0 · ISO 400', isPick: false },
  { aspectClass: 'aspect-[3/4]', aspectLabel: '3:4', rollIdx: 1, caption: '冷空气与暖阳光撞个满怀的公路补给站。', exif: '50MM · F/2.0 · ISO 400', isPick: false },
  { aspectClass: 'aspect-[16/10]', aspectLabel: '16:10', rollIdx: 2, caption: '灯火微醺的聚会餐桌，气氛永远在线。', exif: '35MM · F/1.8 · ISO 1600', isPick: false },
  { aspectClass: 'aspect-[4/5]', aspectLabel: '4:5', rollIdx: 2, caption: '摄影师红笔圈选：笑得最自在的一帧。', exif: '50MM · F/1.8 · ISO 320', isPick: true },
  { aspectClass: 'aspect-[4/3]', aspectLabel: '4:3', rollIdx: 0, caption: '城市漫步偶遇的一束晚霞切光。', exif: '35MM · F/2.8 · ISO 200', isPick: false },
  { aspectClass: 'aspect-[3/4]', aspectLabel: '3:4', rollIdx: 1, caption: '胶卷最后一格，留给 2027 年的新航线。', exif: '35MM · F/2.0 · ISO 400', isPick: false },
];

const FRIEND2_PLACEHOLDERS: PlaceholderSpec[] = [
  { aspectClass: 'aspect-[3/4]', aspectLabel: '3:4', rollIdx: 0, caption: '2025.09 东北公路初遇，一趟自驾收获最合拍的宝藏旅友。', exif: '35MM · F/2.0 · ISO 200', isPick: false },
  { aspectClass: 'aspect-[4/5]', aspectLabel: '4:5', rollIdx: 1, caption: '尼康长焦大炮架起瞬间：上海市观鸟大赛重在参与！', exif: '600MM · F/5.6 · ISO 800', isPick: true },
  { aspectClass: 'aspect-[4/3]', aspectLabel: '4:3', rollIdx: 2, caption: '海湾摩托车赛内场特权视角，免费近距离看赛车。', exif: '24-70MM · F/2.8 · ISO 400', isPick: false },
  { aspectClass: 'aspect-[16/10]', aspectLabel: '16:10', rollIdx: 0, caption: '彩云之南的山风与日光，故事伏笔从此悄悄埋下。', exif: '50MM · F/1.8 · ISO 100', isPick: false },
  { aspectClass: 'aspect-[3/4]', aspectLabel: '3:4', rollIdx: 1, caption: '线下尼康试镜抓拍：认认真真研究长焦参数。', exif: '400MM · F/4.5 · ISO 640', isPick: false },
  { aspectClass: 'aspect-[4/5]', aspectLabel: '4:5', rollIdx: 2, caption: '聚会绝对主场！干杯时灿烂到发光的山东 ENFJ。', exif: '50MM · F/1.8 · ISO 800', isPick: true },
  { aspectClass: 'aspect-[4/3]', aspectLabel: '4:3', rollIdx: 0, caption: '十月衢州重逢：旅友皮糖升级现充名场面。', exif: '35MM · F/2.0 · ISO 400', isPick: false },
  { aspectClass: 'aspect-[3/4]', aspectLabel: '3:4', rollIdx: 2, caption: '最仗义志愿者送出的车手亲签纪念照。', exif: '50MM · F/2.0 · ISO 320', isPick: false },
  { aspectClass: 'aspect-[16/10]', aspectLabel: '16:10', rollIdx: 1, caption: '湿地长焦守候半天，虽然没抱回奖杯但快乐拉满。', exif: '600MM · F/6.3 · ISO 800', isPick: false },
  { aspectClass: 'aspect-[4/5]', aspectLabel: '4:5', rollIdx: 0, caption: '主编红笔精选：东北与云南最灿烂的一帧笑脸。', exif: '85MM · F/1.8 · ISO 200', isPick: true },
  { aspectClass: 'aspect-[4/3]', aspectLabel: '4:3', rollIdx: 2, caption: '聚会狗粮直播现场，气氛永远不会冷场。', exif: '35MM · F/1.8 · ISO 1250', isPick: false },
  { aspectClass: 'aspect-[3/4]', aspectLabel: '3:4', rollIdx: 0, caption: '留白给 2027 广州邮轮补票的好风景！', exif: '35MM · F/2.0 · ISO 200', isPick: false },
];

export function loadWallPhotos(
  slug: string,
  config?: PhotoWallConfig
): { photos: WallPhotoItem[]; rolls: string[]; isDemoMode: boolean } {
  const defaultRolls =
    slug === 'friend2'
      ? ['全部', '东北与云南', '打鸟与尼康', '赛道与聚会']
      : ['全部', '日常出片', '东北自驾', '校园与聚会'];

  const rolls = config?.rolls?.length ? config.rolls : defaultRolls;
  const nonAllRolls = rolls.filter((r) => r !== '全部');
  const defaultRoll = config?.defaultRoll ?? nonAllRolls[0] ?? '日常出片';
  const overrides = config?.overrides ?? {};

  const modules = WALL_MODULE_MAP[slug] ?? friend1Modules;
  const entries = Object.entries(modules)
    .map(([filePath, url]) => {
      const filename = filePath.split('/').pop() ?? filePath;
      return { filename, url };
    })
    .sort((a, b) => naturalCollator.compare(a.filename, b.filename));

  if (entries.length === 0) {
    const specs =
      slug === 'friend2' ? FRIEND2_PLACEHOLDERS : FRIEND1_PLACEHOLDERS;
    const placeholders: WallPhotoItem[] = specs.map((spec, idx) => {
      const roll = nonAllRolls[spec.rollIdx % nonAllRolls.length] ?? defaultRoll;
      const frameCode = formatFrameCode(idx);
      return {
        id: `demo-${slug}-${idx + 1}`,
        filename: `${String(idx + 1).padStart(2, '0')}_${roll}.webp`,
        src: '',
        frameCode,
        roll,
        caption: spec.caption,
        exif: spec.exif,
        isPick: spec.isPick,
        isPlaceholder: true,
        aspectClass: spec.aspectClass,
        aspectLabel: spec.aspectLabel,
      };
    });

    return { photos: placeholders, rolls, isDemoMode: true };
  }

  const photos: WallPhotoItem[] = entries.map(({ filename, url }, idx) => {
    const stem = filename.replace(/\.[^.]+$/, '');
    const meta = overrides[filename] ?? overrides[stem];
    const roll = meta?.roll ?? inferRollFromFilename(filename, rolls, defaultRoll);
    const frameCode = meta?.frameCode ?? formatFrameCode(idx);
    const caption = meta?.caption ?? inferCaptionFromFilename(filename, roll);
    const exif = meta?.exif ?? `35MM · CONTACT FRAME ${frameCode}`;
    const isPick = meta?.isPick ?? inferIsPickFromFilename(filename);

    return {
      id: `wall-${slug}-${idx}-${filename}`,
      filename,
      src: url,
      frameCode,
      roll,
      caption,
      exif,
      isPick,
      isPlaceholder: false,
    };
  });

  return { photos, rolls, isDemoMode: false };
}
