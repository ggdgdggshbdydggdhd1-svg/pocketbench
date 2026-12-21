# Pocketbench · 口袋工具箱

[在线使用 · Live demo](https://ggdgdggshbdydggdhd1-svg.github.io/pocketbench/) · [反馈与工具赞助 · Support](https://github.com/ggdgdggshbdydggdhd1-svg/pocketbench/issues/new?title=Pocketbench%20support)

欢迎提供浏览器兼容性测试、开发工具额度或项目合作。点击上方 Support 可在 GitHub 公开讨论支持方式。请勿在公开留言中填写密钥、付款信息或私人联系方式。

Three offline utilities for independent builders. No account, dependencies, analytics or API key. The interface is in Simplified Chinese.

下载仓库后双击 **index.html** 即可离线使用。输入内容只在当前页面处理，刷新前请自行保存结果。

| Tool | Try it | Expected result |
| --- | --- | --- |
| [API 成本比较](https://ggdgdggshbdydggdhd1-svg.github.io/pocketbench/#cost) | 每天 100 次，单次输入 2000、输出 500 Token，使用预填的示例单价 | 每月 A 为 $30，B 为 $6，节省 $24 |
| [长文分段](https://ggdgdggshbdydggdhd1-svg.github.io/pocketbench/#split) | 输入「你好。世界！」，长度设为 4 | 分成「你好。」和「世界！」，按顺序拼接可还原原文 |
| [链接清理](https://ggdgdggshbdydggdhd1-svg.github.io/pocketbench/#links) | 粘贴 https://example.com/?id=42&utm_source=demo#top | 保留 id=42 和 #top，删除追踪字段 |

## Limits

- Prices are examples in USD per million tokens. Estimates use 30 days and exclude caching, discounts, taxes and other charges.
- Text length counts Unicode code points, not model tokens or grapheme clusters. Composite emoji may span chunks.
- Link cleanup uses a short list of tracking keys. Avoid signed URLs. Review the result before sharing.

## Development

Open index.html locally or serve the folder with any static server. Run the tests with Node.js 22 using `node --test tools.test.js`. Node.js is not required to use the tools.

The pure functions live in tools.js. Browser rendering and clipboard handling live in app.js.
