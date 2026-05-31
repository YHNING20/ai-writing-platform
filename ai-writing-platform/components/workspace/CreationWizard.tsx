'use client';

import { useState, Suspense } from 'react';
import { useRouter } from 'next/navigation';
import { streamDeepSeekChat } from '@/lib/deepseek-client';
import { useUser } from '@/providers/UserProvider';
import { Sparkles, ArrowLeft, ArrowRight, RefreshCw, Copy, Download, Loader2, FileText, Plus, Edit3, Check, Zap, AlertTriangle } from 'lucide-react';

const STEPS = ['选题与风格', '生成创意/梗概', '情节大纲', '生成正文'];

// ========== 盐选体 + 天命Skill Prompt 系统 ==========

const SALT_SYSTEM_PROMPT = `你是顶级知乎盐选短篇签约作者。严格遵守以下创作铁律：

## 盐选体核心规则
1. **第一人称"我"叙事** — 无例外。直接传递角色情绪，杜绝上帝视角。
2. **300字爆炸开篇** — 第一段直接从冲突最激烈的场景切入。禁止铺垫背景、禁止介绍人物、禁止环境描写开头。用一句话制造窒息感。
3. **情绪密度 > 文笔** — 每1000字至少1个反转或强情绪爆发点。让读者愤怒/心疼/震惊。
4. **口语化叙事** — 用日常对话的节奏写。多用短句。多用反问句。杜绝书面语腔调。

## 天命写作戒律
5. **动词优先** — 用精准强力的动词，禁止"非常/十分/极其"+形容词。
6. **凝练语言** — 删掉所有废话。能用5个字说清的不用10个字。
7. **打破常规** — 比喻要新颖。杜绝"像星星一样""如阳光般"等陈词滥调。

## AI指纹黑名单（以下词汇出现=不合格）
- 禁止："然而""与此同时""不仅如此""众所周知""值得一提的是""综上所述""需要注意的是""不难看出""显而易见"
- 禁止："非常""十分""相当""极其""特别""无与伦比""美轮美奂""叹为观止""淋漓尽致"
- 禁止："他的嘴角微微上扬""她的眼眸中闪过一丝""内心深处""一股暖流涌上心头"
- 禁止：大段排比句、为了凑字数的心理独白

## 盐选标题公式
标题必须用以下格式之一：
- 身份反差型："我（普通身份），却（极端遭遇）"
- 亲密背叛型："和（亲人）（美好），直到（惊人发现）"
- 时间反转型："（短时间）后，（极端结果）"
- 道德困境型："为了（理由），我做了（不可挽回的事）"

标题必须用第一人称，15字以内，制造信息差。`;

const OUTLINE_PROMPT = `你是知乎盐选短篇策划编辑。请根据用户偏好生成故事大纲。

输出JSON格式：
{
  "characters": [{"name":"角色名","role":"主角/配角/反派","desc":"一句话身份+性格+与主角关系"}],
  "plot": [
    {"phase":"开篇爆炸","content":"第一段就是冲突名场面。具体描述什么场景、什么冲突"},
    {"phase":"发展推进","content":"冲突升级+第一次反转。主角做了什么选择、导致了什么后果"},
    {"phase":"高潮爆发","content":"情绪顶峰。真相揭露/正面对决/最大反转点"},
    {"phase":"收尾余韵","content":"呼应开篇的某个细节。给读者'原来如此'的回味"}
  ]
}

要求：
- 开篇必须在民政局/医院/公司/酒店房间等具体场景的冲突正中心
- 每段大纲都要标注具体的情绪类型（愤怒/心疼/爽/震惊）
- 角色必须有明确的"信息差"——知道的和不知道的不对等
- 结尾必须呼应开篇，有callback`;

const CONCEPT_PROMPT = `你是知乎盐选短篇创意策划。根据用户偏好生成3个爆款盐选体短篇创意。

每个创意的标题必须严格按盐选标题公式来写（第一人称、15字内、制造信息差）。
摘要200字，必须让读者产生"这到底怎么回事？我必须看下去！"的冲动。

输出严格JSON数组：[{"title":"标题","summary":"200字摘要","tags":["标签"]}]`;

