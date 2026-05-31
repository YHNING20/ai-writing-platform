import { AIModel, CreationTemplate, Studio, Submission, UserStats, DraftItem, WritingTip } from './types';

export const aiModels: AIModel[] = [
  { id: 'deepseek-chat', name: 'DeepSeek V3', company: 'DeepSeek', group: 'DeepSeek', description: '通用对话模型，中文创作流畅', price: '免费', priceValue: 0, isFree: true, color: '#067945', capabilities: ['短篇', '剧本', '大纲', '人物', '润色'], useCount: 12463 },
  { id: 'deepseek-reasoner', name: 'DeepSeek R1', company: 'DeepSeek', group: 'DeepSeek', description: '深度推理模型，适合复杂剧情设计', price: '免费', priceValue: 0, isFree: true, color: '#067945', capabilities: ['推理', '大纲', '复杂剧情'], useCount: 45597 },
];

export const creationTemplates: CreationTemplate[] = [
  { id: 'st-urban-love', title: '都市情感短篇', description: '现代都市的情感故事，聚焦人物内心与关系变化', type: 'short-story', category: '都市情感', tags: ['都市', '情感', '现实', '治愈'], wordRange: '3000-8000字', icon: 'Heart', color: '#ec4899', usageCount: 12860,
    stepPrompts: { concept: '请为一部都市情感短篇小说生成3个吸引人的标题方案和一句话梗概。', outline: '请生成短篇大纲。结构：开端→发展→高潮→结局。', characters: '请设计2-3个核心角色，包含姓名、性格、动机、关系。', content: '请根据大纲创作正文，要求情感细腻，对话自然。', polish: '请润色全文：检查错别字、优化语句流畅度。' } },
  { id: 'st-suspense', title: '悬疑推理短篇', description: '紧凑的悬疑推理故事，层层递进的反转与揭秘', type: 'short-story', category: '悬疑推理', tags: ['悬疑', '推理', '反转', '烧脑'], wordRange: '5000-15000字', icon: 'Search', color: '#6366f1', usageCount: 8920,
    stepPrompts: { concept: '请为一个悬疑短篇生成3个标题方案和核心谜题设定。', outline: '请生成悬疑大纲。结构：谜题引入→线索展开→推理→反转→真相。', characters: '请设计侦探、嫌疑人、真凶，含表面和隐藏动机。', content: '请创作正文，要求节奏紧凑，线索伏笔自然。', polish: '请润色：检查逻辑漏洞、增强悬念节奏。' } },
  { id: 'st-xianxia', title: '古风仙侠短篇', description: '修仙世界的短篇故事，快意恩仇或爱恨纠葛', type: 'short-story', category: '古风仙侠', tags: ['仙侠', '古风', '修真', '奇缘'], wordRange: '5000-15000字', icon: 'Moon', color: '#8b5cf6', usageCount: 10230,
    stepPrompts: { concept: '请为古风仙侠短篇生成3个标题和世界观设定。', outline: '请生成仙侠大纲。结构：起点→奇遇→劫难→超脱。', characters: '请设计主角和配角，含道号、修为、功法、执念。', content: '请创作正文，古风韵味但不晦涩。', polish: '请润色：统一文风、增强意境描写。' } },
  { id: 'st-scifi', title: '科幻奇幻短篇', description: '近未来或架空世界的科幻故事，科技与人性的碰撞', type: 'short-story', category: '科幻奇幻', tags: ['科幻', '未来', 'AI', '人性'], wordRange: '5000-20000字', icon: 'Rocket', color: '#06b6d4', usageCount: 6540,
    stepPrompts: { concept: '请为科幻短篇生成3个标题和核心科技设定。', outline: '请生成科幻大纲。结构：科技引入→卷入→冲突→抉择→反思。', characters: '请设计主角和关键角色。', content: '请创作正文，科技有细节但不堆砌。', polish: '请润色：检查设定一致性、增强画面感。' } },
  { id: 'st-rebirth', title: '重生逆袭短篇', description: '重活一世的爽快逆袭，快节奏高爽感的短篇故事', type: 'short-story', category: '重生逆袭', tags: ['重生', '逆袭', '爽文', '打脸'], wordRange: '3000-10000字', icon: 'RefreshCw', color: '#f59e0b', usageCount: 15340,
    stepPrompts: { concept: '请为重生气短篇生成3个标题和金手指设定。', outline: '请生成重生大纲。结构：重生→运用记忆→打脸→建势力→对决→奠定。', characters: '请设计主角、反派、盟友。', content: '请创作正文，节奏快爽点密集。', polish: '请润色：增强爽感、优化节奏。' } },
  { id: 'st-sweet', title: '甜宠言情短篇', description: '轻松甜蜜的恋爱故事，高糖治愈系短篇', type: 'short-story', category: '甜宠言情', tags: ['甜宠', '言情', '治愈', 'HE'], wordRange: '3000-10000字', icon: 'Gift', color: '#f472b6', usageCount: 18120,
    stepPrompts: { concept: '请为甜宠短篇生成3个标题和CP设定。', outline: '请生成甜宠大纲。结构：相遇→暧昧→波折→和解→HE。', characters: '请设计男女主角。', content: '请创作正文，互动甜蜜自然。', polish: '请润色：增强甜度、优化对话。' } },
  { id: 'sc-romance', title: '短剧甜宠剧本', description: '快节奏甜宠短剧，每集2-3分钟，强情节高反转', type: 'script', category: '短剧甜宠', tags: ['短剧', '甜宠', '快节奏', '高反转'], wordRange: '3000-8000字/集', icon: 'Clapperboard', color: '#ef4444', usageCount: 21050,
    stepPrompts: { concept: '请为短剧甜宠生成3个剧名和CP设定。', outline: '请生成3-5集分集大纲，每集钩子→冲突→反转→悬念。', characters: '请设计男女主角和配角。', content: '请撰写一集完整剧本，结尾有钩子。', polish: '请润色：检查对白节奏、增强反转。' } },
  { id: 'sc-suspense-drama', title: '短剧悬疑剧本', description: '悬疑向短剧，层层揭秘，每集一个信息点引爆', type: 'script', category: '短剧悬疑', tags: ['短剧', '悬疑', '揭秘', '烧脑'], wordRange: '3000-8000字/集', icon: 'Eye', color: '#6366f1', usageCount: 8750,
    stepPrompts: { concept: '请为悬疑短剧生成3个剧名和谜题设定。', outline: '请生成3-5集分集大纲，每集揭露一个信息点。', characters: '请设计调查者、嫌疑人、幕后黑手。', content: '请撰写一集剧本，开篇10秒抓住注意力。', polish: '请润色：检查逻辑链、增强悬疑氛围。' } },
  { id: 'sc-rebirth-drama', title: '短剧穿越剧本', description: '穿越/重生题材短剧，爽感密集适合短视频传播', type: 'script', category: '短剧穿越', tags: ['短剧', '穿越', '爽剧', '打脸'], wordRange: '3000-8000字/集', icon: 'Zap', color: '#f59e0b', usageCount: 12630,
    stepPrompts: { concept: '请为穿越短剧生成3个剧名和金手指设定。', outline: '请生成3-5集分集大纲，每集1-2个爽点。', characters: '请设计穿越主角和关键人物。', content: '请撰写一集剧本，画面感强、爽点密集。', polish: '请润色：增强爽感、优化名场面。' } },
  { id: 'sc-anime', title: '动态漫剧本', description: '适合改编为动态漫画的剧本，分镜明确画面感强', type: 'script', category: '动态漫', tags: ['动态漫', '分镜', '二次元', '画面感'], wordRange: '3000-5000字/话', icon: 'Image', color: '#8b5cf6', usageCount: 4320,
    stepPrompts: { concept: '请为动态漫生成3个标题和世界观。', outline: '请生成3-5话分镜大纲。', characters: '请设计角色，含视觉特点和配色建议。', content: '请撰写一话剧本，含分镜号、画面描述、对白、音效。', polish: '请润色：优化分镜节奏、增强画面描述。' } },
];

