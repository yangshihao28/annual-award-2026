import type { FriendProfile } from '../types/profile';

export const friend2Profile: FriendProfile = {
  slug: 'friend2',
  issueNumber: 'ISSUE NO.04',
  recipientName: 'TO: 李雅琪 · MISS YAQI',
  senderCredit: '翻出这一年的照片，给你攒了本小画册',
  bgmSrc: './assets/friend2/bgm.mp3?v=2',
  bgmTitle: 'Golden Roadtrip Groove',
  theme: {
    accentGold: '#D48A27',
    accentRed: '#C83E2B',
  },
  featureMode: 'nikon-viewfinder',
  columnMode: 'paddock-vip',
  cover: {
    image: './assets/friend2/cover.webp',
    subtitle: 'ENFJ 宝剑哥 · 爱笑也爱喝的山东朋友',
    archiveCode: 'YAQI-ARCHIVE · 2025—2026',
  },
  profile: {
    headline: '见面总爱笑，喝酒得论箱的山东 ENFJ',
    subhead:
      '算起来也就认识一年多，结果一起跑了东北、云南、衢州，还凑热闹报了个观鸟大赛。你是那种只要在场，气氛就不会冷下来的朋友。',
    firstImpression: {
      label: '01 · 尼康同门',
      tags: ['同门 Nikon', '一起去试长焦', '上海观鸟大赛选手', '说走就走的旅友'],
      summary:
        '陪你线下试长焦镜头的时候特别认真，转头又拉着大家冲去参加上海市观鸟大赛。奖虽然没拿着，但现在想起来还是觉得挺好玩。',
      image: './assets/friend2/profile-nikon.webp',
    },
    realSelf: {
      label: '02 · 仗义小太阳',
      tags: ['山东人论箱喝', '自带小太阳体质', '海湾最仗义志愿者', '和皮糖稳定发糖'],
      summary:
        '平时看着大大咧咧、见谁都笑，真有事的时候特别讲义气。把我顺手带进摩托车赛内场那次，我真记了好久。',
      image: './assets/friend2/profile-party.webp',
    },
    editorialNote:
      '注：出去玩有你在基本不用担心冷场，同门尼康搭子，还得是你。',
  },
  chronicle: [
    {
      id: 'yaqi-origin',
      dateCode: '2025.09',
      tag: '东北',
      title: '东北自驾初相识',
      story:
        '被共同朋友拉进同一辆车去东北自驾，本来只是凑个拼车局，没想到一路玩下来特别投缘，捡到个好朋友。',
      image: './assets/friend2/chronicle-01.webp',
      exif: '35MM · NORTHEAST 01',
    },
    {
      id: 'yaqi-yunnan',
      dateCode: '2026.SPRING',
      tag: '云南',
      title: '一起去云南',
      story:
        '一块飞去云南看了山也看了金沙江，路上认识了穿橙色衣服的皮糖——当时谁也没往别处想，只觉得这哥们人挺好的。',
      image: './assets/friend2/chronicle-02.webp',
      exif: '50MM · YUNNAN 02',
    },
    {
      id: 'yaqi-nikon',
      dateCode: '2026.MID',
      tag: 'NIKON',
      title: '试长焦 & 观鸟赛',
      story:
        '都是用尼康的，先陪你在线下试完打鸟长焦，从云南回来干脆组队报了上海市观鸟大赛。虽然重在参与，但四个人背着大炮往树林里一钻，确实挺有意思。',
      image: './assets/friend2/chronicle-03.webp',
      exif: '600MM · BIRDING 03',
    },
    {
      id: 'yaqi-quzhou',
      dateCode: '2026.10',
      tag: '反转',
      title: '衢州重逢与皮糖',
      story:
        '十月一块去衢州找皮糖玩，结果一转眼，云南路上穿橙色冲锋衣的旅友直接变成你男朋友了。从那以后，聚会就少不了看你们俩秀恩爱。',
      image: './assets/friend2/chronicle-04.webp',
      exif: '24MM · YUNNAN & QUZHOU',
      stampText: '剧情反转 · 狗粮预警',
    },
    {
      id: 'yaqi-paddock',
      dateCode: '2026.LATE',
      tag: '赛道',
      title: '海湾内场 & 邮轮',
      story:
        '你在海湾摩托车赛当志愿者，直接把我免费带进内场看车，临走还送了我车手亲签。后面广州坐邮轮没凑上一起去有点可惜，等明年找机会补上。',
      image: './assets/friend2/chronicle-05.webp',
      exif: '400MM · PADDOCK 05',
      stampText: '2027 邮轮补票 · 算数',
    },
  ],
  photoFeature: {
    keywordCn: '尼康同门与观鸟大赛',
    keywordEn: 'NIKON ARCHIVE · BIRDING & MORE',
    intro: '转一转下面的对焦环，帮这几张照片合上焦。',
    photos: [
      {
        id: 'nk1',
        frameCode: '01A',
        image: './assets/friend2/nikon-01.webp',
        caption:
          '四个人背着长焦去海湾森林参加上海市观鸟大赛。珍稀鸟没拍着几只，倒是把这股认真劲拍下来了。',
        exif: 'AF-C · 1/2000 · F/5.6 · ISO 800',
        location: '海湾森林 · 观鸟大赛',
        focusTarget: 78,
        focalLength: '600MM',
      },
      {
        id: 'nk2',
        frameCode: '02A',
        image: './assets/friend2/nikon-02.webp',
        caption:
          '在云南古城把镜头贴到你脸前面两厘米，换别人早躲开了，你还笑着凑过来配合。',
        exif: 'AF-C · 1/1000 · F/2.8 · ISO 400',
        location: '云南古城 · 贴脸对拍',
        focusTarget: 82,
        focalLength: '50MM',
      },
      {
        id: 'nk3',
        frameCode: '03A',
        image: './assets/friend2/nikon-03.webp',
        caption:
          '复古小店镜子前的抓拍——左边是穿橙色衣服的皮糖，右边是我，两台相机一块对着中间比耶的你。',
        exif: 'AF-C · 1/500 · F/2.8 · ISO 800',
        location: '复古小店 · 镜中合照',
        focusTarget: 74,
        focalLength: '35MM',
      },
      {
        id: 'nk4',
        frameCode: '04A',
        image: './assets/friend2/nikon-04.webp',
        caption:
          '靠你志愿者的便利混进海湾越野摩托内场拍的 19 号车手。1/2000s 刚好定住飞起来的泥点子，很值。',
        exif: 'AF-C · 1/2000 · F/5.6 · ISO 640',
        location: '海湾越野摩托赛内场',
        focusTarget: 85,
        focalLength: '400MM',
      },
    ],
  },
  photoWall: {
    rolls: ['全部', '东北与云南', '打鸟与尼康', '赛道与聚会'],
    defaultRoll: '东北与云南',
    overrides: {
      '01_东北与云南_白桦林阳光奔赴_pick': {
        roll: '东北与云南',
        caption: '东北金色白桦林的木栈道，挂着尼康相机张开双臂跑过来，这光照在你身上真好看。',
        exif: '50MM · F/2.0 · 东北白桦林',
        isPick: true,
      },
      '02_东北与云南_草原捧本办公名场面_pick': {
        roll: '东北与云南',
        caption: '呼伦贝尔草原上抱着笔记本电脑，后面两头奶牛盯着看，笑死。',
        exif: '35MM · F/2.8 · 呼伦贝尔',
        isPick: true,
      },
      '03_东北与云南_草垛小太阳宝剑哥': {
        roll: '东北与云南',
        caption: '爬上草垛冲着蓝天一抬手，活脱脱一个 ENFJ 宝剑哥本尊。',
        exif: '50MM · F/2.8 · 东北草垛',
      },
      '04_东北与云南_金沙江大拐弯打卡': {
        roll: '东北与云南',
        caption: '金沙江大拐弯观景台，墨镜一戴、手里拎着尼康，背后一整条大峡谷。',
        exif: '28MM · F/4.0 · 金沙江',
      },
      '05_东北与云南_缆车一口吃掉老鼠干_pick': {
        roll: '东北与云南',
        caption: '云南坐索道的时候，把嘉欣的「老鼠干」掏出来假装一口吃掉，眼睛都笑没了。',
        exif: '24MM · 云南索道',
        isPick: true,
      },
      '06_东北与云南_老鼠干联动自拍': {
        roll: '东北与云南',
        caption: '贴着镜头举嘉欣的老鼠干合影，云南这趟好歹把她也带出来遛了一圈。',
        exif: '24MM · 云南联动',
      },
      '07_打鸟与尼康_上海观鸟大赛大炮团_pick': {
        roll: '打鸟与尼康',
        caption: '海湾森林上海市观鸟大赛合照，四个人长焦挂满身，重在参与，气势没输。',
        exif: '35MM · F/4.0 · 海湾森林',
        isPick: true,
      },
      '08_打鸟与尼康_古城贴脸对拍实录': {
        roll: '打鸟与尼康',
        caption: '云南古城街头把镜头凑到两厘米对拍，看谁先憋不住笑。',
        exif: '50MM · F/2.0 · NIKON Z',
      },
      '09_打鸟与尼康_双机镜中同门合照': {
        roll: '打鸟与尼康',
        caption: '店里镜子前的三人照：左边橙色衣服是皮糖，右边是我，中间是你。',
        exif: '35MM · F/2.8 · 镜中合照',
      },
      '10_打鸟与尼康_衢州古街举机抓拍': {
        roll: '打鸟与尼康',
        caption: '衢州老街上举着尼康反拍过来，条纹衫配小红鞋挺利索。',
        exif: '85MM · F/2.0 · 衢州古街',
      },
      '11_赛道与聚会_海湾越野摩托飞跃_pick': {
        roll: '赛道与聚会',
        caption: '海湾越野摩托赛内场抓拍的 19 号车手，多亏了最仗义的志愿者带我进去。',
        exif: '400MM · 1/2000 · 海湾赛道',
        isPick: true,
      },
      '12_赛道与聚会_云南全员与皮糖同框_pick': {
        roll: '赛道与聚会',
        caption: '云南木栈道全员大合照！你手里举着嘉欣老鼠干，最右边穿橙色冲锋衣比耶的就是皮糖。',
        exif: '24MM · 云南合照 · 认准橙衣皮糖',
        isPick: true,
      },
      '13_东北与云南_草原移动工位特刊二创_pick': {
        roll: '东北与云南',
        caption: '【顺手做的二创 #01】把你草原捧电脑那张做成了杂志封面，两头奶牛负责监工。',
        exif: 'REMIX #01 · 草原工位',
        isPick: true,
      },
      '14_打鸟与尼康_宝剑哥小太阳能量卡二创_pick': {
        roll: '打鸟与尼康',
        caption: '【顺手做的二创 #02】给你草垛抬手那张 P 了把大宝剑和小太阳，ENFJ 宝剑哥认证。',
        exif: 'REMIX #02 · ENFJ 宝剑哥',
        isPick: true,
      },
      '15_赛道与聚会_云南老鼠干联名番外二创': {
        roll: '赛道与聚会',
        caption: '【顺手做的二创 #03】嘉欣老鼠干云南历险两格漫：前一秒乖巧合影，下一秒啊呜一口。',
        exif: 'REMIX #03 · 云南彩蛋',
      },
      '16_赛道与聚会_衢州街头逛吃买豆奶': {
        roll: '赛道与聚会',
        caption: '十月在衢州逛街，站在北方炒货门口挑一块钱一包的冰豆奶，很接地气。',
        exif: '50MM · F/2.0 · 衢州街头',
      },
    },
  },
  paddockColumn: {
    passTitle: 'BAY MOTORCYCLE RACE',
    passSubtitle: 'PADDOCK VIP PASS · VOLUNTEER PRIVILEGE',
    passVenue: '海湾摩托车赛 · 内场通行证',
    passDate: '2026 SEASON · ALL ACCESS',
    passCopy:
      '靠你当志愿者的便利免费混进内场近距离看赛车，临走还送了我一张车手亲签。这份仗义，我记着呢。',
    verifyLabel: '核验内场特权',
    stampTitle: '最仗义志愿者',
    stampSub: '亲签已收好',
    racerSignLabel: 'RIDER AUTOGRAPH',
    gatheringTag: '聚会小报 · 糖分偏高',
    gatheringTitle: '聚会发糖记录',
    gatheringCopy:
      '从十月衢州回来之后，每次聚会基本都能现场围观你和皮糖秀恩爱。虽然偶尔有点闪眼睛，但有你们在的局一直都挺热闹。',
    gatheringFootnote: '右图：你和穿橙色衣服的皮糖',
  },
  drinkAudit: {
    mode: 'bottomless',
    kicker: '2026 高频台词 · 「来喝一杯吗」',
    subKicker: 'SHANDONG CRATE MODE · 论箱算',
    headline: '喝酒这事，得论箱来',
    maxCapacityPercent: 100,
    stampText: '千杯不醉 · 论箱喝',
    stampSub: '∞ CRATES · 老板再搬两箱',
    warmFootnote:
      '你嘴上问的是「来喝一杯吗」，实际起步都得论箱算。新的一年，酒先备着，随时喊我。',
  },
  award: {
    titleMain: '2026 年度论箱喝酒冠军',
    titleSub: '兼尼康打鸟搭子 · 海湾内场带路人',
    portraitImage: './assets/friend2/award-portrait.webp',
    serialNo: 'NO. 2026-ENFJ-002',
    letterTitle: '给李雅琪：谢谢这一年的热闹和义气',
    letterBody: [
      '从 25 年秋天那趟东北自驾算起，认识你其实也就一年多，但一起折腾过的事还真不少。',
      '一起去云南、去衢州，陪你线下试长焦，还凑热闹去参加了上海市观鸟大赛。海湾摩托车赛那次，你直接把我带进内场看车，还送了我车手亲签，这种爽快和讲义气，我一直挺感激的。',
      '今年没能一起去广州坐邮轮是有点可惜，不过留个念想明年再约也不迟。看着你和皮糖从云南路上的旅友走到一起，每次聚会都热热闹闹的，真心替你高兴。',
      '2027 希望你还是这么爱笑、自在、不内耗，和皮糖好好的，出门总能赶上好天气。',
      '新的一年，还是那句——来喝一杯吗？',
    ],
    letterSign: '— 你的尼康同门，2026 年底',
  },
};
