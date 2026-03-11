# 开发规范

## 代码提交

- 使用约定式提交格式：`type(scope): description`
- 提交前会自动运行代码检查和格式化

## 可用命令

- `npm run dev` - 启动开发服务器
- `npm run build` - 构建生产版本
- `npm run lint` - 检查并修复代码问题
- `npm run format` - 格式化代码
- `npm run format:check` - 检查代码格式

## Git 钩子

项目配置了 Husky 和 lint-staged，在提交前会自动：

1. 运行 ESLint 检查和修复
2. 运行 Prettier 格式化代码
