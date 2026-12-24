import { useEffect, useState } from 'react';
import { createPluginClient } from '@shidan/plugin-sdk';
import type { Summary } from '../shared/types';

const client = createPluginClient();

export function App() {
  const [summary, setSummary] = useState<Summary>();
  const [error, setError] = useState('');
  async function refresh() {
    try { setSummary(await client.invoke<Summary>('summary')); setError(''); }
    catch (reason) { setError(reason instanceof Error ? reason.message : String(reason)); }
  }
  useEffect(() => {
    void refresh();
    return client.subscribe(() => { void refresh(); });
  }, []);
  return <main>
    <header><p className="eyebrow">SHIDAN PLUGIN</p><h1>我的插件</h1><p>在这里实现插件自己的界面和交互。</p></header>
    {error ? <p role="alert">{error}</p> : <section aria-live="polite"><h2>示例状态</h2><p>{summary?.message ?? '正在读取…'}</p></section>}
  </main>;
}
