export interface TimelineNode {
  id: string;
  dateCode: string;
  tag: string;
  title: string;
  story: string;
  image: string;
  exif: string;
  stampText?: string;
}

export interface PhotoCardItem {
  id: string;
  frameCode: string;
  image: string;
  caption: string;
  exif: string;
  location: string;
  focusTarget?: number; // 0-100 ideal focus ring position for NikonViewfinderScreen
  focalLength?: string; // e.g. "600MM"
}

export interface GptMessage {
  id: string;
  sender: 'friend' | 'editor';
  time: string;
  text: string;
}

export interface PaddockColumnConfig {
  passTitle: string;
  passSubtitle: string;
  passVenue: string;
  passDate: string;
  passCopy: string;
  verifyLabel: string;
  stampTitle: string;
  stampSub: string;
  racerSignLabel: string;
  gatheringTag: string;
  gatheringTitle: string;
  gatheringCopy: string;
  gatheringFootnote: string;
}

export interface WallPhotoOverride {
  roll?: string;
  caption?: string;
  exif?: string;
  isPick?: boolean;
  frameCode?: string;
}

export interface PhotoWallConfig {
  rolls: string[];
  defaultRoll?: string;
  overrides?: Record<string, WallPhotoOverride>;
}

export interface FriendTheme {
  accentGold: string;
  accentRed?: string;
}

export interface FriendProfile {
  slug: string;
  issueNumber: string;
  recipientName: string;
  senderCredit: string;
  bgmSrc: string;
  bgmTitle?: string;
  theme?: FriendTheme;
  featureMode?: 'photo-stack' | 'nikon-viewfinder';
  columnMode?: 'gpt-chat' | 'paddock-vip';
  cover: {
    image: string;
    subtitle: string;
    archiveCode: string;
  };
  profile: {
    headline: string;
    subhead: string;
    firstImpression: {
      label: string;
      tags: string[];
      summary: string;
      image?: string;
    };
    realSelf: {
      label: string;
      tags: string[];
      summary: string;
      image?: string;
    };
    editorialNote: string;
  };
  chronicle: TimelineNode[];
  photoFeature: {
    keywordCn: string;
    keywordEn: string;
    intro: string;
    photos: PhotoCardItem[];
  };
  photoWall?: PhotoWallConfig;
  gptColumn?: {
    columnTitle: string;
    avatarImage?: string;
    messages: GptMessage[];
    stampTitle: string;
    stampSub: string;
  };
  paddockColumn?: PaddockColumnConfig;
  drinkAudit: {
    mode: 'lightweight' | 'bottomless';
    kicker?: string;
    subKicker?: string;
    headline: string;
    maxCapacityPercent: number;
    stampText: string;
    stampSub?: string;
    warmFootnote: string;
    koStickerImage?: string;
  };
  award: {
    titleMain: string;
    titleSub: string;
    portraitImage: string;
    serialNo: string;
    letterTitle: string;
    letterBody: string[];
    letterSign: string;
  };
}
