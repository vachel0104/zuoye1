import {
  ExportFrameId,
  FacePersonId,
  GroupBeautyMode,
  OnboardingStyleId,
  PhotoPreset,
} from '../types/prototype';

export const ASSETS = {
  statusBar: {
    signal: '/assets/s63/7dce7.svg',
    wifi: '/assets/s63/f76a8.svg',
    battery: '/assets/s63/f4676.svg',
  },
  onboarding: {
    naturalImg: '/assets/s63/cc9c2.png',
    mensImg: '/assets/s63/c50a5.png',
    beginnerImg: '/assets/s63/bad33.png',
    checkSvg: '/assets/s63/40d2c.svg',
  },
  home: {
    heroPortrait: '/assets/s64/7c40e.png',
    tplXiaohongshu: '/assets/s64/2d77b.png',
    tplIns: '/assets/s64/1b1c2.png',
    tplDaily: '/assets/s64/29bfb.png',
    tplMagazine: '/assets/s64/f0aef.png',
    settingsSvg: '/assets/s64/2b040.svg',
    cameraSvg: '/assets/s64/40698.svg',
    aiSparkleSvg: '/assets/s64/22c49.svg',
    mensSunSvg: '/assets/s64/d6165.svg',
    slidersSvg: '/assets/s64/90764.svg',
    shutterRingSvg: '/assets/s64/f3ca5.svg',
    groupUsersSvg: '/assets/s64/2412b.svg',
    chevronRightSvg: '/assets/s64/53cac.svg',
    tabHomeActive: '/assets/s64/76435.svg',
    tabRecipe: '/assets/s64/38fba.svg',
    tabAlbum: '/assets/s64/5832d.svg',
    tabProfile: '/assets/s64/89e9c.svg',
  },
  capture: {
    portrait: '/assets/s65/96cc2.png',
    albumThumb: '/assets/s65/8b776.png',
    flashSvg: '/assets/s65/b4c5b.svg',
    aiSparkleSvg: '/assets/s65/22c49.svg',
    chevronDownSvg: '/assets/s65/6546e.svg',
    flipCameraSvg: '/assets/s65/d9f08.svg',
    compareSvg: '/assets/s65/0ca90.svg',
  },
  lightRetouch: {
    afterImg: '/assets/s66/24abe.png',
    beforeImg: '/assets/s66/8ae65.png',
    backSvg: '/assets/s66/6db8a.svg',
    resetSvg: '/assets/s66/b7324.svg',
    splitDragSvg: '/assets/s66/0af10.svg',
    skinTextureSvg: '/assets/s66/4203e.svg',
    brightenSvg: '/assets/s66/df8e7.svg',
    deoilSvg: '/assets/s66/25351.svg',
    contourSvg: '/assets/s66/0c618.svg',
  },
  proRetouch: {
    portrait: '/assets/s74/85dd6.png',
    loupeAfter: '/assets/s74/410e7.png',
    backSvg: '/assets/s74/6db8a.svg',
    poreSvg: '/assets/s74/3f7f5.svg',
    evenToneSvg: '/assets/s74/33a2a.svg',
    blemishSvg: '/assets/s74/6e94f.svg',
    glowSvg: '/assets/s74/0a2f0.svg',
    saveRecipeSvg: '/assets/s74/26340.svg',
  },
  mensRetouch: {
    portrait: '/assets/s72/48ab4.png',
    backSvg: '/assets/s72/6db8a.svg',
    compareSvg: '/assets/s72/8287e.svg',
    brightenSvg: '/assets/s72/9d24d.svg',
    deoilSvg: '/assets/s72/25351.svg',
    darkCircleSvg: '/assets/s72/979a9.svg',
    textureSvg: '/assets/s72/07d04.svg',
  },
  beginner: {
    portrait: '/assets/s75/6721e.png',
    albumThumb: '/assets/s75/513f7.png',
    flashSvg: '/assets/s75/b4c5b.svg',
    flipSvg: '/assets/s75/d9f08.svg',
    wechatSvg: '/assets/s75/60219.svg',
  },
  groupRetouch: {
    portrait: '/assets/s73/e637d.png',
    avatarMan: '/assets/s73/9fdee.png',
    avatarWoman: '/assets/s73/0c939.png',
    avatarChild: '/assets/s73/d9168.png',
    backSvg: '/assets/s73/6db8a.svg',
    compareSvg: '/assets/s73/8287e.svg',
  },
  templateShare: {
    portrait: '/assets/s76/09fab.png',
    backSvg: '/assets/s76/6db8a.svg',
    xhsSvg: '/assets/s76/c199f.svg',
    momentsSvg: '/assets/s76/dd895.svg',
    insSvg: '/assets/s76/0ed5f.svg',
    saveSvg: '/assets/s76/036a3.svg',
  },
  exportPage: {
    portrait: '/assets/s69/15f84.png',
    thumbXhs: '/assets/s69/ad8bf.png',
    thumbIns: '/assets/s69/bf389.png',
    thumbFilm: '/assets/s69/62261.png',
    backSvg: '/assets/s69/6db8a.svg',
    savedCheckSvg: '/assets/s69/34f96.svg',
    homeSvg: '/assets/s69/d4f36.svg',
    xhsSvg: '/assets/s69/31232.svg',
    momentsSvg: '/assets/s69/440bb.svg',
    wechatSvg: '/assets/s69/c55ed.svg',
    insSvg: '/assets/s69/549cd.svg',
    moreSvg: '/assets/s69/786ce.svg',
  },
  recipes: {
    card1: '/assets/s67/b2b42.png',
    card2: '/assets/s67/6114c.png',
    card3: '/assets/s67/145ff.png',
    card4: '/assets/s67/8c07b.png',
    tabHome: '/assets/s67/2d873.svg',
    tabRecipeActive: '/assets/s67/52ff1.svg',
    tabAlbum: '/assets/s67/5832d.svg',
    tabProfile: '/assets/s67/89e9c.svg',
    searchSvg: '/assets/s67/ab50f.svg',
    cameraActiveSvg: '/assets/s67/38d23.svg',
    cameraMutedSvg: '/assets/s67/5ba08.svg',
  },
  album: {
    photos: [
      '/assets/s68/0a9a1.png',
      '/assets/s68/7246d.png',
      '/assets/s68/13c4c.png',
      '/assets/s68/9d87e.png',
      '/assets/s68/24a2e.png',
      '/assets/s68/29d26.png',
      '/assets/s68/fb661.png',
      '/assets/s68/6fd08.png',
      '/assets/s68/5053a.png',
    ],
    tabHome: '/assets/s68/2d873.svg',
    tabRecipe: '/assets/s68/38fba.svg',
    tabAlbumActive: '/assets/s68/d2661.svg',
    tabProfile: '/assets/s68/89e9c.svg',
    sparkleDarkSvg: '/assets/s68/8c32c.svg',
    shareSvg: '/assets/s68/5d34f.svg',
    searchSvg: '/assets/s68/ab50f.svg',
    checkDarkSvg: '/assets/s68/78dda.svg',
    layersBadgeSvg: '/assets/s68/bd8b6.svg',
  },
  pro: {
    heroPortrait: '/assets/s77/d0aee.png',
    splitDragSvg: '/assets/s77/0af10.svg',
    closeSvg: '/assets/s77/0c5dd.svg',
    skinSvg: '/assets/s77/4203e.svg',
    sparkleSvg: '/assets/s77/83c7d.svg',
    exportSvg: '/assets/s77/f9061.svg',
  },
};