// 真实工作室/编辑数据 — 来源：小红书/知乎/微信公众号公开信息
export const studios: Studio[] = [
  // 短篇(知乎风)收稿方
  { id: 's1', studioName: '清秋文化', type: 'short-story', editorName: '早早', email: '3968311905@qq.com', price: 'K30-K200', requirements: '收知乎风短篇，24小时出结果。主收世情/现言/虐文/追妻/重生/大女主', status: 'active', responseTime: '1天', wordCountK: 'k300', settlement: '立结', tags: ['知乎风', '世情', '重生', '大女主'], note: '长期收稿，24小时出结果，过稿立结' },
  { id: 's2', studioName: '芒果文化', type: 'short-story', editorName: '奶茶', email: '355143591@qq.com', price: 'K30起', requirements: '知乎风短篇，一审立结。收世情/现言/虐文/悬疑/古言', status: 'active', responseTime: '1-3天', wordCountK: 'k300', settlement: '立结', tags: ['知乎风', '悬疑', '古言', '世情'], note: '一审立结，不压稿不压款' },
  { id: 's3', studioName: '朝之云雀', type: 'short-story', editorName: '集青', email: '3839691714@qq.com', price: 'K30起', requirements: '只收知乎风短篇，不收娇妻/窝囊/纯虐文。重情绪强冲突', status: 'active', responseTime: '2-3天', wordCountK: 'k200', settlement: '月结', tags: ['知乎风', '强情绪', '现言', '世情'], note: '不收娇妻窝囊纯虐文，要强情绪冲突' },
  { id: 's4', studioName: '热岛文化', type: 'short-story', editorName: '叮当猫', email: '3766056224@qq.com', price: 'K35起', requirements: '知乎风短篇，8K-2W字，立签立结。全品类收', status: 'active', responseTime: '1-2天', wordCountK: 'k350', settlement: '立结', tags: ['知乎风', '全品类', '立结', '8K-2W'], note: '立签立结，全品类都收' },
  { id: 's5', studioName: '跃金文化', type: 'short-story', editorName: '清清', email: '3659364944@qq.com', price: 'K30起', requirements: '知乎短篇，立结。收世情/现言/虐文/追妻/重生/大女主/悬疑', status: 'active', responseTime: '1-2天', wordCountK: 'k300', settlement: '立结', tags: ['知乎风', '追妻', '重生', '虐文'], note: '立结，审稿快' },
  { id: 's6', studioName: '云景文化', type: 'short-story', editorName: '七月', email: '3823947749@qq.com', price: 'K30起', requirements: '知乎风短篇，立结。收世情/现言/古言/悬疑/重生', status: 'active', responseTime: '1-2天', wordCountK: 'k300', settlement: '立结', tags: ['知乎风', '古言', '悬疑', '现言'], note: '立结，审稿快，新人友好' },
  { id: 's7', studioName: '野火文化', type: 'short-story', editorName: '小酒', email: '2521533502@qq.com', price: 'K30起', requirements: '知乎短篇买断，主收世情。8K-2W字，买断制', status: 'active', responseTime: '2-3天', wordCountK: 'k300', settlement: '月结', tags: ['知乎风', '世情', '买断', '质量稿'], note: '主收世情，高价买断' },
  { id: 's8', studioName: '无虞文化', type: 'short-story', editorName: '嘿嘿', email: '2728788298@qq.com', price: 'K50起', requirements: '收知乎风短篇，质量稿优先。强情绪/世情/虐文/悬疑', status: 'active', responseTime: '2-3天', wordCountK: 'k500', settlement: '月结', tags: ['知乎风', '强情绪', '高价', '质量稿'], note: 'K50起高质量稿，价格好' },
  { id: 's9', studioName: '小灯文化', type: 'short-story', editorName: '小灯', email: '1334988585@qq.com', price: 'K20起', requirements: '知乎风短篇，一审立结，24小时回复。8K-2W字', status: 'active', responseTime: '1天', wordCountK: 'k200', settlement: '立结', tags: ['知乎风', '全品类', '24小时', '8K-2W'], note: '24小时回复，一审立结' },
  { id: 's10', studioName: '赛博工作室', type: 'short-story', editorName: '雪饼', email: '2719795926@qq.com', price: 'K30起', requirements: '只收知乎风短篇，8K-1.5W字。不收知乎拒稿', status: 'active', responseTime: '2-3天', wordCountK: 'k300', settlement: '月结', tags: ['知乎风', '短篇', '8K-1.5W'], note: '只收知乎风，不收拒稿' },
  { id: 's11', studioName: '有乐文化', type: 'short-story', editorName: '木糖', email: '3963390488@qq.com', price: 'K30起', requirements: '只收第一人称强情绪现言/世情短篇', status: 'active', responseTime: '2-3天', wordCountK: 'k300', settlement: '月结', tags: ['第一人称', '强情绪', '现言', '世情'], note: '只要第一人称强情绪' },
  { id: 's12', studioName: '故事匠', type: 'short-story', editorName: '脆脆', email: '3534823547@qq.com', price: 'K20起', requirements: '8K-2W字，主收UC/性转/现言/古言/悬疑灵异/民俗，废稿也要', status: 'active', responseTime: '1-2天', wordCountK: 'k200', settlement: '周结', tags: ['UC风', '悬疑', '古言', '灵异'], note: '废稿也收，来者不拒！' },
  { id: 's13', studioName: '琅琊文化', type: 'short-story', editorName: '木子', email: '3490435214@qq.com', price: 'K20起', requirements: '24小时初审，立结保底。知乎风短篇', status: 'active', responseTime: '1天', wordCountK: 'k200', settlement: '立结', tags: ['知乎风', '立结', '保底', '24小时'], note: '24小时初审，立结保底' },
  { id: 's14', studioName: '点众文化', type: 'short-story', editorName: '诗酒', email: '823240541@qq.com', price: 'K20起', requirements: '全品类小程序风短篇，有全勤奖。周更3篇起', status: 'active', responseTime: '2-3天', wordCountK: 'k200', settlement: '月结', tags: ['小程序风', '全品类', '全勤奖'], note: '有全勤奖，周更3篇起' },
  { id: 's15', studioName: '今贝文化', type: 'short-story', editorName: '芋圆', email: '2802981504@qq.com', price: 'K30起', requirements: '知乎全品类收稿，K30起，有三本500全勤奖', status: 'active', responseTime: '1-3天', wordCountK: 'k300', settlement: '月结', tags: ['知乎风', '全品类', '全勤奖', 'K30'], note: '3本500全勤，稳定写手福利好' },

  // 短剧剧本收稿方
  { id: 's16', studioName: '九州短剧', type: 'script', editorName: '惟怡', email: '1350061594@qq.com', price: '每篇100起', requirements: '女频全品类（悬疑除外），男频高身份打脸向。剧本500字/集', status: 'urgent', responseTime: '1-2天', wordCountK: 'k500', settlement: '月结', tags: ['短剧', '女频', '男频', '打脸'], note: '男女频都收，急缺女频剧本' },
  { id: 's17', studioName: '麦芽传媒', type: 'script', editorName: '麦芽', email: 'nrst@maiyawx.com', price: '每篇200起', requirements: '短剧剧本，500字/集，需提供完整剧集大纲+前几集正文', status: 'urgent', responseTime: '1-3天', wordCountK: 'k1000', settlement: '立结', tags: ['短剧', '甜宠', '穿越', '悬疑'], note: '头部短剧平台，高稿费立结' },
  { id: 's18', studioName: '暴富文化', type: 'short-story', editorName: '年糕', email: '3667145020@qq.com', price: 'K20起', requirements: '知乎风短篇，周结。收世情/虐文/现言/古言', status: 'active', responseTime: '1-2天', wordCountK: 'k200', settlement: '周结', tags: ['知乎风', '世情', '虐文', '周结'], note: '周结，审稿快' },
  { id: 's19', studioName: '触摸文化', type: 'short-story', editorName: '糯米', email: '2806372741@qq.com', price: 'K25起', requirements: '主收小程序风短篇，8K-1.2W字。快节奏强爽感', status: 'active', responseTime: '2-3天', wordCountK: 'k250', settlement: '月结', tags: ['小程序风', '快节奏', '爽文', '8K-1.2W'], note: '主收小程序风，快节奏爽文' },
  { id: 's20', studioName: '花笙书城', type: 'short-story', editorName: '十安', email: '2405628213@qq.com', price: 'K30-K120', requirements: '知乎风短篇，两周结。收全品类', status: 'active', responseTime: '1-2天', wordCountK: 'k300', settlement: '立结', tags: ['知乎风', '全品类', 'K30-K120'], note: '稿费范围大，好稿高价' },
];

