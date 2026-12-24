# Shidan 插件项目模板

这是一个独立的 React + TypeScript + Vite 插件项目。`src/` 是源码，`dist/` 是 Shidan 可导入产物。开发者可以更换 UI 框架，只要最终输出符合 Shidan 插件规范并使用同一套框架无关 SDK。

## 开始

SDK 发布在 Shidan 的云效 npm 制品仓库。首次安装依赖前，请用有读取权限的云效账号登录：

```sh
npm login --scope=@shidan --registry=https://packages.aliyun.com/66d9c7f3c06a2fdac7bc06d2/npm/npm-registry/ --auth-type=legacy
```

登录后即可运行：

```sh
pnpm install
pnpm dev
pnpm typecheck
pnpm test
pnpm build
pnpm validate
```

`pnpm build` 会把页面和后台脚本构建到 `dist/`，并复制 `shidan.extension.json`。使用拾单「插件管理 → 插件 → 安装本机插件」选择 `dist/`。安装后插件保持停用，请在插件管理中检查权限再启用。

## 工程结构

- `src/ui/`：React 页面。页面运行在 Shidan 管理的隔离标签内容容器中。
- `src/background/`：JavaScript 插件后台动作。
- `src/shared/`：前后端共享类型。
- `shidan.extension.json`：插件身份、权限、后台入口、页面入口和 Agent 工具声明。
- `dist/`：构建产物，不提交到 Git。

## 宿主布局契约

全屏、侧栏拖动、窗口缩放、浮动对话框、菜单和弹窗遮挡由 Shidan 插件系统统一处理。浮动对话框悬浮覆盖在页面上，不挤压插件 viewport 或改变滚动位置；模态弹窗关闭后恢复同一页面挂载。插件不能覆盖宿主分隔条或抢走宿主拖动事件。

这里只需编写容器内的响应式页面，并在实际尺寸变化时通过标准 `ResizeObserver` 等机制调整图表。不读取宿主 DOM/CSS，也不为 Shidan 的全屏、分栏或浮动输入框实现额外兼容逻辑；React、Vue、Svelte 和原生 Web 使用同一规则及 SDK。