export interface OnboardingOption {
  id: OnboardingStyleId;
  title: string;
  subtitle: string;
  image: string;
}

export const ONBOARDING_OPTIONS: OnboardingOption[] = [
  {
    id: 'natural',
    title: '自然原生',
    subtitle: '保留真实毛孔与肤质，告别假白磨皮',
    image: ASSETS.onboarding.naturalImg,
  },
  {
    id: 'mens',
    title: '男士清爽',
    subtitle: '去油光自然提亮，拒绝妆感与女性化',
    image: ASSETS.onboarding.mensImg,
  },
  {
    id: 'beginner',
    title: '极简一键拍',
    subtitle: '隐藏复杂参数，打开即拍自动好看',
    image: ASSETS.onboarding.beginnerImg,
  },
];

export interface ScenePreset {
  id: string;
  label: string;
  pillText: string;
  subtitle: string;
  textureDefault: number;
  filterCss: string;
  recommendedFor: string;
}

export const SCENE_PRESETS: ScenePreset[] = [
  {
    id: 'commute',
    label: '自然光 · 通勤模式',
    pillText: '已识别：自然光 · 通勤模式',
    subtitle: '保留真实肌理与日常通透气色',
    textureDefault: 68,
    filterCss: 'contrast(1.02) brightness(1.03) saturate(1.04)',
    recommendedFor: '日常街拍 / 窗边自然光',
  },
  {
    id: 'date',
    label: '约会 · 柔光氛围',
    pillText: '已识别：约会 · 柔光氛围',
    subtitle: '暖调微柔焦，保留眼神高光与唇色质感',
    textureDefault: 74,
    filterCss: 'contrast(0.99) brightness(1.06) saturate(1.08) sepia(0.08)',
    recommendedFor: '咖啡馆 / 傍晚暖灯',
  },
  {
    id: 'party',
    label: '聚会 · 夜间补光',
    pillText: '已识别：聚会 · 夜间补光',
    subtitle: '抑制暗光噪点并均匀面部高光反差',
    textureDefault: 62,
    filterCss: 'contrast(1.05) brightness(1.09) saturate(1.03)',
    recommendedFor: '室内餐厅 / 夜景霓虹',
  },
  {
    id: 'outdoor',
    label: '户外 · 逆光通透',
    pillText: '已识别：户外 · 逆光通透',
    subtitle: '提亮面部阴影同时保留发丝轮廓光',
    textureDefault: 72,
    filterCss: 'contrast(1.03) brightness(1.07) saturate(1.06)',
    recommendedFor: '公园树荫 / 晴天逆光',
  },
];

