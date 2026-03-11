// 第1行：导入ESLint的JavaScript基础配置
import js from '@eslint/js'
// 这就像“地基”，包含最基础的JS语法规则
// 比如：不允许重复声明变量、不允许使用未声明的变量等

// 第2行：导入全局变量定义
import globals from 'globals'
// 这个包定义了各种环境下的全局变量
// 比如：在浏览器环境下，`document`、`window` 是全局变量
// 在Node.js环境下，`process`、`require` 是全局变量

// 第3行：导入React Hooks插件
import reactHooks from 'eslint-plugin-react-hooks'
// 这是React官方提供的插件，专门检查Hooks的使用规则
// 核心规则：1. 只在顶层调用Hooks 2. 只在React函数中调用

// 第4行：导入React Refresh插件
import reactRefresh from 'eslint-plugin-react-refresh'
// 这是Vite开发工具链的一部分，支持热更新
// 主要规则：确保组件可以被安全地热更新

// 第5行：导入TypeScript的ESLint配置
import tseslint from 'typescript-eslint'
// 这是让ESLint能够理解TypeScript语法的核心
// 没有这个，ESLint看不懂你的.ts/.tsx文件

// 第6行：导入新的配置构建器
import { defineConfig, globalIgnores } from 'eslint/config'
// defineConfig: 新的配置定义函数，提供更好的类型提示
// globalIgnores: 专门处理全局忽略的新API

import prettierConfig from 'eslint-config-prettier';

// 配置主体：使用defineConfig定义
export default defineConfig([
  // defineConfig: 新版ESLint的配置包装函数，提供类型检查
  // 参数是一个数组，每个元素是一个"配置片段"
  
  // 配置片段1：全局忽略规则
  globalIgnores(['dist']),
  // 作用：告诉ESLint完全跳过这些目录/文件
  // 参数['dist']：忽略项目根目录下的dist文件夹
  // 为什么要忽略：dist是构建产物，不是源代码，不应该被检查
  
  // 配置片段2：主规则配置（针对TypeScript/TSX文件）
  {
    // 匹配规则：这个配置对哪些文件生效？
    files: ['**/*.{ts,tsx}'],
    // '**' = 任何子目录
    // '*' = 任何文件名
    // .{ts,tsx} = 扩展名是.ts或.tsx
    // 结果：匹配src/components/Button.tsx、utils/helper.ts等
    
    // 继承的规则集：从哪些预设配置继承规则？
    extends: [
      // 预设1：JavaScript基础规则
      js.configs.recommended,
      // 包含：no-var（禁用var）、eqeqeq（用===）、no-unused-vars等
      
      // 预设2：TypeScript规则
      tseslint.configs.recommended,
      // 包含：类型检查、TS特有语法规则
      
      // 预设3：React Hooks规则（新版flat格式）
      reactHooks.configs.flat.recommended,
      // 包含两条核心规则：
      // 1. rules-of-hooks: Hooks必须在顶层调用，不能在条件/循环中
      // 2. exhaustive-deps: useEffect/useCallback依赖必须完整
      
      // 预设4：Vite热更新规则
      reactRefresh.configs.vite,
      // 核心规则：only-export-components
      // 作用：在支持热更新的文件中，只应该导出React组件
      // 例外：允许导出常量（export const API_URL = '...'）
      // 预设5：Prettier格式化规则
      prettierConfig,
    ],
    // extends的精髓：继承别人写好的最佳实践，不用自己配置几百条规则
    
    // 语言环境配置
    languageOptions: {
      // JavaScript语法版本
      ecmaVersion: 2020,
      // 2020 = 支持可选链?.、空值合并??、BigInt等
      
      // 全局变量环境
      globals: globals.browser,
      // globals.browser 包含浏览器环境的所有全局变量：
      // document, window, navigator, localStorage, setTimeout等
      // 这告诉ESLint：这些变量是存在的，不要报"未定义"错误
    },
    // 注意：这里没有显式配置rules，因为所有规则都来自extends
    rules: {
      // 1. 禁止使用 console，但允许 console.error 和 console.warn
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      // 2. 将 react-hooks/exhaustive-deps 规则的严重性从 ‘warn‘ 提升为 ‘error‘
      'react-hooks/exhaustive-deps': 'error',
      // 3. 您可以继续添加其他规则...
      // '规则名': [规则级别, 规则配置]
    },
  },

  //配置块2：针对utils文件应用宽松规则
  {
    files: ['src/utils/**/*.{ts,tsx}'],
    rules: {
      // 在utils文件中允许使用 console
      'no-console': 'off'
    }
  }
])