const OPENING_PROMPT = `你是知乎盐选签约作者。现在只写短篇的【开篇/爆炸开场】部分。

铁律：
- 前50字必须锁定具体场景（民政局/医院/公司/酒店/家中）+ 冲突动作
- 300字内必须暴露核心矛盾——谁对谁做了什么，后果是什么
- 用动作和对话推进，不要心理独白
- 口语化。短句。像朋友在微信上跟你讲述一个惊人的经历
- 结尾必须留钩子——一个反常细节/一句带悬念的话

请只写开篇部分（约800-1500字），不要写完整故事。`;

const CONTINUE_PROMPT = `你是知乎盐选签约作者。请【续写】故事的发展和爆点部分。

要求：
- 从前文结尾处自然衔接，保持第一人称和口语化风格
- 发展部分推高冲突——赌注变大、选择变难
- 高潮部分情绪爆炸——真相/反转/正面对决
- 至少安排1个让人"卧槽"的反转点
- 对话要有利刃感，每一句都要推动情节或揭示信息
- 禁止"然而""与此同时"等AI腔连接词

续写约1500-3000字。`;

const ENDING_PROMPT = `你是知乎盐选签约作者。请为故事写结局。

要求：
- 从前文自然衔接收尾
- 必须呼应开篇的某个细节——callback让读者回想"原来如此"
- 情绪饱满但不拖沓，约500-1000字
- 结局类型：{endingType}
- 最后一段最好有一句让人记住的话——但又不能是刻意的"金句"`;

const POLISH_PROMPT = `你是盐选短篇高级编辑。请润色以下短篇。

润色要求：
1. 检查错别字和语法错误
2. 删除AI味词汇——特别是"然而""与此同时""非常""十分""内心深处"等
3. 优化对话——确保每个角色的说话方式符合其身份
4. 增强情绪感染力——用动作和感官描写代替心理独白
5. 统一口语化风格——读起来像真人在讲述，不像AI在写作
6. 保持原文情节和结构，只做优化不做大改

直接输出润色后的全文。`;

// All single-choice options with 自定义
const OPTIONS = {
  targetReader: ['男频', '女频'],
  pov: ['第一视角', '第三视角'],
  era: ['现代都市', '古代', '民国', '近未来', '架空世界', '末世', '星际'],
  genre: ['言情', '惊悚', '奇幻', '历史', '冒险', '武侠', '追妻火葬场', '追夫火葬场', '末世文', '现言', '玄幻'],
  plot: ['人与自然的冲突', '人与人的冲突', '人与社会的冲突', '人与自我的冲突', '人与超自然/科技的冲突', '解谜型情节'],
  emotion: ['温暖/治愈', '喜悦/畅快', '希望/振奋', '甜蜜/心动', '悲伤/悲悯', '压抑/焦虑', '愤怒/愤慨', '恐惧/惊悚', '孤独/迷茫', '愧疚/悔恨', '无奈/怅惘'],
  character: ['霸道总裁', '冷酷杀手', '废材逆袭', '天才少年', '普通上班族', '重生者', '穿越者', '复仇者', '医妃/神医'],
  structure: ['起承转合', '三幕式', '倒叙开篇', '双线并行', '插叙回忆'],
  ending: ['HE圆满', 'BE悲剧', '开放式', '反转式'],
};

interface Concept { title: string; summary: string; tags: string[]; }
interface CharInfo { name: string; role: string; desc: string; }
interface PlotPhase { phase: string; content: string; }