export interface RecipeItem {
  id: string;
  title: string;
  author: string;
  category: string;
  isPro?: boolean;
  image: string;
  targetRoute: 'light-retouch' | 'mens-retouch' | 'pro-retouch' | 'capture';
}

export const COMMUNITY_RECIPES: RecipeItem[] = [
  {
    id: 'breath',
    title: '清透呼吸感',
    author: '@LinStudio',
    category: '原生肌理',
    isPro: true,
    image: ASSETS.recipes.card1,
    targetRoute: 'light-retouch',
  },
  {
    id: 'deoil',
    title: '干净去油光',
    author: '@阿杰摄影',
    category: '男士清爽',
    isPro: false,
    image: ASSETS.recipes.card2,
    targetRoute: 'mens-retouch',
  },
  {
    id: 'dewy',
    title: '原生水光肌',
    author: '@雯姐日常',
    category: '原生肌理',
    isPro: false,
    image: ASSETS.recipes.card3,
    targetRoute: 'pro-retouch',
  },
  {
    id: 'fuji',
    title: '富士原生感',
    author: '@FilmLab',
    category: '日杂胶片',
    isPro: true,
    image: ASSETS.recipes.card4,
    targetRoute: 'capture',
  },
];

export interface AlbumPhoto {
  id: string;
  src: string;
  hasOriginal: boolean;
  isPortrait: boolean;
  defaultSelected?: boolean;
  defaultFrame: ExportFrameId;
  label: string;
}

