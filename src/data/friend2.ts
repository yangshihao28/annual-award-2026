import type { FriendProfile } from '../types/profile';

export const friend2Profile: FriendProfile = {
  slug: 'friend2',
  issueNumber: 'ISSUE NO.04',
  recipientName: 'TO: 李雅琪 · MISS YAQI',
  senderCredit: '我为你整理的 2026 尼康同门年度特刊',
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
    subtitle: 'ENFJ 宝剑哥 · 小太阳年度特刊',
    archiveCode: 'YAQI-ARCHIVE · 2025—2026',
  },
  profile: {
    headline: '热情灿烂，宰相肚里都是酒的 ENFJ 宝剑哥',
    subhead:
      '认识你才一年多，一起刷过的副本密度却高得离谱——同门尼康、打鸟大赛、海湾赛道内场、千杯不醉，不愧是仗义满格的 ENFJ 宝剑哥 & 聚会小太阳！',
    firstImpression: {
      label: '01 · 硬核尼康拍档',
      tags: ['同门 Nikon', '线下硬核试长焦', '上海观鸟大赛选手', '说走就走的旅友'],
      summary:
        '从线下一起试长焦镜头的认真劲，到毫无包袱冲进上海市观鸟大赛，虽然没抱回奖杯，但这种说干就干的奇特经历大概只有你能陪我疯。',
      image: './assets/friend2/profile-nikon.webp',
    },
    realSelf: {
      label: '02 · 聚会绝对主场',
      tags: ['山东千杯不醉', '热情小太阳', '最仗义志愿者', '稳定发糖选手'],
      summary:
        '外表灿烂活泼，骨子里特别讲义气。不管是把我免费捞进赛车内场，还是每次聚会和皮糖把气氛炒热，有你在的地方永远不会冷场。',
      image: './assets/friend2/profile-party.webp',
    },
    editorialNote:
      'ARCHIVE NOTE: 别人出游靠攻略，你靠 ENFJ 宝剑哥仗义与小太阳气场——同门尼康 + 山东千杯不醉，含金量拉满！',
  },
  chronicle: [
    {
      id: 'yaqi-origin',
      dateCode: '2025.09',
      tag: 'ORIGIN',
      title: '东北自驾初相识',
      story:
        '被共同好友撮合进组，一趟东北公路自驾下来，真没想到收获了你这么一位玩得极好、合拍到离谱的宝藏朋友。',
      image: './assets/friend2/chronicle-01.webp',
      exif: '35MM · NORTHEAST 01',
    },
    {
      id: 'yaqi-yunnan',
      dateCode: '2026.SPRING',
      tag: 'YUNNAN',
      title: '彩云之南结伴行',
      story:
        '我们一起飞去云南看风景，顺便在旅途中认识了人超好的旅友皮糖——当时谁也没猜到后面还有那么甜的剧情伏笔。',
      image: './assets/friend2/chronicle-02.webp',
      exif: '50MM · YUNNAN 02',
    },
    {
      id: 'yaqi-nikon',
      dateCode: '2026.MID',
      tag: 'NIKON',
      title: '试长焦 & 观鸟赛',
      story:
        '同为尼康党，陪你去线下试完打鸟长焦，云南回来直接组队勇闯上海市观鸟大赛。虽然重在参与，但绝对是我今年最酷的荒诞高光！',
      image: './assets/friend2/chronicle-03.webp',
      exif: '600MM · BIRDING 03',
    },
    {
      id: 'yaqi-quzhou',
      dateCode: '2026.10',
      tag: 'PLOT TWIST',
      title: '衢州重逢提现充',
      story:
        '一起去衢州找皮糖玩，结果一转眼十月旅友直接升级成你的现任男友！从此我们每次聚会都多了一对固定秀恩爱组合。',
      image: './assets/friend2/chronicle-04.webp',
      exif: '50MM · QUZHOU 04',
      stampText: '剧情反转 · 狗粮预警',
    },
    {
      id: 'yaqi-paddock',
      dateCode: '2026.LATE',
      tag: 'PADDOCK',
      title: '海湾内场 & 邮轮',
      story:
        '靠你在海湾摩托车赛当志愿者把我免费带进内场参观，还顺手送了我车手亲签！虽然后面没能一起去广州坐邮轮有点遗憾，但好风景留给明年补上。',
      image: './assets/friend2/chronicle-05.webp',
      exif: '24-70MM · PADDOCK 05',
      stampText: '2027 邮轮待补票 · 长期有效',
    },
  ],
  photoFeature: {
    keywordCn: '尼康同门与上海市观鸟大赛',
    keywordEn: 'NIKON TELEPHOTO · BIRDING ARCHIVE',
    intro: '手拧下方对焦环，帮尼康大炮锁定焦点，重温我们的硬核打鸟与同门出片副本！',
    photos: [
      {
        id: 'nk1',
        frameCode: '01A',
        image: './assets/friend2/nikon-01.webp',
        caption:
          '背着尼康长焦大炮，四个人一本正经勇闯海湾森林上海市观鸟大赛——虽然没抱回奖杯，但全员装备拉满的画面绝对是今年最酷的荒诞高光！',
        exif: 'AF-C · 1/2000 · F/5.6 · ISO 800',
        location: 'SHANGHAI BIRDING CONTEST',
        focusTarget: 78,
        focalLength: '600MM',
      },
      {
        id: 'nk2',
        frameCode: '02A',
        image: './assets/friend2/nikon-02.webp',
        caption:
          '云南古城里直接把 Nikon Z 贴脸两厘米对拍——别人镜头前躲闪，你偏要笑着凑上来配合演出！',
        exif: 'AF-C · 1/1000 · F/2.8 · ISO 400',
        location: 'YUNNAN OLD TOWN · 贴脸对拍',
        focusTarget: 82,
        focalLength: '50MM',
      },
      {
        id: 'nk3',
        frameCode: '03A',
        image: './assets/friend2/nikon-03.webp',
        caption:
          '复古小店镜子前的双机夹击名场面：两台相机同时锁定 C 位比耶的你，同门尼康搭子的快乐谁懂！',
        exif: 'AF-C · 1/500 · F/2.8 · ISO 800',
        location: 'MIRROR SHOOT · 同门尼康',
        focusTarget: 74,
        focalLength: '35MM',
      },
      {
        id: 'nk4',
        frameCode: '04A',
        image: './assets/friend2/nikon-04.webp',
        caption:
          '托你志愿者的福免费混进海湾越野摩托内场，1/2000s 快门凝固 19 号车手腾空炸泥瞬间，这波出片太值了！',
        exif: 'AF-C · 1/2000 · F/5.6 · ISO 640',
        location: 'BAY MOTOCROSS · 内场追焦',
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
        caption: '东北金色白桦林木栈道：挂着尼康相机张开双臂奔向镜头，自带 ENFJ 小太阳柔光！',
        exif: '50MM · F/2.0 · AUTUMN BIRCH',
        isPick: true,
      },
      '02_东北与云南_草原捧本办公名场面_pick': {
        roll: '东北与云南',
        caption: '呼伦贝尔草原野生工位实录——身后两头奶牛监工，手捧笔记本气场拉满 200%！',
        exif: '35MM · F/2.8 · GRASSLAND OFFICE',
        isPick: true,
      },
      '03_东北与云南_草垛小太阳宝剑哥': {
        roll: '东北与云南',
        caption: '坐上草原草垛高举单臂敬蓝天，完美复刻 16 型人格里的 ENFJ 宝剑哥经典站姿！',
        exif: '50MM · F/2.8 · HAY BALE HERO',
      },
      '04_东北与云南_金沙江大拐弯打卡': {
        roll: '东北与云南',
        caption: '彩云之南金沙江大拐弯观景台：一手拎着尼康、墨镜一戴，整条大峡谷都是你的背景板。',
        exif: '28MM · F/4.0 · JINSHA RIVER',
      },
      '05_东北与云南_缆车一口吃掉老鼠干_pick': {
        roll: '东北与云南',
        caption: '云南高空索道名场面：把嘉欣的「老鼠干分身」带上山还假装啊呜一口炫掉，笑到眼睛都没了！',
        exif: '24MM · CABLE CAR · CROSSOVER',
        isPick: true,
      },
      '06_东北与云南_老鼠干联动自拍': {
        roll: '东北与云南',
        caption: '双刊梦幻联动彩蛋！贴脸举着嘉欣老鼠干合影，云南这一趟一个朋友也没落下。',
        exif: '24MM · YUNNAN · EASTER EGG',
      },
      '07_打鸟与尼康_上海观鸟大赛大炮团_pick': {
        roll: '打鸟与尼康',
        caption: '海湾森林上海市观鸟大赛官方留念！全员挂着长焦打鸟大炮，重在参与但气势绝对冠军级。',
        exif: '35MM · F/4.0 · SHANGHAI BIRDING',
        isPick: true,
      },
      '08_打鸟与尼康_古城贴脸对拍实录': {
        roll: '打鸟与尼康',
        caption: '云南古城街头 Nikon Z 贴脸两厘米对拍，看谁先笑场！',
        exif: '50MM · F/2.0 · NIKON Z',
      },
      '09_打鸟与尼康_双机镜中同门合照': {
        roll: '打鸟与尼康',
        caption: '复古小店镜子里的三人合照：左右两台相机夹击，C 位松弛感拉满。',
        exif: '35MM · F/2.8 · MIRROR ARCHIVE',
      },
      '10_打鸟与尼康_衢州古街举机抓拍': {
        roll: '打鸟与尼康',
        caption: '衢州古街上举起尼康黄肩带反拍镜头——小红鞋与条纹衫，标准的扫街摄影师模样。',
        exif: '85MM · F/2.0 · QUZHOU STREET',
      },
      '11_赛道与聚会_海湾越野摩托飞跃_pick': {
        roll: '赛道与聚会',
        caption: '海湾越野摩托赛内场视角：19 号车手红牛战车腾空炸泥，多亏了最仗义的志愿者带路！',
        exif: '400MM · 1/2000 · BAY MOTOCROSS',
        isPick: true,
      },
      '12_赛道与聚会_衢州街头糖分现场_pick': {
        roll: '赛道与聚会',
        caption: '2026.10 衢州剧情大反转实拍！北方炒货与一块钱豆奶摊前，你和皮糖的糖分已经悄悄超标。',
        exif: '50MM · F/2.0 · QUZHOU SWEET',
        isPick: true,
      },
      '13_东北与云南_草原移动工位特刊二创_pick': {
        roll: '东北与云南',
        caption: '【编辑部二创 #01】POPEYE 草原移动工位特刊封面：Wi-Fi 0 格，但奶牛甲方已上线监工！',
        exif: 'REMIX #01 · GRASSLAND PRO',
        isPick: true,
      },
      '14_打鸟与尼康_宝剑哥小太阳能量卡二创_pick': {
        roll: '打鸟与尼康',
        caption: '【编辑部二创 #02】SSR 级 ENFJ 宝剑哥 × 小太阳能量收藏卡：草垛举剑，聚会永不冷场！',
        exif: 'REMIX #02 · ENFJ SSR CARD',
        isPick: true,
      },
      '15_赛道与聚会_云南老鼠干联名番外二创': {
        roll: '赛道与聚会',
        caption: '【编辑部二创 #03】ISSUE 03 × ISSUE 04 梦幻联动双格漫：前一秒乖巧合影，下一秒啊呜炫掉！',
        exif: 'REMIX #03 · CROSSOVER STRIP',
      },
    },
  },
  paddockColumn: {
    passTitle: 'BAY MOTORCYCLE RACE',
    passSubtitle: 'PADDOCK VIP PASS · VOLUNTEER PRIVILEGE',
    passVenue: '海湾摩托车赛 · 内场维修区通行证',
    passDate: '2026 SEASON · ALL ACCESS',
    passCopy:
      '靠你当志愿者的超强特权把我免费混进赛事内场近距离看车，临走还直接喜提车手亲签——这份仗义含金量直接封神！',
    verifyLabel: '核验内场特权',
    stampTitle: '最仗义志愿者',
    stampSub: '亲签已珍藏',
    racerSignLabel: 'OFFICIAL RIDER AUTOGRAPH',
    gatheringTag: 'GATHERING REPORT · 糖分超标预警',
    gatheringTitle: '聚会狗粮实时观察栏',
    gatheringCopy:
      '2026.10 衢州剧情大反转后，每次聚会我都能稳定收看你和皮糖的秀恩爱直播——虽然闪瞎眼，但有你们在的局永远最热闹！',
    gatheringFootnote: 'SWEETNESS LEVEL: 999% · 祝你们一直甜下去',
  },
  drinkAudit: {
    mode: 'bottomless',
    kicker: 'KEYWORD OF 2026 · 「来喝一杯吗」',
    subKicker: 'GRAGAS MODE · SHANDONG EDITION',
    headline: '山东 ENFJ 酒桌战力实测',
    maxCapacityPercent: 100,
    stampText: '千杯不醉 · 宰相肚里都是酒',
    stampSub: 'OVERFLOW · ∞% CAPACITY',
    warmFootnote:
      '来喝一杯吗？—— 敬你永远滚烫的 ENFJ 能量，也敬 2026 每一场有你在的热闹相聚！',
  },
  award: {
    titleMain: '2026 年度千杯不醉酒神',
    titleSub: '& 尼康打鸟战友 · 海湾内场首席引路人',
    portraitImage: './assets/friend2/award-portrait.webp',
    serialNo: 'NO. 2026-ENFJ-002',
    letterTitle: '致李雅琪：敬 2026 的热闹与义气',
    letterBody: [
      '从 25 年秋天那趟东北自驾算起，认识你这一年多的密度实在高得离谱。',
      '一起走过云南、去过衢州、线下试过长焦，还在上海观鸟大赛里重在参与了一把；也谢谢你在海湾摩托车赛直接把我带进内场、送我车手亲签，你这种爽快和仗义，我一直记在心里。',
      '虽然今年没能一起搭上广州的邮轮稍微有点遗憾，但看着你和皮糖一路从旅友走到一起，每次聚会看你们热热闹闹秀恩爱，其实打心底替你开心。',
      '2027 祝你永远像现在一样灿烂、自在、千杯不醉，和皮糖甜甜蜜蜜，快门里装满好风景。',
      '新的一年——来喝一杯吗？',
    ],
    letterSign: '— 你的尼康同门兼东北旅友 · 2026 岁末',
  },
};
