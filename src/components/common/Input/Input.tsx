import { forwardRef } from 'react';
import styles from './Input.module.css';
import type { InputProps } from './Input.types';

/**
 * Input 组件
 *
 * 一个基础的输入框组件，支持文本和密码输入
 *
 * @example
 * ```tsx
 * <Input type="text" placeholder="请输入用户名" />
 * <Input type="password" placeholder="请输入密码" />
 * ```
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { type = 'text', placeholder, value, onChange },
  ref
) {
  // 密码输入框类型增加内容校验，保证密码长度不小于8位，且必须位数字与大小写字母的组合
  const inputClasses = [styles.input]; // 基础样式
  if (type === 'password') {
    const isValidPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/.test(value);
    // 如果密码不符合要求，输入框边框变红，并且在输入框后增加提示信息
    if (!isValidPassword) {
      inputClasses.push(styles.inputError);
    }
  }

  const className = inputClasses.join(' ');

  return (
    <input
      ref={ref}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={className}
    />
  );
});
