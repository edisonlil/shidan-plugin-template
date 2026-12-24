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
