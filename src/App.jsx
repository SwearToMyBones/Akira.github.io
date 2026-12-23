import React, { useState, useEffect, useRef } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import {
  Sun,
  Moon,
  Volume2,
  VolumeX,
  Globe,
  LayoutDashboard,
  Briefcase,
  FileText,
  Radio,
  SkipBack,
  SkipForward,
  Github,
  ChevronLeft,
  ChevronRight,
  BookHeart,
  ExternalLink,
  Mail,
  Phone,
  Copy,
  Check,
  ArrowUpRight,
} from 'lucide-react';
import myAvatar from './assets/lxx.jpg';

import background1 from './assets/project-covers/1-cover.jpg';
import background2 from './assets/project-covers/2-cover.jpg';
import background3 from './assets/project-covers/3-cover.jpg';
import background4 from './assets/project-covers/4-cover.jpg';
import background5 from './assets/project-covers/5-cover.jpg';
import background6 from './assets/project-covers/6-cover.jpg';

import { wikiData } from './learningData';
import Playlist from './components/Playlist';
import SignalSection from './components/SignalSection';
import { SIGNAL_CATEGORIES } from './signalData';
import { CategoryIcon } from './components/SignalBlueprints';

// --- 自定义社交图标组件 ---
const BilibiliIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M17.813 4.653h.854c1.51.054 2.769 1.313 2.823 2.823v11.936c-.054 1.51-1.313 2.769-2.823 2.823H5.334c-1.51-.054-2.769-1.313-2.823-2.823V7.476c.054-1.51 1.313-2.769 2.823-2.823h.854l-2.008-2.678.895-.672 2.378 3.17h8.1l2.378-3.17.895.672-2.013 2.678zM5.6 10.973v4.472h2.4v-4.472H5.6zm10.4 0v4.472h2.4v-4.472H16z"
    />
  </svg>
);

// --- 语言包 ---
const i18n = {
  CN: {
    nav: { home: '概览', notes: '档案', projects: '工程', signal: '频段' },
    status: '系统正常',
    job: '前端工程师',
    day: '日间模式',
    night: '夜间模式',
  },
  EN: {
    nav: { home: 'DASHBOARD', notes: 'ARCHIVES', projects: 'PROJECTS', signal: 'SIGNAL' },
    status: 'SYSTEM NORMAL',
    job: 'FRONTEND ENG.',
    day: 'VISOR: ON',
    night: 'VISOR: OFF',
  },
};

