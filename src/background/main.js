// @ts-check
/** @typedef {{ storage: { read(): Promise<unknown>, write(value: unknown): Promise<void> } }} API */

/** @type {API | undefined} */
let api;

/** @type {any} */
globalThis.shidanPlugin = {
  /** @param {API} host */
  async activate(host) { api = host; },
  /** @param {string} action */
  async invoke(action) {
    if (action !== 'summary') throw new Error(`Unknown action: ${action}`);
    if (!api) throw new Error('Plugin is not active.');
    const saved = /** @type {{ message?: unknown } | null} */ (await api.storage.read());
    return { message: typeof saved?.message === 'string' ? saved.message : '插件后台已连接。' };
  },
  async deactivate() {},
};
