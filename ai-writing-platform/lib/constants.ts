export const CREATION_STEPS = [
  { step: 0, label: '概念', desc: '标题 & 方向' },
  { step: 1, label: '大纲', desc: '结构 & 节奏' },
  { step: 2, label: '人物', desc: '角色设定' },
  { step: 3, label: '正文', desc: '逐段创作' },
  { step: 4, label: '润色', desc: '打磨 & 导出' },
];

export const AI_ASSIST_ACTIONS: Record<string, { label: string; instruction: string }[]> = {
  concept: [
    { label: '生成标题方案', instruction: '基于模板类型，生成3-5个吸引人的标题方案' },
    { label: '写一句话梗概', instruction: '用一句话概括这个故事的核心看点' },
    { label: '换个方向', instruction: '从不同角度重新设计故事概念' },
  ],
  outline: [
    { label: '生成完整大纲', instruction: '为这个短篇/剧本生成完整的大纲结构' },
    { label: '优化节奏', instruction: '调整大纲节奏，使剧情张弛有度' },
    { label: '增加反转', instruction: '在大纲中设计1-2个出人意料的反转点' },
  ],
  characters: [
    { label: '生成角色设定', instruction: '根据大纲自动生成核心角色的完整设定' },
    { label: '增加关系冲突', instruction: '加强角色之间的关系张力和冲突' },
    { label: '设计角色弧光', instruction: '为角色设计完整的成长/变化弧线' },
  ],
  content: [
    { label: '续写这一段', instruction: '根据大纲和上下文，续写当前段落，保持风格一致' },
    { label: '改写更生动', instruction: '改写选中内容，增强画面感和情绪渲染' },
    { label: '加一段对话', instruction: '在当前内容基础上，增加一段自然的人物对话' },
    { label: '描写场景', instruction: '展开当前场景的环境描写，营造氛围' },
    { label: '加个反转', instruction: '在此处设计一个小反转或意外发现' },
  ],
  polish: [
    { label: '全文润色', instruction: '检查并优化全文的语句流畅度和文笔' },
    { label: '检查错别字', instruction: '仔细检查全文的错别字和标点问题' },
    { label: '优化对话', instruction: '优化全文中的人物对话，使其更自然' },
    { label: '增强情感', instruction: '增强全文的情感描写，让读者更有共鸣' },
  ],
};

export const MODEL_GROUPS = [
  { name: 'DeepSeek', tag: '免费', color: 'rgb(6, 121, 69)', models: ['deepseek-v4-pro', 'deepseek-r1'] },
  { name: '美国谷歌Gemini', tag: '主推', color: '#776fe7', models: ['gemini-2.5-pro'] },
  { name: '美国Claude', tag: '付费', color: 'rgb(211, 90, 33)', models: ['claude-sonnet-4-6'] },
  { name: '美国ChatGPT', tag: '付费', color: '#10a37f', models: ['chatgpt-5.5'] },
];