// --- 子页面组件：经过视觉重构的 Dashboard ---
const Dashboard = ({ lang, theme, onOpenSignalCategory }) => {
  const isLight = theme === 'light';
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('1172587551@qq.com');
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 1800);
    } catch {
      setEmailCopied(false);
    }
  };

  return (
    <div className="relative w-full h-full flex flex-col lg:flex-row items-center justify-start lg:justify-between gap-10 lg:gap-8 p-1 md:p-2 overflow-y-auto lg:overflow-hidden custom-scrollbar">
      {/* 左侧：高密度信息区 */}
      <div className="flex flex-col justify-center z-10 w-full lg:w-[54%] space-y-5 md:pl-2 shrink-0">
        {/* 顶部 Tag */}
        <div className="flex items-center gap-2.5">
          <span className="bg-end-yellow text-black px-2 py-0.5 text-xs font-bold font-mono tracking-wider">
            ADMIN_01
          </span>
          <span className={`text-xs font-mono tracking-widest ${isLight ? 'text-gray-500' : 'text-gray-400'}`}>
            // PERMISSION GRANTED
          </span>
        </div>

        {/* 巨型标题 - 强对比设计 */}
        <div>
          <h1
            className={`text-4xl sm:text-5xl xl:text-6xl font-black tracking-tight uppercase leading-[1.05] mb-2 ${
              isLight ? 'text-gray-950' : 'text-white'
            }`}
          >
            卢布朗咖啡店
          </h1>
          <h2 className="text-xl md:text-2xl font-bold text-end-yellow italic tracking-wide">
            // PERSONA PROTOCOL
          </h2>

          {/* 结构化联系信息条（替换原不规范的斜体大字） */}
          <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-xs">
            <button
              type="button"
              onClick={handleCopyEmail}
              title={lang === 'CN' ? '点击复制邮箱' : 'Click to copy email'}
              className={`group inline-flex items-center gap-2 px-3 py-1.5 border transition-all ${
                isLight
                  ? 'border-gray-300 bg-white/80 text-gray-800 hover:border-gray-900'
                  : 'border-white/15 bg-white/[0.04] text-gray-200 hover:border-end-yellow hover:text-end-yellow'
              }`}
            >
              <Mail size={13} className="text-end-yellow shrink-0" />
              <span>1172587551@qq.com</span>
              <span className="opacity-50 group-hover:opacity-100">
                {emailCopied ? <Check size={12} className="text-green-400" /> : <Copy size={12} />}
              </span>
            </button>

            <div
              className={`inline-flex items-center gap-2 px-3 py-1.5 border ${
                isLight
                  ? 'border-gray-300 bg-white/60 text-gray-700'
                  : 'border-white/10 bg-black/30 text-gray-400'
              }`}
            >
              <Phone size={13} className="text-end-yellow shrink-0" />
              <span>TEL: 114514</span>
            </div>
          </div>
        </div>

        {/* 简介文本块 */}
        <div
          className={`border-l-4 pl-5 pr-5 py-4 max-w-xl backdrop-blur-sm transition-colors duration-500 ${
            isLight
              ? 'border-gray-900 bg-white/75 text-gray-800 shadow-[4px_4px_0px_rgba(0,0,0,0.06)]'
              : 'border-end-yellow bg-black/35 text-gray-300 border-y border-r border-y-white/5 border-r-white/5'
          }`}
        >
          <p className="font-mono text-sm leading-relaxed font-bold">
            {lang === 'CN' ? '卢布朗咖啡店 // 个人终端' : 'LEBLANC COFFEE // PERSONAL TERMINAL'}
          </p>
          <p className="font-mono text-xs mt-1.5 opacity-80 leading-relaxed">
            {lang === 'CN'
              ? '欢迎来到控制台。当前环境参数稳定。正在执行：[技术文档归档] 与 [个人兴趣实物志] 模块。'
              : 'WELCOME TO THE CONSOLE. PARAMETERS STABLE. RUNNING [TECH ARCHIVES] & [SIGNAL HOBBY LOG].'}
          </p>
          <div className="mt-3 flex flex-wrap gap-4 text-[10px] font-mono">
            <span className={isLight ? 'text-cyan-700 font-bold' : 'text-end-cyan'}>&gt; STATUS: ONLINE</span>
            <span className={isLight ? 'text-cyan-700 font-bold' : 'text-end-cyan'}>&gt; SYNC: 100%</span>
            <span className="opacity-50">&gt; NODE: HANGZHOU_03</span>
          </div>
        </div>

        {/* SIGNAL 个人娱乐爱好快捷频段入口 */}
        <div className="max-w-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-[10px] tracking-widest opacity-60">
              // {lang === 'CN' ? 'SIGNAL 兴趣频段直达' : 'QUICK JUMP // SIGNAL CHANNELS'}
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {SIGNAL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onOpenSignalCategory(cat.id)}
                className={`group flex items-center justify-between gap-2 px-3 py-2 border font-mono text-xs transition-all ${
                  isLight
                    ? 'border-gray-300 bg-white/80 text-gray-800 hover:bg-gray-950 hover:text-end-yellow hover:border-gray-950'
                    : 'border-white/10 bg-white/[0.03] text-gray-300 hover:border-end-yellow hover:bg-end-yellow/10 hover:text-end-yellow'
                }`}
              >
                <span className="flex items-center gap-2 min-w-0">
                  <span className="text-end-yellow shrink-0">
                    <CategoryIcon categoryId={cat.id} className="w-3.5 h-3.5" />
                  </span>
                  <span className="truncate font-bold">{cat.label[lang]}</span>
                </span>
                <ArrowUpRight size={12} className="opacity-40 group-hover:opacity-100 shrink-0 transition-transform group-hover:translate-x-0.5" />
              </button>
            ))}
          </div>
        </div>

        {/* 底部装饰数据流 */}
        <div className={`font-mono text-[10px] flex flex-wrap gap-x-6 gap-y-1 pt-1 hidden md:flex ${isLight ? 'text-gray-400' : 'text-gray-600'}`}>
          <span>&gt; CPU_LOAD: 12% [OK]</span>
          <span>&gt; MEM_ALLOC: 4096MB [OK]</span>
          <span>&gt; UPTIME: 4200H 21M</span>
        </div>
      </div>

      {/* 右侧：视觉卡片区 (模仿角色立绘位) */}
      <div className="relative w-full lg:w-[44%] min-h-[420px] lg:min-h-0 lg:h-full flex items-center justify-center py-4 lg:py-0 shrink-0">
        {/* 构筑主义外框角标装饰 */}
        <div className="relative flex items-center justify-center p-5 md:p-7">
          <div className={`absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 ${isLight ? 'border-gray-400' : 'border-end-yellow/40'}`} />
          <div className={`absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 ${isLight ? 'border-gray-400' : 'border-end-yellow/40'}`} />
          <div className={`absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 ${isLight ? 'border-gray-400' : 'border-end-yellow/40'}`} />
          <div className={`absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 ${isLight ? 'border-gray-400' : 'border-end-yellow/40'}`} />

          {/* 核心卡片容器 */}
          <div
            className={`relative w-72 h-[370px] md:w-80 md:h-[400px] transition-all duration-500 group overflow-hidden border transform hover:-translate-y-1.5 ${
              isLight
                ? 'bg-white border-gray-800 shadow-[8px_8px_0px_rgba(0,0,0,0.08)]'
                : 'bg-[#161616] border-white/15 hover:border-end-yellow/70 shadow-2xl'
            }`}
          >
            {/* 顶部黄色条 */}
            <div className="h-2 w-full bg-end-yellow" />

            {/* 卡片内容 */}
            <div className="p-6 h-[calc(100%-8px)] flex flex-col relative">
              <div className="flex items-center justify-between text-[10px] font-mono opacity-55">
                <span>ID // AKIRA_01</span>
                <span className="text-end-yellow font-bold">VERIFIED</span>
              </div>

              <div
                className={`absolute top-10 right-5 text-5xl font-black select-none opacity-10 ${
                  isLight ? 'text-black' : 'text-white'
                }`}
              >
                01
              </div>

              {/* 头像与社交图标区域 */}
              <div className="flex-1 flex flex-col items-center justify-center">
                <div
                  className={`w-32 h-32 rounded-full border-4 flex items-center justify-center relative ${
                    isLight ? 'border-gray-100 bg-gray-50 shadow-md' : 'border-gray-800 bg-black'
                  }`}
                >
                  <div className="absolute inset-[-5px] border-l-2 border-t-2 border-end-yellow rounded-full animate-[spin_5s_linear_infinite]" />
                  <img
                    src={myAvatar}
                    alt="Avatar"
                    className="w-full h-full rounded-full object-cover z-10"
                  />
                </div>

                {/* 社交媒体图标栏（带战术边框与悬停提示） */}
                <div className="flex items-center justify-center gap-3 mt-6 z-20">
                  <a
                    href="https://space.bilibili.com/39234967?spm_id_from=333.1387.0.0"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Bilibili"
                    aria-label="Bilibili"
                    className={`w-10 h-10 flex items-center justify-center border transition-all duration-300 hover:-translate-y-0.5 hover:border-end-yellow hover:text-end-yellow ${
                      isLight
                        ? 'border-gray-300 bg-gray-50 text-gray-600'
                        : 'border-white/10 bg-white/[0.03] text-gray-400'
                    }`}
                  >
                    <BilibiliIcon className="w-5 h-5" />
                  </a>

                  <a
                    href="https://github.com/SwearToMyBones"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="GitHub"
                    aria-label="GitHub"
                    className={`w-10 h-10 flex items-center justify-center border transition-all duration-300 hover:-translate-y-0.5 hover:border-end-yellow hover:text-end-yellow ${
                      isLight
                        ? 'border-gray-300 bg-gray-50 text-gray-600'
                        : 'border-white/10 bg-white/[0.03] text-gray-400'
                    }`}
                  >
                    <Github size={20} />
                  </a>

                  <a
                    href="https://www.xiaohongshu.com/user/profile/63200e500000000023024f15"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="小红书"
                    aria-label="小红书"
                    className={`w-10 h-10 flex items-center justify-center border transition-all duration-300 hover:-translate-y-0.5 hover:border-end-yellow hover:text-end-yellow ${
                      isLight
                        ? 'border-gray-300 bg-gray-50 text-gray-600'
                        : 'border-white/10 bg-white/[0.03] text-gray-400'
                    }`}
                  >
                    <BookHeart className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* 底部信息 */}
              <div className="mt-auto z-10">
                <div className="flex items-center justify-between">
                  <div className="text-[10px] font-mono text-end-yellow tracking-widest">DESIGNATION</div>
                  <div className="text-[10px] font-mono opacity-45">PROJECT_ENDFIELD</div>
                </div>
                <div className={`text-xl font-bold uppercase tracking-tight ${isLight ? 'text-black' : 'text-white'}`}>
                  Administrator
                </div>
                <div className={`w-full h-1 mt-2 overflow-hidden ${isLight ? 'bg-gray-200' : 'bg-white/10'}`}>
                  <div className="h-full bg-end-yellow w-2/3 animate-pulse" />
                </div>
              </div>
            </div>

            {/* 悬停扫描光效 */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-end-yellow/10 to-transparent translate-y-[-100%] group-hover:translate-y-[100%] transition-transform duration-1000 pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  );
};

