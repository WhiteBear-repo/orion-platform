// src/App.tsx
import { useState } from 'react';
import { Button } from './components/common/Button';
import { Input } from './components/common/Input';
import './App.css';

function App() {
  // 使用React的状态钩子
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [inputValue, setInputValue] = useState('');

  // 处理按钮点击
  const handleClick = () => {
    setCount((prev) => prev + 1);
  };

  // 模拟异步操作
  const handleAsyncClick = () => {
    setLoading(true);

    // 模拟2秒的网络请求
    setTimeout(() => {
      setLoading(false);
      setCount((prev) => prev + 1);
    }, 2000);
  };

  const handleInput = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
  };

  return (
    <div className="app-container">
      <h1>Orion 平台 - React 组件测试</h1>

      <div className="button-showcase">
        <section>
          <h2>1. 计数器示例</h2>
          <p>当前计数: {count}</p>
          <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
            <Button variant="primary" onClick={handleClick}>
              增加计数
            </Button>
            <Button variant="secondary" onClick={() => setCount(0)}>
              重置
            </Button>
          </div>
        </section>

        <section>
          <h2>2. 所有按钮变体</h2>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Button variant="primary">主要按钮</Button>
            <Button variant="secondary">次要按钮</Button>
            <Button variant="outline">轮廓按钮</Button>
            <Button variant="ghost">幽灵按钮</Button>
          </div>
        </section>

        <section>
          <h2>3. 不同尺寸</h2>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <Button size="small">小按钮</Button>
            <Button size="medium">中按钮</Button>
            <Button size="large">大按钮</Button>
          </div>
        </section>

        <section>
          <h2>4. 禁用状态</h2>
          <div style={{ display: 'flex', gap: '12px' }}>
            <Button disabled>禁用按钮</Button>
            <Button variant="primary" disabled>
              禁用主要按钮
            </Button>
          </div>
        </section>

        <section>
          <h2>5. 加载状态</h2>
          <div style={{ display: 'flex', gap: '12px' }}>
            <Button loading>加载中</Button>
            <Button variant="primary" loading={loading} onClick={handleAsyncClick}>
              {loading ? '加载中...' : '模拟异步请求'}
            </Button>
          </div>
        </section>

        <section>
          <h2>6. 组合使用</h2>
          <Button variant="primary" size="large" loading={loading} onClick={handleAsyncClick}>
            {loading ? '处理中...' : '提交表单'}
          </Button>
        </section>
      </div>

      <div>
        <h2>7. 输入框示例</h2>
        <p>当前输入值: {inputValue}</p>
        <Input placeholder="请输入内容" value={inputValue} onChange={handleInput} />
      </div>
      <div>
        <h2>8. 密码输入框实例</h2>
        <Input type="password" placeholder="请输入密码" value={inputValue} onChange={handleInput} />
      </div>
    </div>
  );
}

export default App;