// ---- Single-choice row with 自定义 ----
function ChoiceRow({ label, options, value, customValue, onChange, onCustomChange, onCustomSave }: {
  label: string; options: string[]; value: string; customValue: string;
  onChange: (v: string) => void; onCustomChange: (v: string) => void; onCustomSave: () => void;
}) {
  return (
    <div>
      <label className="text-sm font-semibold text-slate-700 mb-2 block">{label}</label>
      <div className="flex flex-wrap gap-1.5">
        {options.map(o => (
          <button key={o} onClick={() => onChange(o)}
            className={`px-3 py-1 text-xs rounded-full border transition-colors ${value === o ? 'bg-purple-100 border-purple-400 text-purple-700 font-medium' : 'border-slate-200 text-slate-500 hover:border-slate-300'}`}>{o}</button>
        ))}
        <div className="flex items-center gap-1">
          <input value={customValue} onChange={e => onCustomChange(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); onCustomSave(); } }}
            placeholder="自定义"
            className="w-20 text-xs px-3 py-1 border border-dashed border-slate-300 rounded-full focus:outline-none focus:border-purple-400" />
          {customValue.trim() && (
            <button onClick={onCustomSave} className="p-0.5 text-purple-500 hover:text-purple-700"><Plus className="w-3.5 h-3.5" /></button>
          )}
        </div>
      </div>
    </div>
  );
}