// --- 工程文档数据 ---
const projectDocs = [
  {
    id: 'UE5_GAS学习',
    title: 'DOC_01',
    description: '个人关于GAS学习文档总结.',
    image: background1,
    link: 'https://bcnqk7n0fhvi.feishu.cn/wiki/Z0yzwHzqhiBILJk7DsocEENknqe',
    tags: ['Project', 'UE5', 'GAS'],
  },
  {
    id: 'UE5背包系统学习',
    title: 'DOC_02',
    description: '个人关于背包系统学习文档总结.',
    image: background2,
    link: 'https://bcnqk7n0fhvi.feishu.cn/wiki/HIr7wGWeIim2YgkV33FcjNsEnIe',
    tags: ['Notes', 'Review', 'Archive'],
  },
  {
    id: '洗牌算法',
    title: 'DOC_03',
    description: '关于洗牌算法的总结.',
    image: background3,
    link: 'https://bcnqk7n0fhvi.feishu.cn/wiki/D9hBw56Pjioc4ukcU7Mco7eHnrc',
    tags: ['Project', 'Public Link', 'Read'],
  },
  {
    id: '第三人称锁定',
    title: 'DOC_04',
    description: '第三人称模式战斗锁定敌人机制分析.',
    image: background4,
    link: 'https://bcnqk7n0fhvi.feishu.cn/wiki/Jf65wtlGsiRIKukPtjGcIxOenGb',
    tags: ['Draft', 'Feishu', 'Soon'],
  },
  {
    id: 'U3D玩法研究',
    title: 'DOC_05',
    description: 'Unity中3D和2D场景下的切换.',
    image: background5,
    link: 'https://bcnqk7n0fhvi.feishu.cn/wiki/CxApwr0A4iNVaAkxJqccplOInQc',
    tags: ['Draft', 'Archive', 'Soon'],
  },
  {
    id: 'placeholder-06',
    title: 'DOC_06',
    description: 'Reserved slot for notes, reviews, or learning logs.',
    image: background6,
    link: '#',
    tags: ['Draft', 'Notes', 'Soon'],
  },
];

