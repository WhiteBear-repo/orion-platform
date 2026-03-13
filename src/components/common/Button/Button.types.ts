// 定义按钮的类型（样式变体）
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';

// 定义按钮的大小
export type ButtonSize = 'small' | 'medium' | 'large';

// 定义组件的属性接口
// 这是React组件开发中最重要的一步：明确组件能接收什么参数
export interface ButtonProps {
  /**
   * 按钮显示的文本内容
   * @example "点击我"
   */
  children: React.ReactNode;

  /**
   * 按钮的样式类型
   * @default 'primary'
   */
  variant?: ButtonVariant;

  /**
   * 按钮的大小
   * @default 'medium'
   */
  size?: ButtonSize;

  /**
   * 是否禁用按钮
   * @default false
   */
  disabled?: boolean;

  /**
   * 点击按钮时触发的回调函数
   */
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;

  /**
   * 按钮的HTML类型
   * @default 'button'
   */
  type?: 'button' | 'submit' | 'reset';

  /**
   * 自定义CSS类名
   */
  className?: string;

  /**
   * 是否显示加载状态
   * @default false
   */
  loading?: boolean;
}