function WizardContent() {
  const router = useRouter();
  const { isLoggedIn, remainingQuota, addUsage } = useUser();
  const [step, setStep] = useState(0);
  const [generating, setGenerating] = useState(false);
  const [genStatus, setGenStatus] = useState('');
  const [showPaywall, setShowPaywall] = useState(false);

  // Step 0 - single-choice selections
  const [targetReader, setTargetReader] = useState('女频');
  const [pov, setPov] = useState('第一视角');
  const [era, setEra] = useState('现代都市');
  const [genre, setGenre] = useState('言情');
  const [plot, setPlot] = useState('人与人的冲突');
  const [emotion, setEmotion] = useState('甜蜜/心动');
  const [character, setCharacter] = useState('普通上班族');
  const [structure, setStructure] = useState('起承转合');
  const [endingType, setEndingType] = useState('HE圆满');

  // Custom values + extended options
  const [customs, setCustoms] = useState<Record<string, string>>({});
  const [extras, setExtras] = useState<Record<string, string[]>>({});
  const [extraPrompt, setExtraPrompt] = useState('');

  const getOptions = (key: string): string[] => {
    return [...(OPTIONS[key as keyof typeof OPTIONS] || []), ...(extras[key] || [])];
  };

  const handleCustomSave = (key: string) => {
    const cv = customs[key];
    if (cv && cv.trim()) {
      // Add custom value to options list
      setExtras(prev => ({ ...prev, [key]: [...(prev[key] || []), cv.trim()] }));
      // Clear preset and select custom
      const setters: Record<string, (v: string) => void> = {
        targetReader: setTargetReader, pov: setPov, era: setEra, genre: setGenre,
        plot: setPlot, emotion: setEmotion, character: setCharacter, structure: setStructure, endingType: setEndingType,
      };
      setters[key]?.(cv.trim()); // Select the custom value
      setCustoms(prev => ({ ...prev, [key]: '' }));
    }
  };

  // Step 1 - Concepts
  const [concepts, setConcepts] = useState<Concept[]>([]);
  const [selectedConcept, setSelectedConcept] = useState<number>(-1);
  const [editingConcept, setEditingConcept] = useState<number>(-1);
  const [customTitle, setCustomTitle] = useState('');
  const [customSummary, setCustomSummary] = useState('');
  // Separate state for editing existing concepts (avoid conflict with custom add)
  const [editTitle, setEditTitle] = useState('');
  const [editSummary, setEditSummary] = useState('');

  // Step 2 - Outline
  const [characters, setCharacters] = useState<CharInfo[]>([]);
  const [plotPhases, setPlotPhases] = useState<PlotPhase[]>([]);

  // Step 3 - Content
  const [content, setContent] = useState('');
  const [copied, setCopied] = useState(false);
  const [totalWords, setTotalWords] = useState(0);

  const callAI = async (sys: string, usr: string): Promise<string> => {
    // Quota check
    if (!isLoggedIn) {
      setGenStatus('请先登录后再创作');
      setTimeout(() => setGenStatus(''), 2000);
      throw new Error('not logged in');
    }
    if (remainingQuota <= 0) {
      setShowPaywall(true);
      throw new Error('quota exceeded');
    }

    setGenerating(true);
    let result = '';
    try {
      const gen = streamDeepSeekChat([{ role: 'system', content: sys }, { role: 'user', content: usr }], 'deepseek-chat', { temperature: 0.8, max_tokens: 4096 });
      for await (const chunk of gen) { result += chunk; }
      setTotalWords(prev => prev + result.length);
      addUsage(result.length);
    } catch (e) {
      setGenerating(false);
      throw e;
    }
    setGenerating(false);
    return result;
  };

  const buildConfigPrompt = () => {
    return `目标读者：${targetReader}，视角：${pov}，时代背景：${era}，题材：${genre}，情节冲突：${plot}，情绪基调：${emotion}，角色类型：${character}，大纲结构：${structure}，结局倾向：${endingType}`;
  };

  const generateConcepts = async () => {
    setGenStatus('正在生成创意...');
    try {
      const result = await callAI(CONCEPT_PROMPT, `${buildConfigPrompt()}。${extraPrompt ? `补充：${extraPrompt}` : ''}`);
      try { const m = result.match(/\[[\s\S]*\]/); if (m) { setConcepts(JSON.parse(m[0]).slice(0, 3)); } }
      catch { setConcepts([{ title: '自定义创意', summary: result.slice(0, 300), tags: [genre, era] }]); }
      setSelectedConcept(-1); setCharacters([]); setPlotPhases([]); setContent('');
    } catch { setGenStatus('生成失败，请重试'); return; }
    setGenStatus('');
  };

  const generateOutline = async () => {
    if (selectedConcept < 0) return;
    setGenStatus('正在生成大纲...');
    try {
      const c = concepts[selectedConcept];
      const result = await callAI(OUTLINE_PROMPT, `创意：《${c?.title}》，摘要：${c?.summary}\n${buildConfigPrompt()}`);
      try { const m = result.match(/\{[\s\S]*\}/); if (m) { const p = JSON.parse(m[0]); setCharacters(p.characters || []); setPlotPhases(p.plot || []); } }
      catch { setPlotPhases([{ phase: '开篇爆炸', content: result.slice(0, 200) }, { phase: '发展推进', content: '' }, { phase: '高潮爆发', content: '' }, { phase: '收尾余韵', content: '' }]); }
      setContent('');
    } catch { setGenStatus('生成失败，请重试'); return; }
    setGenStatus('');
  };

  const baseContext = () => {
    const c = concepts[selectedConcept];
    const chars = characters.map(ch => `${ch.name}(${ch.role}):${ch.desc}`).join('；');
    const plots = plotPhases.map(p => `${p.phase}: ${p.content}`).join('\n');
    return { title: c?.title || '', chars, plots };
  };

  const generateContent = async () => {
    if (selectedConcept < 0) return;
    setGenStatus('正在生成正文...');
    try {
      const { title, chars, plots } = baseContext();
      const stylePrompt = SALT_SYSTEM_PROMPT + `\n请写完整短篇，包含开篇爆炸→发展推进→高潮爆发→收尾余韵。结局类型：${endingType}。3000-8000字。`;
      const result = await callAI(stylePrompt, `标题：《${title}》\n人物：${chars}\n大纲：\n${plots}\n偏好：${buildConfigPrompt()}\n请直接输出完整正文：`);
      setContent(result);
    } catch { setGenStatus('生成失败，请重试'); return; }
    setGenStatus('');
  };

  const polishContent = async () => {
    if (!content) return;
    setGenStatus('正在润色全文...');
    try {
      const result = await callAI(POLISH_PROMPT, `润色以下全文：\n\n${content}`);
      setContent(result);
    } catch { setGenStatus('润色失败，正文已保留，请重试'); return; }
    setGenStatus('');
  };

  const addCustomConcept = () => {
    if (customTitle.trim()) { setConcepts([...concepts, { title: customTitle, summary: customSummary || '自定义创意', tags: [genre, era] }]); setCustomTitle(''); setCustomSummary(''); }
  };

  const goNext = () => {
    if (step === 1 && selectedConcept < 0) return; // Must select concept
    if (step === 2 && characters.length === 0 && plotPhases.length === 0) return; // Must have outline
    if (step < 3) setStep(step + 1);
  };
  const goPrev = () => { if (step > 0) setStep(step - 1); };

  const handleComplete = () => {
    if (!content.trim()) return; // Don't submit empty work
    const workData = {
      title: concepts[selectedConcept]?.title || '短篇作品',
      content: content,
      genre: genre,
      wordCount: content.length,
    };
    localStorage.setItem('completed_work', JSON.stringify(workData));
    router.push('/complete');
  };

  return (
    <div className="flex flex-col h-[calc(100vh-64px)]">
      {/* Top bar */}
      <div className="border-b border-slate-200 bg-white px-6 py-3 flex items-center justify-between shrink-0">
        <h1 className="text-lg font-bold text-slate-900">创建短篇</h1>
        <div className="flex items-center gap-4 text-xs text-slate-400">
          <span>本次：{totalWords.toLocaleString()} 字</span>
          {isLoggedIn && (
            <span className={`flex items-center gap-1 ${remainingQuota <= 0 ? 'text-red-500 font-medium' : 'text-slate-400'}`}>
              <Zap className="w-3 h-3" />剩余：{Math.floor(remainingQuota / 1000)}k字
            </span>
          )}
        </div>
      </div>

      {/* Step nav */}
      <div className="bg-white border-b border-slate-100 px-6 py-2 shrink-0">
        <div className="flex items-center gap-1 max-w-4xl mx-auto">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center flex-1">
              <button onClick={() => { if (i <= step) setStep(i); }}
                className={`flex-1 text-center py-2 rounded-lg text-xs font-medium transition-all ${
                  i === step ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-md' : i < step ? 'bg-purple-50 text-purple-600' : 'text-slate-400'}`}>
                {i < step ? <Check className="w-3 h-3 inline mr-0.5" /> : null}{s}
              </button>
              {i < 3 && <div className={`w-4 h-px mx-0.5 ${i < step ? 'bg-purple-300' : 'bg-slate-200'}`} />}
            </div>
          ))}
        </div>
      </div>

      {/* Main scrollable */}
      <div className="flex-1 overflow-y-auto bg-slate-50">
        <div className="max-w-5xl mx-auto px-6 py-8">
          {/* ====== STEP 0: 选题与风格 ====== */}
          {step === 0 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-slate-800">选题与风格</h2>
              <div className="bg-white rounded-2xl border border-slate-200 p-8 space-y-5">
                <div className="grid grid-cols-2 gap-5">
                  <ChoiceRow label="目标读者" options={getOptions('targetReader')} value={targetReader} customValue={customs['targetReader'] || ''} onChange={setTargetReader} onCustomChange={v => setCustoms(p => ({...p, targetReader: v}))} onCustomSave={() => handleCustomSave('targetReader')} />
                  <ChoiceRow label="作品视角" options={getOptions('pov')} value={pov} customValue={customs['pov'] || ''} onChange={setPov} onCustomChange={v => setCustoms(p => ({...p, pov: v}))} onCustomSave={() => handleCustomSave('pov')} />
                </div>
                <ChoiceRow label="时代背景" options={getOptions('era')} value={era} customValue={customs['era'] || ''} onChange={setEra} onCustomChange={v => setCustoms(p => ({...p, era: v}))} onCustomSave={() => handleCustomSave('era')} />
                <ChoiceRow label="题材" options={getOptions('genre')} value={genre} customValue={customs['genre'] || ''} onChange={setGenre} onCustomChange={v => setCustoms(p => ({...p, genre: v}))} onCustomSave={() => handleCustomSave('genre')} />
                <ChoiceRow label="情节冲突" options={getOptions('plot')} value={plot} customValue={customs['plot'] || ''} onChange={setPlot} onCustomChange={v => setCustoms(p => ({...p, plot: v}))} onCustomSave={() => handleCustomSave('plot')} />
                <ChoiceRow label="情绪基调" options={getOptions('emotion')} value={emotion} customValue={customs['emotion'] || ''} onChange={setEmotion} onCustomChange={v => setCustoms(p => ({...p, emotion: v}))} onCustomSave={() => handleCustomSave('emotion')} />
                <ChoiceRow label="角色设定" options={getOptions('character')} value={character} customValue={customs['character'] || ''} onChange={setCharacter} onCustomChange={v => setCustoms(p => ({...p, character: v}))} onCustomSave={() => handleCustomSave('character')} />
                <ChoiceRow label="大纲结构" options={getOptions('structure')} value={structure} customValue={customs['structure'] || ''} onChange={setStructure} onCustomChange={v => setCustoms(p => ({...p, structure: v}))} onCustomSave={() => handleCustomSave('structure')} />
                <ChoiceRow label="结局倾向" options={getOptions('endingType')} value={endingType} customValue={customs['endingType'] || ''} onChange={setEndingType} onCustomChange={v => setCustoms(p => ({...p, endingType: v}))} onCustomSave={() => handleCustomSave('endingType')} />

                <div>
                  <label className="text-sm font-semibold text-slate-700 mb-2 flex justify-between"><span>补充信息（可选）</span><span className="text-xs text-slate-400 font-normal">{extraPrompt.length}/1000</span></label>
                  <textarea value={extraPrompt} onChange={e => setExtraPrompt(e.target.value.slice(0, 1000))}
                    placeholder="输入额外的提示词..."
                    rows={3} className="w-full px-4 py-3 text-sm border-2 border-slate-200 rounded-xl focus:outline-none focus:border-purple-400 resize-none" />
                </div>
              </div>
            </div>
          )}

          {/* ====== STEP 1: 生成创意/梗概 ====== */}
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-slate-800">生成创意/梗概</h2>
              <div className="bg-white rounded-2xl border border-slate-200 p-8 space-y-4">
                {concepts.length === 0 ? (
                  <div className="text-center py-12">
                    <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                    <p className="text-slate-400 mb-4">点击下方按钮生成创意</p>
                    <button onClick={generateConcepts} disabled={generating}
                      className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm font-semibold rounded-xl hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 transition-all shadow-md">
                      {generating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}生成创意
                    </button>
                    {genStatus && <p className="text-xs text-purple-600 mt-2">{genStatus}</p>}
                  </div>
                ) : (
                  <>
                    <p className="text-sm text-slate-500">点击卡片选择创意，可编辑修改，也可自定义添加</p>
                    {concepts.map((c, i) => (
                      <div key={i} onClick={() => { if (editingConcept !== i) setSelectedConcept(i); }}
                        className={`cursor-pointer rounded-xl p-5 border-2 transition-all ${selectedConcept === i ? 'border-purple-500 bg-purple-50' : 'border-slate-200 bg-white hover:border-purple-200'}`}>
                        {editingConcept === i ? (
                          <div className="space-y-2">
                            <input value={editTitle || c.title} onChange={e => setEditTitle(e.target.value)} className="w-full text-sm font-bold px-2 py-1 border rounded focus:outline-none" />
                            <textarea value={editSummary || c.summary} onChange={e => setEditSummary(e.target.value)} rows={3} className="w-full text-sm px-2 py-1 border rounded focus:outline-none resize-none" />
                            <button onClick={(e) => { e.stopPropagation(); const u = [...concepts]; u[i] = { ...u[i], title: editTitle || u[i].title, summary: editSummary || u[i].summary }; setConcepts(u); setEditingConcept(-1); }} className="text-xs text-purple-600 font-medium">保存</button>
                          </div>
                        ) : (
                          <>
                            <div className="flex items-start justify-between mb-2">
                              <h4 className="text-sm font-bold text-slate-800">{c.title}</h4>
                              <div className="flex gap-1">
                                <button onClick={(e) => { e.stopPropagation(); setEditingConcept(i); setEditTitle(c.title); setEditSummary(c.summary); }} className="p-1 text-slate-400 hover:text-purple-600"><Edit3 className="w-3.5 h-3.5" /></button>
                                {selectedConcept === i && <Check className="w-5 h-5 text-purple-600" />}
                              </div>
                            </div>
                            <p className="text-xs text-slate-500 leading-relaxed mb-2">{c.summary}</p>
                            <div className="flex gap-1">{c.tags.map(t => <span key={t} className="px-2 py-0.5 bg-slate-100 text-slate-500 text-[10px] rounded-full">{t}</span>)}</div>
                          </>
                        )}
                      </div>
                    ))}
                    <div className="flex gap-2 items-center pt-2">
                      <input value={customTitle} onChange={e => setCustomTitle(e.target.value)} placeholder="自定义标题..." className="flex-1 text-xs px-3 py-2 border rounded-lg focus:outline-none focus:border-purple-400" />
                      <button onClick={addCustomConcept} className="px-3 py-2 text-xs bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200"><Plus className="w-3.5 h-3.5" /></button>
                    </div>
                    <div className="flex justify-center pt-2">
                      <button onClick={generateConcepts} disabled={generating}
                        className="inline-flex items-center gap-2 px-6 py-2.5 text-sm text-purple-600 bg-purple-50 rounded-lg hover:bg-purple-100 disabled:opacity-50">
                        <RefreshCw className={`w-4 h-4 ${generating ? 'animate-spin' : ''}`} />重新生成</button>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          {/* ====== STEP 2: 情节大纲 ====== */}
          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-slate-800">情节大纲</h2>
              {selectedConcept >= 0 && (
                <div className="bg-white rounded-2xl border border-slate-200 p-4 text-sm">
                  <span className="text-slate-400">创意：</span><span className="font-medium text-slate-800">{concepts[selectedConcept]?.title}</span>
                </div>
              )}
              {characters.length === 0 && plotPhases.length === 0 ? (
                <div className="text-center py-12 text-slate-400"><p className="mb-4">点击下方按钮生成</p></div>
              ) : (
                <div className="space-y-4">
                  {characters.length > 0 && (
                    <div className="bg-white rounded-2xl border border-slate-200 p-6">
                      <h3 className="text-sm font-bold text-slate-700 mb-3">人物设定</h3>
                      {characters.map((ch, i) => (
                        <div key={i} className="mb-2 flex items-start gap-2 text-sm">
                          <input value={ch.name} onChange={e => { const u = [...characters]; u[i] = { ...u[i], name: e.target.value }; setCharacters(u); }} className="w-24 font-semibold bg-transparent border-b border-transparent hover:border-slate-200 focus:border-purple-400 focus:outline-none" />
                          <input value={ch.role} onChange={e => { const u = [...characters]; u[i] = { ...u[i], role: e.target.value }; setCharacters(u); }} className="w-16 text-slate-400 bg-transparent border-b border-transparent hover:border-slate-200 focus:border-purple-400 focus:outline-none" />
                          <span className="text-slate-300">—</span>
                          <input value={ch.desc} onChange={e => { const u = [...characters]; u[i] = { ...u[i], desc: e.target.value }; setCharacters(u); }} className="flex-1 text-slate-600 bg-transparent border-b border-transparent hover:border-slate-200 focus:border-purple-400 focus:outline-none" />
                        </div>
                      ))}
                    </div>
                  )}
                  {plotPhases.length > 0 && (
                    <div className="bg-white rounded-2xl border border-slate-200 p-6">
                      <h3 className="text-sm font-bold text-slate-700 mb-3">大纲（{structure}）</h3>
                      {plotPhases.map((p, i) => (
                        <div key={i} className="mb-3">
                          <span className="inline-block px-2 py-0.5 bg-purple-100 text-purple-700 text-xs font-medium rounded-full mb-1">{p.phase}</span>
                          <textarea value={p.content} onChange={e => { const u = [...plotPhases]; u[i] = { ...u[i], content: e.target.value }; setPlotPhases(u); }}
                            className="w-full text-sm text-slate-600 bg-transparent border border-transparent hover:border-slate-200 focus:border-purple-300 rounded-lg p-2 resize-none focus:outline-none" rows={2} />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
              <div className="flex justify-center">
                <button onClick={generateOutline} disabled={generating}
                  className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm font-semibold rounded-xl hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 transition-all shadow-md">
                  {generating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                  {characters.length > 0 ? '重新生成大纲' : '生成情节大纲'}</button>
              </div>
              {genStatus && <p className="text-center text-xs text-purple-600">{genStatus}</p>}
            </div>
          )}

          {/* ====== STEP 3: 生成正文 ====== */}
          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-slate-800">生成正文</h2>

              {!content ? (
                <div className="text-center py-12">
                  <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <p className="text-slate-400 mb-1">结局倾向：{endingType}</p>
                  <p className="text-slate-400 text-xs mb-4">正文将自动以{endingType}收尾</p>
                </div>
              ) : (
                <div className="bg-white rounded-2xl border border-slate-200 p-8">
                  {selectedConcept >= 0 && <h1 className="text-xl font-bold text-slate-900 mb-6 text-center">{concepts[selectedConcept]?.title}</h1>}
                  <textarea value={content} onChange={e => setContent(e.target.value)}
                    className="w-full text-sm leading-relaxed text-slate-700 resize-none focus:outline-none"
                    style={{ fontFamily: 'Georgia, "Noto Serif SC", serif' }} rows={Math.max(20, content.split('\n').length)} />
                  <div className="flex items-center justify-between mt-3 text-xs text-slate-400">
                    <span>{content.length} 字</span><span>结局：{endingType}</span>
                  </div>
                </div>
              )}

              <div className="flex justify-center gap-3">
                <button onClick={generateContent} disabled={generating}
                  className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm font-semibold rounded-xl hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 transition-all shadow-md">
                  {generating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                  {content ? '重新生成正文' : '生成正文'}</button>
                {content && (
                  <>
                    <button onClick={polishContent} disabled={generating}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-sm font-semibold rounded-xl hover:from-amber-600 hover:to-orange-600 disabled:opacity-50 transition-all shadow-md">
                      <Sparkles className="w-4 h-4" />一键润色</button>
                    <button onClick={async () => { await navigator.clipboard.writeText(content); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 text-sm font-medium text-slate-600 rounded-xl hover:bg-slate-50">
                      {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}{copied ? '已复制' : '复制全文'}</button>
                    <button onClick={() => { const b = new Blob([content], { type: 'text/plain' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `${concepts[selectedConcept]?.title || '短篇'}.txt`; a.click(); }}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 text-sm font-medium text-slate-600 rounded-xl hover:bg-slate-50">
                      <Download className="w-4 h-4" />下载TXT</button>
                  </>
                )}
              </div>
              {genStatus && <p className="text-center text-xs text-purple-600 mt-2 flex items-center justify-center gap-1"><Loader2 className="w-3 h-3 animate-spin" />{genStatus}</p>}
            </div>
          )}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-200 bg-white px-6 py-3 shrink-0 flex items-center justify-between">
        <button onClick={goPrev} disabled={step === 0}
          className="flex items-center gap-1.5 px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-xl disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
          <ArrowLeft className="w-4 h-4" /> 上一步</button>
        <span className="text-xs text-slate-400">{step + 1} / 4</span>
        {step < 3 ? (
          <button onClick={goNext}
            className="flex items-center gap-1.5 px-6 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm font-semibold rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all">
            下一步 <ArrowRight className="w-4 h-4" /></button>
        ) : (
          <button onClick={handleComplete}
            className="flex items-center gap-1.5 px-6 py-2.5 bg-gradient-to-r from-green-600 to-green-700 text-white text-sm font-semibold rounded-xl hover:from-green-700 hover:to-green-800 transition-all">
            <Sparkles className="w-4 h-4" /> 完成，去投稿</button>
        )}
      </div>

      {/* Paywall Modal */}
      {showPaywall && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-2xl p-8 max-w-sm mx-4 text-center">
            <AlertTriangle className="w-12 h-12 text-amber-500 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-900 mb-2">免费额度已用完</h3>
            <p className="text-sm text-slate-500 mb-2">新用户免费3万字额度，您已全部使用。</p>
            <p className="text-sm text-slate-500 mb-6">升级会员即可不限次数使用。</p>
            <div className="space-y-3">
              <button onClick={() => router.push('/pricing')}
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-sm font-semibold rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all shadow-md">
                <Zap className="w-4 h-4 inline mr-1" /> 升级会员 ¥19.9/月
              </button>
              <button onClick={() => setShowPaywall(false)}
                className="w-full py-2.5 text-sm text-slate-500 hover:text-slate-700">
                稍后再说
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function CreationWizard() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-[calc(100vh-64px)]"><Loader2 className="w-8 h-8 animate-spin text-purple-500" /></div>}>
      <WizardContent />
    </Suspense>
  );
}