const Projects = () => {
  const scrollerRef = useRef(null);

  const scrollProjects = (direction) => {
    if (!scrollerRef.current) return;
    const firstCard = scrollerRef.current.querySelector('a');
    const gap = 16;
    const distance = firstCard ? firstCard.offsetWidth + gap : scrollerRef.current.clientWidth;

    scrollerRef.current.scrollBy({
      left: direction * distance,
      behavior: 'smooth',
    });
  };

  return (
    <div className="relative h-[70vh]">
      <button
        type="button"
        onClick={() => scrollProjects(-1)}
        className="absolute left-0 top-1/2 z-20 hidden h-12 w-10 -translate-y-1/2 items-center justify-center border border-end-yellow/70 bg-black/70 text-end-yellow backdrop-blur-md transition-all hover:bg-end-yellow hover:text-black md:flex"
        aria-label="Previous projects"
      >
        <ChevronLeft size={22} />
      </button>

      <div
        ref={scrollerRef}
        className="flex h-full gap-4 overflow-x-auto overflow-y-hidden scroll-smooth snap-x snap-mandatory p-2 md:px-12 custom-scrollbar"
      >
        {projectDocs.map((project, index) => (
          <Motion.a
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            key={project.id}
            href={project.link}
            target={project.link === '#' ? undefined : '_blank'}
            rel={project.link === '#' ? undefined : 'noopener noreferrer'}
            className="group relative flex min-h-[520px] w-full flex-shrink-0 snap-start cursor-pointer flex-col overflow-hidden border border-gray-600 bg-white/5 transition-all hover:border-end-yellow hover:bg-white/10 md:w-[calc((100%-1rem)/2)] xl:w-[calc((100%-2rem)/3)] [content-visibility:auto] [contain-intrinsic-size:520px_360px]"
          >
            <div className="relative aspect-[1/1] w-full overflow-hidden bg-black/30">
              <img
                src={project.image}
                alt={project.title}
                loading={index < 3 ? 'eager' : 'lazy'}
                decoding="async"
                draggable="false"
                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent"></div>
              <div className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center border border-end-yellow bg-black/70 text-end-yellow">
                <ExternalLink size={16} />
              </div>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <div className="mb-3 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="border border-end-yellow/40 px-2 py-0.5 text-[10px] font-mono text-end-yellow">
                    {tag}
                  </span>
                ))}
              </div>

              <h3 className="font-mono text-xl font-bold mb-2 group-hover:text-end-yellow transition-colors">
                {project.title}
              </h3>
              <p className="text-sm leading-relaxed opacity-70">
                {project.description}
              </p>

              <div className="mt-auto pt-6">
                <div className="flex items-center justify-between text-[10px] font-mono opacity-60">
                  <span>{project.link === '#' ? 'DOCUMENT_SLOT_RESERVED' : 'OPEN_FEISHU_DOCUMENT'}</span>
                  <span>DOC_{String(index + 1).padStart(2, '0')}</span>
                </div>
                <div className="mt-2 h-1 w-full bg-gray-700">
                  <div className="h-full w-2/3 bg-end-yellow transition-all duration-500 group-hover:w-full"></div>
                </div>
              </div>
            </div>
          </Motion.a>
        ))}
      </div>

      <button
        type="button"
        onClick={() => scrollProjects(1)}
        className="absolute right-0 top-1/2 z-20 hidden h-12 w-10 -translate-y-1/2 items-center justify-center border border-end-yellow/70 bg-black/70 text-end-yellow backdrop-blur-md transition-all hover:bg-end-yellow hover:text-black md:flex"
        aria-label="Next projects"
      >
        <ChevronRight size={22} />
      </button>
    </div>
  );
};

