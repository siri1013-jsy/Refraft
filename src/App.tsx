/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { 
  Layout, 
  Plus, 
  Trash2, 
  Copy, 
  Check, 
  Sparkles, 
  ArrowRight, 
  Briefcase, 
  GraduationCap, 
  Code, 
  FileText, 
  Info,
  ExternalLink,
  ChevronRight,
  Upload,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

interface Experience {
  id: string;
  content: string;
}

interface Project {
  id: string;
  content: string;
}

interface ResumeDraft {
  summary: string;
  education: string;
  experience: string[];
  projects: string[];
  skills: string;
}

interface Analysis {
  focus: string;
  adjustments: string;
  weakened: string;
}

// --- Components ---

const InputSection = ({ onGenerate }: { onGenerate: (data: any) => void }) => {
  const [targetJob, setTargetJob] = useState({ title: '', company: '', jd: '' });
  const [education, setEducation] = useState('');
  const [experiences, setExperiences] = useState<Experience[]>([{ id: '1', content: '' }]);
  const [projects, setProjects] = useState<Project[]>([{ id: '1', content: '' }]);
  const [skills, setSkills] = useState('');
  const [notes, setNotes] = useState('');
  const [isParsing, setIsParsing] = useState(false);
  const [highlightKey, setHighlightKey] = useState(0);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsParsing(true);
    // Simulate parsing logic
    setTimeout(() => {
      setEducation("北京邮电大学 | 计算机科学与技术 | 本科 | 2021.09 - 2025.06");
      setExperiences([
        { id: '1', content: "字节跳动 - 后端开发实习生 | 2023.06 - 2023.12\n负责电商业务核心链路优化，提升了系统稳定性。" },
        { id: '2', content: "某初创公司 - 全栈开发 | 2022.07 - 2022.12\n独立完成了一个小程序从 0 到 1 的开发与上线。" }
      ]);
      setProjects([
        { id: '1', content: "分布式秒杀系统 | 个人项目\n使用 Spring Boot + Redis 解决了高并发下的超卖问题。" }
      ]);
      setSkills("Java, Python, Go, MySQL, Redis, Docker, Kubernetes");
      setIsParsing(false);
      setHighlightKey(prev => prev + 1);
    }, 2000);
  };

  const addExperience = () => {
    if (experiences.length < 3) {
      setExperiences([...experiences, { id: Date.now().toString(), content: '' }]);
    }
  };

  const updateExperience = (id: string, content: string) => {
    setExperiences(experiences.map(e => e.id === id ? { ...e, content } : e));
  };

  const removeExperience = (id: string) => {
    if (experiences.length > 1) {
      setExperiences(experiences.filter(e => e.id !== id));
    }
  };

  const addProject = () => {
    if (projects.length < 2) {
      setProjects([...projects, { id: Date.now().toString(), content: '' }]);
    }
  };

  const updateProject = (id: string, content: string) => {
    setProjects(projects.map(p => p.id === id ? { ...p, content } : p));
  };

  const removeProject = (id: string) => {
    if (projects.length > 1) {
      setProjects(projects.filter(p => p.id !== id));
    }
  };

  const handleSubmit = () => {
    onGenerate({
      targetJob,
      education,
      experiences: experiences.map(e => e.content),
      projects: projects.map(p => p.content),
      skills,
      notes
    });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      <motion.div variants={itemVariants} className="space-y-2">
        <h2 className="text-2xl font-bold text-slate-900">输入目标岗位与基础信息</h2>
        <p className="text-slate-500 text-sm">请提供尽可能详细的信息，以便 AI 生成更精准的简历。</p>
      </motion.div>

      <div className="space-y-6">
        {/* Resume Upload */}
        <motion.div variants={itemVariants} className="glass-card p-6 space-y-4">
          <div className="flex items-center gap-2 text-brand-600 mb-2">
            <Upload size={18} />
            <span className="font-bold text-sm uppercase tracking-wider">快速开始：上传已有简历</span>
          </div>
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="upload-zone"
          >
            {isParsing ? (
              <div className="flex flex-col items-center gap-2">
                <Loader2 size={32} className="text-brand-500 animate-spin" />
                <span className="text-sm font-medium text-slate-600">正在智能解析简历内容...</span>
              </div>
            ) : (
              <>
                <div className="w-12 h-12 rounded-full bg-brand-50 flex items-center justify-center text-brand-500">
                  <Upload size={24} />
                </div>
                <div className="text-center">
                  <p className="text-sm font-bold text-slate-700">点击或拖拽简历文件到此处</p>
                  <p className="text-xs text-slate-400 mt-1">支持 PDF, Word, JPG 格式 (AI 将自动识别并填充下方模块)</p>
                </div>
              </>
            )}
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept=".pdf,.doc,.docx,.jpg,.png"
              onChange={handleFileUpload}
            />
          </div>
        </motion.div>

        {/* Target Job */}
        <motion.div variants={itemVariants} className="glass-card p-6 space-y-4">
          <div className="flex items-center gap-2 text-brand-600 mb-2">
            <Briefcase size={18} />
            <span className="font-bold text-sm uppercase tracking-wider">目标岗位</span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 ml-1">岗位名称</label>
              <input 
                type="text" 
                placeholder="例如：后端开发工程师" 
                className="input-field"
                value={targetJob.title}
                onChange={(e) => setTargetJob({ ...targetJob, title: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 ml-1">公司名称</label>
              <input 
                type="text" 
                placeholder="例如：字节跳动" 
                className="input-field"
                value={targetJob.company}
                onChange={(e) => setTargetJob({ ...targetJob, company: e.target.value })}
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-500 ml-1">岗位描述 (JD)</label>
            <textarea 
              placeholder="粘贴目标岗位的任职要求、岗位职责等内容..." 
              className="input-field min-h-[120px] resize-none"
              value={targetJob.jd}
              onChange={(e) => setTargetJob({ ...targetJob, jd: e.target.value })}
            />
          </div>
        </motion.div>

        {/* Education */}
        <motion.div variants={itemVariants} className="glass-card p-6 space-y-4">
          <div className="flex items-center gap-2 text-brand-600 mb-2">
            <GraduationCap size={18} />
            <span className="font-bold text-sm uppercase tracking-wider">教育背景</span>
          </div>
          <textarea 
            key={`edu-${highlightKey}`}
            placeholder="学校、专业、学位、在校时间、主修课程等..." 
            className={`input-field min-h-[80px] resize-none ${highlightKey > 0 ? 'animate-highlight' : ''}`}
            value={education}
            onChange={(e) => setEducation(e.target.value)}
          />
        </motion.div>

        {/* Experience */}
        <motion.div variants={itemVariants} className="glass-card p-6 space-y-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-brand-600">
              <Layout size={18} />
              <span className="font-bold text-sm uppercase tracking-wider">工作/实习经历 (最多3条)</span>
            </div>
            {experiences.length < 3 && (
              <button onClick={addExperience} className="text-brand-600 hover:text-brand-700 p-1 transition-colors">
                <Plus size={20} />
              </button>
            )}
          </div>
          <div className="space-y-4">
            {experiences.map((exp, index) => (
              <div key={exp.id} className="relative group">
                <textarea 
                  key={`exp-${exp.id}-${highlightKey}`}
                  placeholder={`经历 ${index + 1}：公司、职位、时间、核心产出与职责...`} 
                  className={`input-field min-h-[100px] resize-none pr-10 ${highlightKey > 0 ? 'animate-highlight' : ''}`}
                  value={exp.content}
                  onChange={(e) => updateExperience(exp.id, e.target.value)}
                />
                {experiences.length > 1 && (
                  <button 
                    onClick={() => removeExperience(exp.id)}
                    className="absolute top-3 right-3 text-slate-300 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Projects */}
        <motion.div variants={itemVariants} className="glass-card p-6 space-y-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-brand-600">
              <Code size={18} />
              <span className="font-bold text-sm uppercase tracking-wider">项目经历 (最多2条)</span>
            </div>
            {projects.length < 2 && (
              <button onClick={addProject} className="text-brand-600 hover:text-brand-700 p-1 transition-colors">
                <Plus size={20} />
              </button>
            )}
          </div>
          <div className="space-y-4">
            {projects.map((proj, index) => (
              <div key={proj.id} className="relative group">
                <textarea 
                  key={`proj-${proj.id}-${highlightKey}`}
                  placeholder={`项目 ${index + 1}：项目名称、角色、技术栈、核心功能与成果...`} 
                  className={`input-field min-h-[100px] resize-none pr-10 ${highlightKey > 0 ? 'animate-highlight' : ''}`}
                  value={proj.content}
                  onChange={(e) => updateProject(proj.id, e.target.value)}
                />
                {projects.length > 1 && (
                  <button 
                    onClick={() => removeProject(proj.id)}
                    className="absolute top-3 right-3 text-slate-300 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Skills & Notes */}
        <div className="grid grid-cols-2 gap-4">
          <motion.div variants={itemVariants} className="glass-card p-6 space-y-4">
            <div className="flex items-center gap-2 text-brand-600 mb-2">
              <Sparkles size={18} />
              <span className="font-bold text-sm uppercase tracking-wider">技能证书</span>
            </div>
            <textarea 
              key={`skills-${highlightKey}`}
              placeholder="技术栈、语言能力、证书等..." 
              className={`input-field min-h-[80px] resize-none ${highlightKey > 0 ? 'animate-highlight' : ''}`}
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
            />
          </motion.div>
          <motion.div variants={itemVariants} className="glass-card p-6 space-y-4">
            <div className="flex items-center gap-2 text-brand-600 mb-2">
              <Info size={18} />
              <span className="font-bold text-sm uppercase tracking-wider">补充说明</span>
            </div>
            <textarea 
              placeholder="其他你想让 AI 知道的信息..." 
              className="input-field min-h-[80px] resize-none"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </motion.div>
        </div>

        <motion.button 
          variants={itemVariants}
          onClick={handleSubmit}
          className="btn-primary w-full py-4 text-lg flex items-center justify-center gap-3 mt-4"
        >
          生成定制简历草稿 <ArrowRight size={20} />
        </motion.button>
      </div>
    </motion.div>
  );
};

const ResultSection = ({ 
  draft, 
  analysis, 
  isGenerating 
}: { 
  draft: ResumeDraft | null, 
  analysis: Analysis | null,
  isGenerating: boolean 
}) => {
  const [copiedModule, setCopiedModule] = useState<string | null>(null);

  const copyToClipboard = (text: string, moduleName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedModule(moduleName);
    setTimeout(() => setCopiedModule(null), 2000);
  };

  if (isGenerating) {
    return (
      <div className="h-full min-h-[600px] flex flex-col items-center justify-center space-y-6 text-center">
        <div className="relative">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-20 h-20 border-4 border-brand-100 border-t-brand-500 rounded-full"
          />
          <motion.div 
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute inset-0 flex items-center justify-center text-brand-500"
          >
            <Sparkles size={32} />
          </motion.div>
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-slate-800">AI 正在深度重塑您的简历...</h3>
          <p className="text-slate-500">正在解析岗位需求并匹配您的核心经历</p>
        </div>
      </div>
    );
  }

  if (!draft || !analysis) {
    return (
      <div className="h-full min-h-[600px] flex flex-col items-center justify-center space-y-6 text-center border-2 border-dashed border-slate-200 rounded-3xl bg-slate-50/30">
        <div className="w-20 h-20 rounded-3xl bg-white shadow-sm flex items-center justify-center text-slate-300">
          <FileText size={40} />
        </div>
        <div className="space-y-2 max-w-xs">
          <h3 className="text-lg font-bold text-slate-400">暂无生成结果</h3>
          <p className="text-sm text-slate-400">在左侧输入信息并点击生成按钮，AI 将为您定制专属简历草稿。</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="space-y-8"
    >
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">岗位定制简历草稿</h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-brand-50/50 border border-brand-100 p-4 rounded-2xl space-y-2">
            <div className="text-[10px] font-bold text-brand-600 uppercase tracking-wider">本版重点强调</div>
            <p className="text-xs text-slate-600 leading-relaxed">{analysis.focus}</p>
          </div>
          <div className="bg-blue-50/50 border border-blue-100 p-4 rounded-2xl space-y-2">
            <div className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">本版针对性调整</div>
            <p className="text-xs text-slate-600 leading-relaxed">{analysis.adjustments}</p>
          </div>
          <div className="bg-slate-100/50 border border-slate-200 p-4 rounded-2xl space-y-2">
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">本版已弱化内容</div>
            <p className="text-xs text-slate-500 leading-relaxed">{analysis.weakened}</p>
          </div>
        </div>
      </div>

      <div className="resume-card space-y-8 relative group">
        <button 
          onClick={() => copyToClipboard(Object.values(draft).join('\n\n'), 'all')}
          className="absolute top-6 right-6 flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-brand-600 transition-colors"
        >
          {copiedModule === 'all' ? <Check size={14} /> : <Copy size={14} />}
          {copiedModule === 'all' ? '已复制全文' : '复制全文'}
        </button>

        {/* Summary */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-brand-600 uppercase tracking-widest">个人总结</h3>
            <button onClick={() => copyToClipboard(draft.summary, 'summary')} className="text-slate-300 hover:text-brand-500 transition-colors">
              {copiedModule === 'summary' ? <Check size={14} /> : <Copy size={14} />}
            </button>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed font-medium">{draft.summary}</p>
        </section>

        {/* Education */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-brand-600 uppercase tracking-widest">教育背景</h3>
            <button onClick={() => copyToClipboard(draft.education, 'edu')} className="text-slate-300 hover:text-brand-500 transition-colors">
              {copiedModule === 'edu' ? <Check size={14} /> : <Copy size={14} />}
            </button>
          </div>
          <p className="text-sm text-slate-700 whitespace-pre-line leading-relaxed">{draft.education}</p>
        </section>

        {/* Experience */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-brand-600 uppercase tracking-widest">工作/实习经历</h3>
            <button onClick={() => copyToClipboard(draft.experience.join('\n\n'), 'exp')} className="text-slate-300 hover:text-brand-500 transition-colors">
              {copiedModule === 'exp' ? <Check size={14} /> : <Copy size={14} />}
            </button>
          </div>
          <div className="space-y-6">
            {draft.experience.map((exp, i) => (
              <p key={i} className="text-sm text-slate-700 whitespace-pre-line leading-relaxed border-l-2 border-slate-100 pl-4">{exp}</p>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-brand-600 uppercase tracking-widest">项目经历</h3>
            <button onClick={() => copyToClipboard(draft.projects.join('\n\n'), 'proj')} className="text-slate-300 hover:text-brand-500 transition-colors">
              {copiedModule === 'proj' ? <Check size={14} /> : <Copy size={14} />}
            </button>
          </div>
          <div className="space-y-6">
            {draft.projects.map((proj, i) => (
              <p key={i} className="text-sm text-slate-700 whitespace-pre-line leading-relaxed border-l-2 border-slate-100 pl-4">{proj}</p>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-brand-600 uppercase tracking-widest">技能与证书</h3>
            <button onClick={() => copyToClipboard(draft.skills, 'skills')} className="text-slate-300 hover:text-brand-500 transition-colors">
              {copiedModule === 'skills' ? <Check size={14} /> : <Copy size={14} />}
            </button>
          </div>
          <p className="text-sm text-slate-700 whitespace-pre-line leading-relaxed">{draft.skills}</p>
        </section>
      </div>
    </motion.div>
  );
};

type View = 'home' | 'workspace' | 'intro' | 'tutorial' | 'examples';

const Navbar = ({ currentView, setView }: { currentView: View, setView: (v: View) => void }) => (
  <nav className="fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md border-b border-slate-200/60 z-50 flex items-center px-6 md:px-12 justify-between">
    <div className="flex items-center gap-8">
      <button onClick={() => setView('home')} className="text-xl font-bold tracking-tight text-slate-900 hover:text-brand-600 transition-colors">Redraft</button>
      <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-500">
        <button 
          onClick={() => setView('intro')} 
          className={`transition-colors ${currentView === 'intro' ? 'text-brand-600' : 'hover:text-brand-600'}`}
        >产品介绍</button>
        <button 
          onClick={() => setView('tutorial')} 
          className={`transition-colors ${currentView === 'tutorial' ? 'text-brand-600' : 'hover:text-brand-600'}`}
        >如何使用</button>
        <button 
          onClick={() => setView('examples')} 
          className={`transition-colors ${currentView === 'examples' ? 'text-brand-600' : 'hover:text-brand-600'}`}
        >示例</button>
      </div>
    </div>
    <button onClick={() => setView('workspace')} className="btn-primary text-sm py-2">开始生成</button>
  </nav>
);

const Hero = ({ onStart, onViewExamples }: { onStart: () => void, onViewExamples: () => void }) => (
  <section className="relative pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center overflow-hidden">
    {/* Animated Background Gradient */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-40">
      <motion.div 
        animate={{ 
          scale: [1, 1.4, 1],
          rotate: [0, 120, 0],
          x: [-50, 50, -50]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-brand-200/50 rounded-full blur-[140px]"
      />
      <motion.div 
        animate={{ 
          scale: [1.4, 1, 1.4],
          rotate: [120, 0, 120],
          x: [50, -50, 50]
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-blue-200/40 rounded-full blur-[120px]"
      />
    </div>

    <motion.div 
      initial={{ opacity: 0, x: -40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 border border-brand-100 text-brand-600 text-xs font-bold mb-8"
      >
        <Sparkles size={14} className="animate-pulse" />
        <span>AI 驱动的简历重塑工具</span>
      </motion.div>
      <h1 className="text-8xl font-bold text-slate-900 mb-6 tracking-tighter leading-[1]">
        Redraft
      </h1>
      <h2 className="text-4xl font-semibold text-slate-700 mb-8 tracking-tight">
        根据 JD 生成岗位定制简历草稿
      </h2>
      <p className="text-xl text-slate-500 mb-12 leading-relaxed max-w-lg">
        直接粘贴你已有的经历和项目内容，系统将深度解析岗位需求，为你生成一份高匹配度的专业简历草稿。
      </p>
      <div className="flex flex-wrap gap-5">
        <motion.button 
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={onStart} 
          className="btn-primary px-10 py-5 text-xl flex items-center gap-3 shadow-2xl shadow-brand-500/40"
        >
          开始生成 <ArrowRight size={22} />
        </motion.button>
        <motion.button 
          whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,1)' }}
          whileTap={{ scale: 0.98 }}
          onClick={onViewExamples} 
          className="btn-secondary px-10 py-5 text-xl border-slate-200"
        >
          查看示例
        </motion.button>
      </div>
    </motion.div>
    
    <motion.div 
      initial={{ opacity: 0, scale: 0.85, rotateY: 15 }}
      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
      transition={{ duration: 1.2, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
      className="relative perspective-2000 hidden lg:block"
    >
      <motion.div 
        animate={{ 
          y: [0, -15, 0],
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="glass-card p-6 rotate-1 shadow-[0_40px_80px_-15px_rgba(0,0,0,0.1)] border-white/50 bg-white/70 backdrop-blur-2xl"
      >
        <div className="flex gap-6 mb-6">
          <div className="w-1/3 h-64 bg-slate-50/90 rounded-2xl border border-slate-100 p-5">
            <div className="w-full h-3 bg-slate-200 rounded-full mb-4" />
            <div className="w-2/3 h-3 bg-slate-100 rounded-full mb-8" />
            <div className="space-y-3">
              <div className="w-full h-2 bg-slate-100/60 rounded-full" />
              <div className="w-full h-2 bg-slate-100/60 rounded-full" />
              <div className="w-4/5 h-2 bg-slate-100/60 rounded-full" />
            </div>
          </div>
          <div className="w-2/3 h-64 bg-white rounded-2xl border border-slate-100 p-6 shadow-inner">
            <div className="flex justify-between items-center mb-6">
              <div className="w-32 h-5 bg-brand-100/80 rounded-full" />
              <div className="w-16 h-4 bg-slate-100 rounded-full" />
            </div>
            <div className="space-y-4">
              <div className="w-full h-3 bg-slate-50 rounded-full" />
              <div className="w-full h-3 bg-slate-50 rounded-full" />
              <div className="w-3/4 h-3 bg-slate-50 rounded-full" />
              <div className="pt-4 border-t border-slate-50">
                <div className="w-full h-2 bg-slate-50/80 rounded-full" />
                <div className="w-full h-2 bg-slate-50/80 rounded-full" />
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-center">
          <motion.div 
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="px-6 py-2 bg-brand-500 text-white text-xs font-bold rounded-full shadow-xl shadow-brand-500/30"
          >
            精准匹配 · 智能重塑
          </motion.div>
        </div>
      </motion.div>
      
      {/* Floating UI Elements */}
      <motion.div 
        animate={{ 
          y: [0, 20, 0],
          x: [0, 10, 0]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute -top-12 -left-12 glass-card p-4 shadow-2xl border-white/60"
      >
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-bold text-slate-700 tracking-tight">匹配度 98%</span>
        </div>
      </motion.div>
      
      <motion.div 
        animate={{ 
          y: [0, -20, 0],
          x: [0, -10, 0]
        }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute -bottom-8 -right-8 glass-card p-4 shadow-2xl border-white/60"
      >
        <div className="flex items-center gap-3">
          <Sparkles size={16} className="text-brand-500" />
          <span className="text-xs font-bold text-slate-700 tracking-tight">已优化 12 处描述</span>
        </div>
      </motion.div>
    </motion.div>

    {/* Scroll Down Indicator */}
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2, duration: 1 }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-400"
    >
      <span className="text-[10px] font-bold uppercase tracking-[0.2em]">向下滚动探索</span>
      <motion.div 
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="w-px h-12 bg-gradient-to-b from-slate-300 to-transparent"
      />
    </motion.div>
  </section>
);

const IntroView = () => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
    className="pt-32 pb-20 px-6 md:px-12 max-w-4xl mx-auto space-y-16"
  >
    <div className="text-center space-y-4">
      <h2 className="text-4xl font-bold text-slate-900">产品介绍</h2>
      <p className="text-xl text-slate-500">Redraft 是您求职路上的 AI 简历专家</p>
    </div>
    
    <div className="grid md:grid-cols-2 gap-8">
      {[
        { icon: <Sparkles size={24} />, title: "智能解析 JD", desc: "深度提取目标岗位的核心关键词、技能要求和业务背景，确保简历内容直击痛点。", color: "text-brand-600", bg: "bg-brand-50" },
        { icon: <Layout size={24} />, title: "动态重组经历", desc: "不再是简单的修改，而是根据岗位权重重新排列和改写您的经历，突出最相关的产出。", color: "text-blue-600", bg: "bg-blue-50" },
        { icon: <Check size={24} />, title: "真实不虚构", desc: "我们坚持基于您的原始素材进行优化，绝不虚构任何经历，保证简历的真实性与可信度。", color: "text-emerald-600", bg: "bg-emerald-50" },
        { icon: <FileText size={24} />, title: "专业 SaaS 体验", desc: "极简、干净、高效的界面设计，让您专注于内容本身，告别繁琐的排版困扰。", color: "text-slate-600", bg: "bg-slate-50" }
      ].map((item, i) => (
        <motion.div 
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className="glass-card p-8 space-y-4"
        >
          <div className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center ${item.color}`}>
            {item.icon}
          </div>
          <h3 className="text-xl font-bold text-slate-800">{item.title}</h3>
          <p className="text-slate-500 leading-relaxed">{item.desc}</p>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

const TutorialView = () => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
    className="pt-32 pb-20 px-6 md:px-12 max-w-4xl mx-auto space-y-16"
  >
    <div className="text-center space-y-4">
      <h2 className="text-4xl font-bold text-slate-900">如何使用</h2>
      <p className="text-xl text-slate-500">三步完成一份高质量的岗位定制简历</p>
    </div>

    <div className="space-y-12">
      {[
        { step: "01", title: "粘贴目标岗位 JD", desc: "将你想投递的岗位描述完整粘贴到输入框中，包括任职要求和岗位职责。" },
        { step: "02", title: "输入原始经历素材", desc: "不需要精细排版，直接粘贴你过去的旧简历内容或项目笔记，AI 会自动识别核心信息。" },
        { step: "03", title: "一键生成并微调", desc: "点击生成按钮，获取 AI 优化后的草稿。根据系统给出的调整建议，进行最后的个性化修改。" }
      ].map((item, i) => (
        <motion.div 
          key={i} 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.2 }}
          className="flex gap-8 items-start"
        >
          <div className="text-5xl font-black text-slate-200 tabular-nums">{item.step}</div>
          <div className="space-y-2 pt-2">
            <h3 className="text-2xl font-bold text-slate-800">{item.title}</h3>
            <p className="text-lg text-slate-500 leading-relaxed">{item.desc}</p>
          </div>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

const ExamplesView = () => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="pt-32 pb-20 px-6 md:px-12 max-w-6xl mx-auto space-y-16"
  >
    <div className="text-center space-y-4">
      <h2 className="text-4xl font-bold text-slate-900">示例展示</h2>
      <p className="text-xl text-slate-500">看看 Redraft 是如何优化简历的</p>
    </div>

    <div className="grid md:grid-cols-2 gap-12">
      <div className="space-y-6">
        <h3 className="text-xl font-bold text-slate-400 uppercase tracking-widest text-center">优化前 (原始素材)</h3>
        <div className="glass-card p-8 bg-slate-50/50 border-dashed min-h-[400px]">
          <div className="space-y-4 text-sm text-slate-400 italic">
            <p>“在学校参加过一个电商项目，主要负责写代码。”</p>
            <p>“用过 Java 和 MySQL，做了一个登录功能。”</p>
            <p>“实习的时候帮老板整理过文档，也写过一点简单的接口。”</p>
            <p>“JD 要求：熟悉高并发，有分布式开发经验。”</p>
          </div>
        </div>
      </div>
      <div className="space-y-6">
        <h3 className="text-xl font-bold text-brand-500 uppercase tracking-widest text-center">优化后 (Redraft 生成)</h3>
        <div className="resume-card min-h-[400px] border-brand-100 shadow-brand-500/10">
          <div className="space-y-6">
            <div>
              <h4 className="text-xs font-bold text-brand-600 mb-2">项目经历</h4>
              <p className="text-sm text-slate-700 font-bold mb-1">分布式电商秒杀系统设计</p>
              <p className="text-xs text-slate-500 leading-relaxed">
                - 针对高并发场景，采用 Redis 缓存预热及 RabbitMQ 消息队列实现请求削峰。<br />
                - 独立完成核心下单接口开发，通过分布式锁解决超卖问题，支撑 QPS 提升至 2000+。
              </p>
            </div>
            <div>
              <h4 className="text-xs font-bold text-brand-600 mb-2">工作经历</h4>
              <p className="text-sm text-slate-700 font-bold mb-1">后端开发实习生 | 某互联网公司</p>
              <p className="text-xs text-slate-500 leading-relaxed">
                - 深度参与微服务架构下的接口优化，通过 SQL 索引调优将核心查询延迟降低 40%。<br />
                - 负责技术文档的系统化梳理，提升了团队 20% 的协作效率。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </motion.div>
);

const WorkspaceView = ({ 
  isGenerating, 
  draft, 
  analysis, 
  onGenerate 
}: { 
  isGenerating: boolean, 
  draft: ResumeDraft | null, 
  analysis: Analysis | null, 
  onGenerate: (data: any) => void 
}) => (
  <div className="max-w-7xl mx-auto px-6 md:px-12 pt-32 pb-32 grid lg:grid-cols-12 gap-12 items-start">
    <div className="lg:col-span-5">
      <InputSection onGenerate={onGenerate} />
    </div>
    <div className="lg:col-span-7 sticky top-24">
      <ResultSection 
        draft={draft} 
        analysis={analysis}
        isGenerating={isGenerating} 
      />
    </div>
  </div>
);

export default function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [isGenerating, setIsGenerating] = useState(false);
  const [draft, setDraft] = useState<ResumeDraft | null>(null);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);

  const handleGenerate = (data: any) => {
    setIsGenerating(true);
    setDraft(null);
    setAnalysis(null);
    
    // Simulate AI processing
    setTimeout(() => {
      setAnalysis({
        focus: `针对「${data.targetJob.company || '目标公司'}」的「${data.targetJob.title || '目标岗位'}」进行了深度匹配。核心关注点在于技术栈的契合度与业务产出的量化。`,
        adjustments: "根据 JD 要求，强化了分布式系统设计与高并发处理相关的描述。将原始素材中的零散职责重组为具有行业竞争力的专业表述。",
        weakened: "弱化了与目标岗位相关度较低的行政类事务及非核心技术细节，确保简历重点突出。"
      });
      
      setDraft({
        summary: `具备扎实的计算机科学基础，专注于${data.targetJob.title || '后端开发'}领域。在过往经历中展现了出色的问题解决能力与技术钻研精神。擅长在复杂业务场景下进行系统架构优化，追求极致的代码质量与系统性能。`,
        education: data.education || "北京邮电大学 | 计算机科学与技术 | 本科 | 2021.09 - 2025.06\n主修课程：数据结构、算法分析、操作系统、计算机网络、数据库系统",
        experience: data.experiences.filter((e: string) => e.trim()).length > 0 
          ? data.experiences.map((e: string) => `[已优化] ${e}`)
          : [
            "字节跳动 - 后端开发实习生 (电商业务组) | 2023.06 - 2023.12\n- 参与 618 大促稳定性保障，负责核心下单链路的压测与性能调优，支撑 QPS 峰值提升 30%。\n- 优化 Redis 缓存策略，解决热点 Key 导致的系统抖动问题，缓存命中率提升至 98%。\n- 独立负责内部监控看板的重构，利用 Prometheus + Grafana 实现秒级报警响应。"
          ],
        projects: data.projects.filter((p: string) => p.trim()).length > 0
          ? data.projects.map((p: string) => `[已重塑] ${p}`)
          : [
            "分布式秒杀系统设计与实现 | 个人项目\n- 基于 Spring Boot + RabbitMQ 实现高并发下的请求削峰填谷，确保数据库连接不被瞬间击穿。\n- 引入分布式锁（Redisson）解决超卖问题，并通过本地缓存（Caffeine）进一步降低核心接口延迟。"
          ],
        skills: data.skills || "技术栈：Java, Spring Boot, Spring Cloud, MySQL, Redis, RabbitMQ, Docker, Kubernetes\n工具：Git, Linux, Maven, IntelliJ IDEA"
      });
      setIsGenerating(false);
    }, 2500);
  };

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Hero onStart={() => setCurrentView('workspace')} onViewExamples={() => setCurrentView('examples')} />;
      case 'workspace':
        return <WorkspaceView isGenerating={isGenerating} draft={draft} analysis={analysis} onGenerate={handleGenerate} />;
      case 'intro':
        return <IntroView />;
      case 'tutorial':
        return <TutorialView />;
      case 'examples':
        return <ExamplesView />;
      default:
        return <Hero onStart={() => setCurrentView('workspace')} onViewExamples={() => setCurrentView('examples')} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar currentView={currentView} setView={setCurrentView} />
      
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="border-t border-slate-200 bg-white py-12 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-slate-900">Redraft</span>
            <span className="text-xs text-slate-400">© 2026 岗位定制简历生成器</span>
          </div>
          <div className="flex gap-8 text-sm text-slate-500">
            <button onClick={() => setCurrentView('intro')} className="hover:text-brand-600 transition-colors">产品介绍</button>
            <button onClick={() => setCurrentView('tutorial')} className="hover:text-brand-600 transition-colors">如何使用</button>
            <button onClick={() => setCurrentView('examples')} className="hover:text-brand-600 transition-colors">示例展示</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
