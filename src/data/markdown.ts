import { createMarkdownProcessor } from '@astrojs/markdown-remark';
import remarkBreaks from 'remark-breaks';

// 管理画面の項目（YAML の中の Markdown 文字列）をビルド時に HTML にする。
// 本文と同じく、1 回の改行は <br>、空行は段落。
let processor: Awaited<ReturnType<typeof createMarkdownProcessor>> | undefined;

export async function md(src: string | undefined): Promise<string> {
  if (!src?.trim()) return '';
  processor ??= await createMarkdownProcessor({ remarkPlugins: [remarkBreaks], syntaxHighlight: false });
  const { code } = await processor.render(src);
  // 外部リンクは新しいタブで
  return code.replace(/<a href="(https?:\/\/[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener"');
}
