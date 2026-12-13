# BeautyCam · 原生质感交互原型

基于 **React 18 + TypeScript + Tailwind CSS v4 + Framer Motion** 构建的 iPhone Pro（393×852px）高保真移动端交互原型。

## 核心亮点

- **单次引导路由状态**：首次启动偏好引导页仅展示一次，进入 Home Hub 后任意返回/Tab 切换均不再退回引导页。
- **原生 iOS 物理弹簧转场**：层级页面推入/退出、底部毛玻璃 Tab Bar 交叉淡入、AI 情境半屏抽屉拖拽关闭。
- **高精度可交互微动效**：
  - 原图对比按压与左右分屏对比滑块
  - 精密刻度尺实时数值调参滑块
  - 多人合照人脸框/头像联动「分人美颜」
  - 智能相册 3 列网格多选与批量操作悬浮栏
  - 导出页 7 套动态边框图层（无边框 / 小红书质感 / Ins 极简留白 / 胶片边框 / 拍立得经典 / 毛玻璃氛围 / 专业参数框），支持底色黑白反转、点击切换水印状态、主图左右轻滑切框与缩略图自动居中对齐

## 本地运行

`ash
npm install
npm run dev
`

## 生产构建

`ash
npm run build
`

## 通过 GitHub Desktop 发布

1. 打开 **GitHub Desktop**，选择 **File → Add Local Repository...**。
2. 选择当前文件夹后点击确认，即可在顶部点击 **Publish repository** 一键发布到 GitHub。