// --- Notes 组件：带右侧目录 + 完善白天模式可读性 ---
const Notes = ({ theme }) => {
  const [activeDoc, setActiveDoc] = useState(wikiData[0].items[0]);

  const [openCategories, setOpenCategories] = useState(
    new Array(wikiData.length).fill(true)
  );

  const toggleCategory = (index) => {
    const newState = [...openCategories];
    newState[index] = !newState[index];
    setOpenCategories(newState);
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="flex h-full w-full min-h-0 overflow-hidden">
      {/* 1. 左侧：侧边栏导航 */}
      <div
        className={`w-48 md:w-60 h-full overflow-y-auto border-r custom-scrollbar pr-2 flex-shrink-0 ${
          theme === 'light' ? 'border-gray-300' : 'border-gray-700'
        }`}
      >
        {wikiData.map((cat, index) => (
          <div key={index} className="mb-4">
            <button
              onClick={() => toggleCategory(index)}
              className={`flex items-center w-full text-left mb-2.5 select-none group transition-all ${
                theme === 'light' ? 'text-gray-800' : 'text-gray-200'
              }`}
            >
              <span
                className={`mr-2 transition-transform duration-200 ${
                  openCategories[index] ? 'rotate-90' : 'rotate-0'
                } opacity-40`}
              >
                <ChevronRight size={15} />
              </span>
              <div className="flex items-baseline gap-2.5 group-hover:translate-x-1 transition-transform duration-300">
                <span
                  className={`font-mono text-xs font-bold ${
                    theme === 'light' ? 'text-amber-700' : 'text-end-yellow opacity-80'
                  }`}
                >
                  {(index + 1).toString().padStart(2, '0')}
                </span>
                <span className="font-bold text-sm md:text-base tracking-wider uppercase font-mono">
                  {cat.category}
                </span>
              </div>
            </button>

            <AnimatePresence initial={false}>
              {openCategories[index] && (
                <Motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div
                    className={`space-y-0.5 ml-2 pl-2 border-l ${
                      theme === 'light' ? 'border-gray-300' : 'border-gray-800'
                    }`}
                  >
                    {cat.items.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setActiveDoc(item)}
                        className={`w-full text-left px-3 py-1.5 text-xs md:text-sm font-mono transition-all border-l-2 truncate ${
                          activeDoc.id === item.id
                            ? theme === 'light'
                              ? 'border-gray-900 text-black font-bold bg-end-yellow/25'
                              : 'border-end-yellow text-end-yellow bg-end-yellow/10'
                            : 'border-transparent opacity-65 hover:opacity-100 hover:bg-white/5'
                        }`}
                      >
                        {item.title}
                      </button>
                    ))}
                  </div>
                </Motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      {/* 2. 中间：阅读区域 + 3. 右侧：目录区域 */}
      <div className="flex-1 flex min-w-0 overflow-hidden">
        <div className="flex-1 h-full overflow-y-auto custom-scrollbar p-4 md:p-6 scroll-smooth notes-reader">
          <AnimatePresence mode="wait">
            <Motion.div
              key={activeDoc.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="prose prose-invert max-w-4xl"
            >
              {activeDoc.content}

              <div className={`w-full h-px mt-12 mb-4 ${theme === 'light' ? 'bg-gray-300' : 'bg-gray-700'}`} />
              <div className="text-[10px] font-mono opacity-45">
                END OF DOCUMENT // ID: {activeDoc.id.toUpperCase()}
              </div>
            </Motion.div>
          </AnimatePresence>
        </div>

        {/* 3. 右侧：目录 (TOC) */}
        {activeDoc.toc && activeDoc.toc.length > 0 && (
          <div
            className={`w-48 hidden xl:block h-full overflow-y-auto p-6 border-l ${
              theme === 'light' ? 'border-gray-300 bg-white/50' : 'border-gray-800 bg-black/20'
            }`}
          >
            <div
              className={`text-xs font-mono font-bold mb-4 tracking-widest ${
                theme === 'light' ? 'text-amber-700' : 'text-end-yellow opacity-90'
              }`}
            >
              // CATALOG
            </div>

            <div className="space-y-2 relative">
              <div className="absolute left-0 top-2 bottom-2 w-px bg-gray-700/30" />

              {activeDoc.toc.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`block w-full text-left text-xs font-mono py-1 pl-3 border-l-2 border-transparent transition-all ${
                    theme === 'light'
                      ? 'text-gray-600 hover:text-black hover:border-gray-800'
                      : 'text-gray-500 hover:text-white hover:border-end-yellow'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const playlist = [
  { title: '物凄い狂っとるフランちゃんが物凄いうた', artist: 'ななひら', src: 'touhou-flan-nanahira.mp3' },
  { title: 'Idle and the Real', src: 'Idle and the Real-小西利树.mp3' },
  { title: 'Life Will Change', src: 'life goes on-目黑将司.mp3' },
  { title: 'Beneath the Mask', src: 'Lyn - Beneath the Mask -rain-.mp3' },
  { title: 'Prime Time Golden Hour Show', src: 'prime-time-golden-hour-show.mp3' },
  { title: 'A Sky Full of Stars', src: 'a-sky-full-of-stars.mp3' },
  { title: '母のいた日々', src: 'when-mother-was-there.mp3' },
  { title: '全ての人の魂の詩 -remix-', src: 'aria-of-the-soul-remix.mp3' },
  { title: 'ただ君に晴れ', artist: 'ヨルシカ', src: 'yorushika-tada-kimi-ni-hare.mp3' },
];

// --- 主应用组件 ---
export default function App() {
  const [theme, setTheme] = useState('dark');
  const [lang, setLang] = useState('EN');
  const [activeTab, setActiveTab] = useState('home');
  const [signalInitialCategory, setSignalInitialCategory] = useState(null);
  const [time, setTime] = useState(new Date());

  const [volume, setVolume] = useState(0.3);
  const [playback, setPlayback] = useState('playing');
  const audioPlaying = playback === 'playing';
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const audioRef = useRef(null);
  const titleRef = useRef(null);
  const titleContainerRef = useRef(null);
  const [titleOverflow, setTitleOverflow] = useState(false);

  const currentSong = playlist[currentSongIndex];
  const songTitle = [currentSong.title, currentSong.artist].filter(Boolean).join(' - ');

  const playNext = () => {
    setCurrentSongIndex((prev) => (prev + 1) % playlist.length);
  };

  const playPrev = () => {
    setCurrentSongIndex((prev) => (prev - 1 + playlist.length) % playlist.length);
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // 自动播放受限时，等第一次交互再播放。手动暂停后切歌保持暂停。
  useEffect(() => {
    const audio = audioRef.current;
    if (playback === 'blocked') {
      const resume = (event) => {
        if (!event.target.closest?.('[data-playlist]')) setPlayback('playing');
      };
      document.addEventListener('click', resume);
      document.addEventListener('keydown', resume);
      return () => {
        document.removeEventListener('click', resume);
        document.removeEventListener('keydown', resume);
      };
    }
    if (playback === 'paused') {
      audio.pause();
      return;
    }
    let cancelled = false;
    audio.play().catch(error => {
      if (!cancelled) setPlayback(error.name === 'NotAllowedError' ? 'blocked' : 'paused');
    });
    return () => { cancelled = true; };
  }, [currentSongIndex, playback]);

  // 检测歌名是否溢出，决定是否启用滚动动画
  useEffect(() => {
    if (titleRef.current && titleContainerRef.current) {
      const overflow = titleRef.current.scrollWidth > titleContainerRef.current.clientWidth;
      setTitleOverflow(overflow);
    }
  }, [currentSongIndex, audioPlaying]);

  // 正确同步 dark 与 light 类名
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  }, [theme]);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleOpenSignalCategory = (categoryId) => {
    setSignalInitialCategory(categoryId);
    setActiveTab('signal');
  };

  const menuItems = [
    { id: 'home', code: '01', icon: <LayoutDashboard size={18} />, label: i18n[lang].nav.home, display: 'DASHBOARD' },
    { id: 'notes', code: '02', icon: <FileText size={18} />, label: i18n[lang].nav.notes, display: 'ARCHIVES' },
    { id: 'projects', code: '03', icon: <Briefcase size={18} />, label: i18n[lang].nav.projects, display: 'PROJECTS' },
    { id: 'signal', code: '04', icon: <Radio size={18} />, label: i18n[lang].nav.signal, display: 'SIGNAL' },
  ];

  const activeMenu = menuItems.find((m) => m.id === activeTab) || menuItems[0];

  return (
    <div
      className={`w-screen h-screen flex flex-col overflow-hidden relative selection:bg-end-yellow selection:text-black transition-colors duration-500 ${
        theme === 'light' ? 'text-end-dark' : 'text-white'
      }`}
    >
      {/* --- 背景层 --- */}
      <div
        className={`fixed inset-0 z-[-2] transition-colors duration-500 ${
          theme === 'light' ? 'bg-[#F0F0F0]' : 'bg-[#0F0F0F]'
        }`}
      />

      <div
        className={`fixed top-0 bottom-0 right-[15%] w-[1px] z-[-1] transition-colors duration-500 ${
          theme === 'light' ? 'bg-gray-300' : 'bg-gray-800'
        }`}
      />
      <div
        className={`fixed top-1/4 right-0 w-[20vw] h-[120vh] z-[-2] transform skew-x-[-15deg] translate-x-1/2 transition-colors duration-500 ${
          theme === 'light' ? 'bg-end-yellow/10' : 'bg-end-yellow/5'
        }`}
      />

      <div className="fixed inset-0 z-[-1] bg-isometric-grid opacity-[0.06] pointer-events-none" />
      <div className="bg-noise" />

      {/* 装饰性 HUD 元素 */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="scanline" />
        <div
          className={`absolute bottom-8 left-24 font-mono text-[10px] opacity-35 hidden md:block leading-tight tracking-widest ${
            theme === 'light' ? 'text-black' : 'text-white'
          }`}
        >
          // GEO_LOC: 30.274° N, 120.155° E
          <br />
          // SERVER_NODE: HANGZHOU_03
          <br />
          // PROTOCOL: ENDFIELD_SECURE_V4
        </div>
        <div className="absolute top-20 right-8 w-64 h-64 border border-end-yellow/10 rounded-full opacity-20 border-dashed animate-[spin_60s_linear_infinite]" />
      </div>

      {/* 顶部 HUD 栏（保留作者近期调整的发光边线与跑马灯音乐播放器） */}
      <header
        className={`h-16 flex justify-between items-center px-4 md:px-6 z-20 backdrop-blur-md transition-colors duration-500 relative shrink-0 ${
          theme === 'light'
            ? 'bg-gradient-to-b from-white/70 via-white/40 to-white/15 border-gray-300/50'
            : 'bg-gradient-to-b from-black/60 via-black/30 to-black/5 border-gray-700/30'
        }`}
      >
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-end-yellow/50 to-transparent" />
        <div
          className={`absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-end-yellow/30 to-transparent ${
            theme === 'light' ? 'opacity-60' : 'opacity-100'
          }`}
        />
        <div className="absolute bottom-0 left-1/4 right-1/4 h-[2px] bg-end-yellow/20 blur-sm" />

        <div className="flex items-center gap-4">
          <span
            className={`font-mono text-sm tracking-widest hidden md:inline whitespace-nowrap transition-colors duration-500 ${
              theme === 'light' ? 'text-gray-700' : 'text-gray-300'
            }`}
          >
            <span className="text-end-yellow">//</span> 卢布朗咖啡店{' '}
            <span className="text-end-yellow">//</span> 个人博客
          </span>
        </div>

        <div className={`hidden md:flex gap-1 min-w-0 mx-4 overflow-hidden opacity-50 ${theme === 'light' ? 'text-black' : 'text-white'}`}>
          {[...Array(5)].map((_, i) => (
            <div key={i} className={`h-1 w-8 ${i === 2 ? 'bg-end-yellow' : 'bg-current'}`} />
          ))}
        </div>

        <div className="flex items-center gap-2 min-[360px]:gap-4 md:gap-5 font-mono text-xs shrink-0">
          <span className="hidden md:inline opacity-70">{time.toLocaleTimeString()} UTC+8</span>

          <button
            type="button"
            onClick={() => setLang(lang === 'CN' ? 'EN' : 'CN')}
            title={lang === 'CN' ? 'Switch to EN' : '切换为中文'}
            className="flex items-center gap-1.5 hover:text-end-yellow transition-colors"
          >
            <Globe size={16} />
            <span className="text-[10px] font-bold opacity-75">{lang}</span>
          </button>

          {/* 播放器组件 */}
          <div
            className={`flex items-center gap-2 min-[360px]:gap-3 md:gap-4 border-l border-r px-2 min-[360px]:px-3 md:px-4 h-8 ${
              theme === 'light' ? 'border-gray-300' : 'border-gray-600/50'
            }`}
          >
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={playPrev}
                className="hover:text-end-yellow transition-colors opacity-50 hover:opacity-100"
                aria-label="Previous track"
              >
                <SkipBack size={14} />
              </button>
              <button
                type="button"
                onClick={() => setPlayback(audioPlaying ? 'paused' : 'playing')}
                className="hover:text-end-yellow transition-colors"
                aria-label={audioPlaying ? 'Pause music' : 'Play music'}
              >
                {audioPlaying ? (
                  <div className="w-2 h-2 bg-end-yellow animate-pulse shadow-[0_0_8px_#FFC107]" />
                ) : (
                  <div className="w-2 h-2 bg-gray-500" />
                )}
              </button>
              <button
                type="button"
                onClick={playNext}
                className="hover:text-end-yellow transition-colors opacity-50 hover:opacity-100"
                aria-label="Next track"
              >
                <SkipForward size={14} />
              </button>
            </div>

            <div ref={titleContainerRef} title={songTitle} className="w-24 overflow-hidden hidden lg:block">
              <div
                key={currentSong.src}
                ref={titleRef}
                className={`text-[10px] font-mono text-end-yellow whitespace-nowrap inline-block ${
                  titleOverflow ? 'animate-marquee' : ''
                }`}
                style={
                  titleOverflow
                    ? {
                        '--scroll-distance': `calc(-100% + 6rem - 8px)`,
                        '--marquee-duration': `${Math.max(songTitle.length * 0.35, 4)}s`,
                      }
                    : {}
                }
              >
                {audioPlaying ? `>> PLAYING: ${songTitle}` : '>> PAUSED'}
              </div>
            </div>

            <Playlist
              tracks={playlist}
              currentIndex={currentSongIndex}
              playing={audioPlaying}
              lang={lang}
              onSelect={(index) => {
                setCurrentSongIndex(index);
                setPlayback('playing');
              }}
            />

            <div className="flex items-center gap-2 group">
              <div className="text-gray-400 group-hover:text-end-yellow transition-colors">
                {volume === 0 ? <VolumeX size={14} /> : <Volume2 size={14} />}
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="w-14 md:w-16 h-1 bg-gray-700 rounded-none appearance-none cursor-pointer accent-end-yellow"
                aria-label="Volume"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            title={theme === 'dark' ? i18n[lang].day : i18n[lang].night}
            className="hover:text-end-yellow transition-colors"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </header>

      {/* 主体布局 */}
      <main className="flex-1 flex min-h-0 overflow-hidden z-10">
        {/* 左侧导航栏 */}
        <nav
          className={`w-16 md:w-60 border-r flex flex-col justify-between py-6 backdrop-blur-md transition-colors duration-500 shrink-0 ${
            theme === 'light' ? 'bg-white/65 border-gray-300' : 'bg-black/40 border-gray-700/50'
          }`}
        >
          <div className="flex flex-col gap-1.5">
            {menuItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  title={item.label}
                  className={`group flex items-center justify-center md:justify-start gap-3.5 px-3 md:px-6 py-3.5 font-mono text-sm transition-all relative ${
                    isActive
                      ? theme === 'light'
                        ? 'text-black font-bold bg-end-yellow/20 border-r-4 border-gray-950'
                        : 'text-end-yellow bg-end-yellow/10 border-r-4 border-end-yellow'
                      : theme === 'light'
                        ? 'text-gray-500 hover:text-black hover:bg-black/5'
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span className={isActive ? 'text-end-yellow' : ''}>{item.icon}</span>
                  <div className="hidden md:flex items-baseline gap-2.5 group-hover:translate-x-1 transition-transform">
                    <span className="text-[10px] opacity-45">{item.code}</span>
                    <span className="tracking-wider">{item.label}</span>
                  </div>
                  {isActive && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-end-yellow shadow-[0_0_10px_#FFC107]" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="px-6 hidden md:block">
            <div className="text-[10px] text-gray-500 font-mono space-y-1.5">
              <div className="flex justify-between">
                <span>SYS_VER</span>
                <span>11.45.14</span>
              </div>
              <div className="flex justify-between">
                <span>NET_STAT</span>
                <span className="text-green-500">STABLE</span>
              </div>
            </div>
          </div>
        </nav>

        {/* 内容显示区域 - 构筑主义边框 (Corner Brackets) */}
        <section
          className={`flex-1 min-w-0 min-h-0 relative overflow-hidden flex flex-col backdrop-blur-sm transition-colors duration-500 ${
            activeTab === 'signal' ? 'px-3 pb-3 pt-1 md:px-8 md:pb-6 md:pt-3' : 'p-4 md:p-8'
          } ${
            theme === 'light' ? 'bg-white/45' : 'bg-white/[0.03]'
          }`}
        >
          {/* 角标装饰 */}
          <div
            className={`absolute top-0 left-0 w-7 h-7 border-t-4 border-l-4 transition-colors duration-300 pointer-events-none ${
              theme === 'light' ? 'border-gray-800' : 'border-end-yellow'
            }`}
          />
          <div
            className={`absolute top-0 right-0 w-7 h-7 border-t-4 border-r-4 transition-colors duration-300 pointer-events-none ${
              theme === 'light' ? 'border-gray-800' : 'border-end-yellow'
            }`}
          />
          <div
            className={`absolute bottom-0 left-0 w-7 h-7 border-b-4 border-l-4 transition-colors duration-300 pointer-events-none ${
              theme === 'light' ? 'border-gray-800' : 'border-end-yellow'
            }`}
          />
          <div
            className={`absolute bottom-0 right-0 w-7 h-7 border-b-4 border-r-4 transition-colors duration-300 pointer-events-none ${
              theme === 'light' ? 'border-gray-800' : 'border-end-yellow'
            }`}
          />

          {/* 顶部中央动态模块指示器 */}
          <div
            className={`absolute top-0 left-1/2 transform -translate-x-1/2 items-center gap-2 pt-1.5 opacity-55 pointer-events-none ${
              activeTab === 'signal' ? 'hidden' : 'flex'
            } ${
              theme === 'light' ? 'text-black' : 'text-white'
            }`}
          >
            <div className="w-8 md:w-12 h-[1px] bg-current" />
            <div className="text-[10px] font-mono tracking-widest whitespace-nowrap">
              DISPLAY_AREA // {activeMenu.display}
            </div>
            <div className="w-8 md:w-12 h-[1px] bg-current" />
          </div>

          <AnimatePresence mode="wait">
            <Motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 16, filter: 'blur(6px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, x: -16, filter: 'blur(6px)' }}
              transition={{ duration: 0.25 }}
              className={`flex-1 min-h-0 w-full flex flex-col ${activeTab === 'signal' ? '' : 'pt-4'}`}
            >
              {activeTab === 'home' && (
                <Dashboard
                  lang={lang}
                  theme={theme}
                  onOpenSignalCategory={handleOpenSignalCategory}
                />
              )}
              {activeTab === 'projects' && <Projects />}
              {activeTab === 'notes' && <Notes theme={theme} />}
              {activeTab === 'signal' && (
                <SignalSection
                  key={signalInitialCategory || 'default'}
                  theme={theme}
                  lang={lang}
                  initialCategory={signalInitialCategory}
                />
              )}
            </Motion.div>
          </AnimatePresence>
        </section>
      </main>

      <audio ref={audioRef} src={`${import.meta.env.BASE_URL}${currentSong.src}`} onEnded={playNext} preload="auto" />
    </div>
  );
}