export const ALBUM_PHOTOS: AlbumPhoto[] = [
  { id: 'p1', src: ASSETS.album.photos[0], hasOriginal: true, isPortrait: true, defaultSelected: true, defaultFrame: 'editorial', label: '自然光通勤人像' },
  { id: 'p2', src: ASSETS.album.photos[1], hasOriginal: true, isPortrait: true, defaultSelected: true, defaultFrame: 'minimal', label: '咖啡馆自拍' },
  { id: 'p3', src: ASSETS.album.photos[2], hasOriginal: true, isPortrait: true, defaultFrame: 'editorial', label: '户外氛围人像' },
  { id: 'p4', src: ASSETS.album.photos[3], hasOriginal: true, isPortrait: true, defaultSelected: true, defaultFrame: 'film', label: '亲子户外合照' },
  { id: 'p5', src: ASSETS.album.photos[4], hasOriginal: true, isPortrait: true, defaultFrame: 'minimal', label: '职场男士人像' },
  { id: 'p6', src: ASSETS.album.photos[5], hasOriginal: false, isPortrait: true, defaultFrame: 'none', label: '原生直出人像' },
  { id: 'p7', src: ASSETS.album.photos[6], hasOriginal: true, isPortrait: true, defaultFrame: 'minimal', label: '棚拍精修人像' },
  { id: 'p8', src: ASSETS.album.photos[7], hasOriginal: true, isPortrait: true, defaultFrame: 'film', label: '胶片人像成片' },
  { id: 'p9', src: ASSETS.album.photos[8], hasOriginal: false, isPortrait: false, defaultFrame: 'editorial', label: '自然光日常' },
];

export const PHOTO_FRAME_MAP: Record<string, ExportFrameId> = {
  [ASSETS.capture.portrait]: 'editorial',
  [ASSETS.lightRetouch.afterImg]: 'editorial',
  [ASSETS.mensRetouch.portrait]: 'minimal',
  [ASSETS.beginner.portrait]: 'film',
  [ASSETS.groupRetouch.portrait]: 'editorial',
  [ASSETS.proRetouch.portrait]: 'minimal',
  [ASSETS.templateShare.portrait]: 'editorial',
  [ASSETS.home.tplXiaohongshu]: 'editorial',
  [ASSETS.home.tplIns]: 'minimal',
  [ASSETS.home.tplDaily]: 'editorial',
  [ASSETS.home.tplMagazine]: 'film',
  [ASSETS.recipes.card1]: 'editorial',
  [ASSETS.recipes.card2]: 'minimal',
  [ASSETS.recipes.card3]: 'minimal',
  [ASSETS.recipes.card4]: 'film',
  ...Object.fromEntries(ALBUM_PHOTOS.map((p) => [p.src, p.defaultFrame])),
};

export function getDefaultFrameForPhoto(photoUrl: string): ExportFrameId {
  return PHOTO_FRAME_MAP[photoUrl] ?? 'editorial';
}

export const EXPORT_PRESET_PHOTOS: PhotoPreset[] = [
  { id: 'street', url: ASSETS.capture.portrait, label: '街拍日常', defaultFrame: 'editorial' },
  { id: 'mens', url: ASSETS.mensRetouch.portrait, label: '职场男士', defaultFrame: 'minimal' },
  { id: 'family', url: ASSETS.beginner.portrait, label: '逆光亲子', defaultFrame: 'film' },
  { id: 'raw', url: ALBUM_PHOTOS[5].src, label: '原生直出', defaultFrame: 'none' },
  { id: 'group', url: ASSETS.groupRetouch.portrait, label: '多人合照', defaultFrame: 'editorial' },
];

export interface FaceConfig {
  id: FacePersonId;
  name: string;
  avatar: string;
  defaultMode: GroupBeautyMode;
  defaultIntensity: number;
  // Exact normalized placement matching Figma 1:989
  boxStyle: {
    top: string;
    left: string;
    width: number;
    height: number;
  };
}

export const GROUP_FACES: FaceConfig[] = [
  {
    id: 'man',
    name: '男士',
    avatar: ASSETS.groupRetouch.avatarMan,
    defaultMode: '男士自然',
    defaultIntensity: 25,
    boxStyle: { top: '22.5%', left: '25%', width: 64, height: 72 },
  },
  {
    id: 'woman',
    name: '女士',
    avatar: ASSETS.groupRetouch.avatarWoman,
    defaultMode: '原生肌理',
    defaultIntensity: 60,
    boxStyle: { top: '34.2%', left: '63.2%', width: 60, height: 68 },
  },
  {
    id: 'child',
    name: '小朋友',
    avatar: ASSETS.groupRetouch.avatarChild,
    defaultMode: '仅提亮',
    defaultIntensity: 35,
    boxStyle: { top: '53.5%', left: '43%', width: 56, height: 64 },
  },
];
