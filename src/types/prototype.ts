export type TabId = 'home' | 'recipes' | 'album' | 'profile';

export type StackRoute =
  | { id: 'capture'; openSceneDrawer?: boolean; sceneName?: string }
  | { id: 'light-retouch' }
  | { id: 'pro-retouch' }
  | { id: 'mens-retouch' }
  | { id: 'beginner-capture' }
  | { id: 'group-retouch' }
  | { id: 'template-share'; initialTemplate?: string }
  | { id: 'export'; sourceRoute?: string }
  | { id: 'pro' };

export type OnboardingStyleId = 'natural' | 'mens' | 'beginner';

export type FacePersonId = 'man' | 'woman' | 'child';

export type GroupBeautyMode = '男士自然' | '原生肌理' | '仅提亮' | '原图不修';

export type ExportFrameId =
  | 'none'
  | 'editorial'
  | 'minimal'
  | 'film'
  | 'polaroid'
  | 'glass'
  | 'leica';

export interface PhotoPreset {
  id?: string;
  url: string;
  original?: string;
  label?: string;
  defaultFrame: ExportFrameId;
}

export interface FeedbackModalState {
  open: boolean;
  title: string;
  description: string;
}
