// 定义输入框的类型
export type InputType = 'text' | 'password';

// 定义组件的属性接口
export interface InputProps {
  type?: InputType;
  placeholder: string;
  value: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}
