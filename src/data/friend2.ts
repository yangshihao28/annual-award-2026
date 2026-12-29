import type { FriendProfile } from '../types/profile';

/**
 * 第二位朋友的年度特刊配置模板
 * 访问方式：在 URL 末尾加上 #/friend2 即可预览。
 * 只需替换下方文案与 public/assets/friend2/、src/assets/friend2/wall/ 中的素材即可零成本生成第二份特刊。
 */
export const friend2Profile: FriendProfile = {
  slug: 'friend2',
  issueNumber: 'ISSUE NO.04',
  recipientName: 'TO: 年度特别嘉宾（待改名）',
  senderCredit: 'PHOTOGRAPHED & EDITED BY YOUR FRIEND',
  bgmSrc: './assets/friend2/bgm.mp3',
  cover: {
    image: './assets/friend2/cover.webp',
    subtitle: 'SPECIAL COLLECTOR EDITION',
    archiveCode: 'ARCHIVE-02 · 2024—2026',
  },
  profile: {
    headline: '第二位朋友的年度人物侧写标题',
    subhead: '在这里填写关于第二位朋友的一句话编辑部导语。',
    firstImpression: {
      label: '01 · 陌生人初印象',
      tags: ['标签一', '标签二', '标签三', '标签四'],
      summary: '在这里填写对这位朋友的第一眼初印象短评。',
    },
    realSelf: {
      label: '02 · 熟人眼中的真相',
      tags: ['反差标签一', '反差标签二', '反差标签三', '反差标签四'],
      summary: '在这里填写熟悉之后最真实、最有魅力的一面。',
    },
    editorialNote: 'ARCHIVE NOTE: 岁末归档，友情长期有效。',
  },
  chronicle: [
    {
      id: 'f2-n1',
      dateCode: '2024.09',
      tag: 'ORIGIN',
      title: '初识时刻',
      story: '写下你们第一次产生交集的故事片段。',
      image: './assets/friend2/chronicle-01.webp',
      exif: '35MM · ARCHIVE 01',
    },
    {
      id: 'f2-n2',
      dateCode: '2025.SUMMER',
      tag: 'MEMORY',
      title: '难忘同行',
      story: '写下一起度过的某次难忘出行或深夜长谈。',
      image: './assets/friend2/chronicle-02.webp',
      exif: '28MM · ARCHIVE 02',
    },
    {
      id: 'f2-n3',
      dateCode: '2026.SPRING',
      tag: 'PROMISE',
      title: '待续约定',
      story: '写下尚未兑现、留给 2027 年一起完成的小心愿。',
      image: './assets/friend2/chronicle-03.webp',
      exif: '50MM · ARCHIVE 03',
      stampText: '2027 兑现券 · 长期有效',
    },
    {
      id: 'f2-n4',
      dateCode: '2026.12',
      tag: 'HIGHLIGHT',
      title: '年度高光',
      story: '写下 2026 年最想感谢对方的一件事。',
      image: './assets/friend2/chronicle-04.webp',
      exif: '35MM · ARCHIVE 04',
    },
  ],
  photoFeature: {
    keywordCn: '定格',
    keywordEn: 'FRAME BY FRAME',
    intro: '全年高光瞬间精选画堆。',
    photos: [
      {
        id: 'f2-p1',
        frameCode: '01A',
        image: './assets/friend2/stack-01.webp',
        caption: '精选相卡 01 备注文字。',
        exif: '50MM · F/1.8 · 1/250S · ISO 400',
        location: 'ARCHIVE · 2026',
      },
      {
        id: 'f2-p2',
        frameCode: '02A',
        image: './assets/friend2/stack-02.webp',
        caption: '精选相卡 02 备注文字。',
        exif: '35MM · F/2.0 · 1/500S · ISO 200',
        location: 'ARCHIVE · 2026',
      },
      {
        id: 'f2-p3',
        frameCode: '03A',
        image: './assets/friend2/stack-03.webp',
        caption: '精选相卡 03 备注文字。',
        exif: '85MM · F/1.4 · 1/320S · ISO 160',
        location: 'ARCHIVE · 2026',
      },
      {
        id: 'f2-p4',
        frameCode: '04A',
        image: './assets/friend2/stack-04.webp',
        caption: '精选相卡 04 备注文字。',
        exif: '35MM · F/2.8 · 1/400S · ISO 400',
        location: 'ARCHIVE · 2026',
      },
      {
        id: 'f2-p5',
        frameCode: '05A',
        image: './assets/friend2/stack-05.webp',
        caption: '精选相卡 05 备注文字。',
        exif: '50MM · F/1.8 · 1/160S · ISO 800',
        location: 'ARCHIVE · 2026',
      },
    ],
  },
  photoWall: {
    rolls: ['全部', '日常出片', '旅途记录', '聚会瞬间'],
    defaultRoll: '日常出片',
    overrides: {},
  },
  gptColumn: {
    columnTitle: '年度最高频对话摘录',
    messages: [
      { id: 'f2-m1', sender: 'friend', time: '12:30', text: '高频对话 01 示例文案。' },
      { id: 'f2-m2', sender: 'friend', time: '18:45', text: '高频对话 02 示例文案。' },
      { id: 'f2-m3', sender: 'friend', time: '22:10', text: '高频对话 03 示例文案。' },
      { id: 'f2-m4', sender: 'editor', time: '22:11', text: '编辑部回执：2027 继续保持高频率联系。' },
    ],
    stampTitle: '年度高频 TOP 1',
    stampSub: '2027 持续在线',
  },
  drinkAudit: {
    headline: '酒桌战力实测报告',
    maxCapacityPercent: 15,
    stampText: '战力清零 · 瞬间趴菜',
    warmFootnote: '无论喝不喝酒，只要你在场，聚会永远最轻松愉快。',
  },
  award: {
    titleMain: '2026 年度特别荣誉奖',
    titleSub: '& 最佳同行搭子',
    portraitImage: './assets/friend2/award-portrait.webp',
    serialNo: 'NO. 2026-ARCHIVE-002',
    letterTitle: '致 2027 年的你',
    letterBody: [
      '在这里写下给第二位朋友的新年长信第一段。',
      '愿我们在 2027 年继续一起去看更大的世界，拍更多值得反复翻看的照片。',
    ],
    letterSign: '— YOUR FRIEND · 2026.12',
  },
};
