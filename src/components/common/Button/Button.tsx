import { forwardRef } from 'react';
import styles from './Button.module.css';
import type { ButtonProps } from './Button.types';

/**
 * Button 组件
 *
 * 一个通用的按钮组件，支持多种样式和状态
 *
 * @example
 * ```tsx
 * <Button variant="primary" onClick={() => console.log('点击了')}>
 *   点击我
 * </Button>
 * ```
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    children,
    variant = 'primary',
    size = 'medium',
    disabled = false,
    loading = false,
    type = 'button',
    className = '',
    onClick,
    ...restProps
  },
  ref
) {
  // 处理点击事件
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    // 如果按钮是禁用状态或加载状态，阻止点击
    if (disabled || loading) return;

    // 如果有传入的onClick回调，执行它
    if (onClick) {
      onClick(event);
    }
  };

  // 动态生成CSS类名
  const buttonClasses = [
    styles.button, // 基础样式
    styles[`variant${capitalizeFirstLetter(variant)}`], // 变体样式
    styles[`size${capitalizeFirstLetter(size)}`], // 尺寸样式
    loading ? styles.loading : '', // 加载状态
    className, // 用户自定义类名
  ]
    .filter(Boolean) // 移除空字符串
    .join(' '); // 合并成字符串

  return (
    <button
      ref={ref} // 用于获取DOM引用
      type={type}
      className={buttonClasses}
      disabled={disabled || loading} // 禁用或加载时都禁用按钮
      onClick={handleClick}
      {...restProps} // 传递其他所有属性
      aria-busy={loading} // 无障碍属性：表示正在加载
    >
      {/* 如果正在加载，显示加载状态，否则显示子内容 */}
      {loading ? null : children}
    </button>
  );
});

// 辅助函数：首字母大写
function capitalizeFirstLetter(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