export const writingTips: WritingTip[] = [
  { id: 't1', title: '新人怎么写短篇才能过稿？', summary: '三个关键：开头抓人、中段紧凑、结尾反转。编辑最看重前500字的吸引力...', link: '#' },
  { id: 't2', title: '如何提高稿费？从K20到K200', summary: '找准收稿方需求、写好前3集是关键。世情和虐文最容易过稿...', link: '#' },
  { id: 't3', title: '编辑喜欢的投稿格式', summary: '标题+一句话简介+人物小传+大纲+正文。格式规范，编辑看了就想收...', link: '#' },
  { id: 't4', title: '短剧剧本 vs 短篇小说：选哪个？', summary: '短剧需求量大、稿费高但格式要求严；短篇自由度高、适合练手...', link: '#' },
  { id: 't5', title: '知乎风和小程序风有什么区别？', summary: '知乎风重情绪第一人称；小程序风重快节奏爽感。投稿前先确认收哪种...', link: '#' },
];

export const mockSubmissions: Submission[] = [
  { id: 's1', title: '穿越千年遇见你', studioName: '清秋文化', editorName: '早早', submitDate: '2026-05-20', status: 'reviewing', wordCount: 8600 },
  { id: 's2', title: '最后的嫌疑人', studioName: '芒果文化', editorName: '奶茶', submitDate: '2026-05-18', status: 'accepted', wordCount: 12000 },
  { id: 's3', title: '仙途漫漫', studioName: '故事匠', editorName: '脆脆', submitDate: '2026-05-15', status: 'pending', wordCount: 9500 },
];

export const mockUserStats: UserStats = { totalWords: 286000, totalSubmissions: 23, acceptanceRate: 72, daysActive: 86, draftsCount: 5 };

export const mockDrafts: DraftItem[] = [
  { id: 'd1', title: '穿越千年遇见你 - 第2集', preview: '林小棠看着电脑屏幕上的古装剧，叹了口气..."如果我能穿越就好了"...', updatedAt: '2026-05-28', wordCount: 3200, modelUsed: 'DeepSeek V3', templateId: 'sc-rebirth-drama' },
  { id: 'd2', title: '最后的嫌疑人 - 第三章', preview: '陈默盯着桌上的照片，三个嫌疑人都有不在场证明。但他在照片角落发现了一个细节...', updatedAt: '2026-05-28', wordCount: 2800, modelUsed: 'DeepSeek R1', templateId: 'st-suspense' },
];
