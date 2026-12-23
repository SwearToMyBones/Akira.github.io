import React, { useState, useMemo, useEffect, useLayoutEffect, useRef } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  Search,
  Plus,
  X,
  Copy,
  Check,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Layers,
  Tag,
  SlidersHorizontal,
} from 'lucide-react';
import {
  SIGNAL_CATEGORIES,
  STATUS_STYLES,
  signalCollections,
  resolveSignalImage,
} from '../signalData';
import {
  CategoryIcon,
  SubCategoryIcon,
  ItemBlueprint,
} from './SignalBlueprints';
import './SignalSection.css';
import './CoffeeDeck.css';

// ----------------------------------------------------------------------------
// 评分战术分段条 (10 格 Endfield 能量条)
// ----------------------------------------------------------------------------
const TacticalRatingBar = ({ rating = 0, theme = 'dark' }) => {
  const filled = Math.round(Math.max(0, Math.min(10, rating)));
  const isLight = theme === 'light';

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-[3px]" aria-label={`Rating ${rating} out of 10`}>
        {Array.from({ length: 10 }).map((_, idx) => (
          <span
            key={idx}
            className={`h-2.5 w-1.5 transition-colors ${
              idx < filled
                ? 'bg-end-yellow shadow-[0_0_6px_rgba(255,193,7,0.45)]'
                : isLight
                  ? 'bg-gray-300'
                  : 'bg-white/10'
            }`}
          />
        ))}
      </div>
      <span className={`font-mono text-xs font-bold tabular-nums ${isLight ? 'text-gray-900' : 'text-end-yellow'}`}>
        {Number(rating).toFixed(1)}
      </span>
    </div>
  );
};

// 辅助：提取条目的全部图片列表（兼容单图 image 与多视角 gallery）
function getItemPhotos(item) {
  if (item?.gallery && item.gallery.length > 0) {
    return item.gallery
      .map((entry, idx) => ({
        src: resolveSignalImage(typeof entry === 'string' ? entry : entry.src),
        label: typeof entry === 'string' ? `视角 ${idx + 1}` : entry.label || `视角 ${idx + 1}`,
      }))
      .filter((p) => Boolean(p.src));
  }
  const single = resolveSignalImage(item?.image);
  return single ? [{ src: single, label: '实拍' }] : [];
}

// ----------------------------------------------------------------------------
// 使用浏览器的模态层，避免详情图在小屏上被侧栏和内容区裁切。
function SignalDialog({ title, onClose, children }) {
  const dialog = useRef(null);
  useLayoutEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog
      className="signal-dialog"
      ref={dialog}
      aria-label={title}
      onCancel={event => {
        event.preventDefault();
        onClose();
      }}
    >
      <Motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 flex items-center justify-center p-3 md:p-6 bg-black/75 backdrop-blur-md"
        onClick={onClose}
      >
        {children}
      </Motion.div>
    </dialog>
  );
}

// 实物详情检查弹窗 (Spec Sheet Modal)
// ----------------------------------------------------------------------------
const SpecSheetModal = ({
  item,
  items,
  initialPhotoIndex,
  onClose,
  onSelect,
  theme,
  lang,
}) => {
  const isLight = theme === 'light';
  const currentIndex = items.findIndex((i) => i.id === item?.id);
  const [photoState, setPhotoState] = useState({ itemId: item?.id, index: initialPhotoIndex });

  useEffect(() => {
    if (!item) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft' && items.length > 1) {
        onSelect(items[(currentIndex - 1 + items.length) % items.length]);
      }
      if (e.key === 'ArrowRight' && items.length > 1) {
        onSelect(items[(currentIndex + 1) % items.length]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, items, currentIndex, onSelect]);

  if (!item) return null;

  const photos = getItemPhotos(item);
  const activePhotoIdx = photoState.itemId === item.id ? Math.min(photoState.index, Math.max(photos.length - 1, 0)) : 0;
  const activePhoto = photos[activePhotoIdx] || null;
  const statusStyle = STATUS_STYLES[item.statusType] || STATUS_STYLES.archive;
  const dataPathHint = item._subCategory
    ? `signalCollections.badminton.${item._subCategory}`
    : `signalCollections.${item._category}`;

  return (
    <SignalDialog title={item.name} onClose={onClose}>
      <Motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-4xl max-h-[88vh] overflow-hidden border flex flex-col ${
          isLight
            ? 'bg-[#F6F6F3] border-gray-800 text-gray-900 shadow-2xl'
            : 'bg-[#121212] border-end-yellow/40 text-white shadow-[0_0_50px_rgba(0,0,0,0.85)]'
        }`}
      >
        {/* 顶部黄色装饰条 + 战术栏 */}
        <div className="h-1 w-full bg-end-yellow" />
        <div
          className={`flex items-center justify-between px-3 sm:px-5 py-3 border-b font-mono text-xs ${
            isLight ? 'border-gray-300 bg-white/80' : 'border-white/10 bg-black/40'
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="bg-end-yellow text-black font-bold px-2 py-0.5 whitespace-nowrap">{item.code}</span>
            <span className="hidden sm:block truncate opacity-70">
              {item._categoryLabel}
              {item._subCategoryLabel ? ` / ${item._subCategoryLabel}` : ''}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {items.length > 1 && (
              <div className="flex items-center gap-1 mr-2">
                <button
                  type="button"
                  onClick={() => onSelect(items[(currentIndex - 1 + items.length) % items.length])}
                  className={`p-1.5 border transition-colors ${
                    isLight
                      ? 'border-gray-300 hover:border-gray-900 hover:bg-gray-900 hover:text-white'
                      : 'border-white/15 hover:border-end-yellow hover:text-end-yellow'
                  }`}
                  aria-label="Previous item"
                >
                  <ChevronLeft size={14} />
                </button>
                <span className="px-1.5 text-[11px] opacity-60 tabular-nums">
                  {currentIndex + 1}/{items.length}
                </span>
                <button
                  type="button"
                  onClick={() => onSelect(items[(currentIndex + 1) % items.length])}
                  className={`p-1.5 border transition-colors ${
                    isLight
                      ? 'border-gray-300 hover:border-gray-900 hover:bg-gray-900 hover:text-white'
                      : 'border-white/15 hover:border-end-yellow hover:text-end-yellow'
                  }`}
                  aria-label="Next item"
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              className={`p-1.5 border transition-colors ${
                isLight
                  ? 'border-gray-300 hover:bg-black hover:text-white'
                  : 'border-white/15 hover:border-end-yellow hover:text-end-yellow'
              }`}
              aria-label="Close detail modal"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* 主体双栏 */}
        <div key={item.id} className="flex-1 overflow-y-auto grid grid-cols-1 md:grid-cols-12 custom-scrollbar">
          {/* 左侧：实物照片或技术蓝图（支持多视角切换） */}
          <div
            className={`md:col-span-6 relative min-h-[300px] md:min-h-[440px] border-b md:border-b-0 md:border-r flex flex-col ${
              isLight ? 'border-gray-300 bg-gray-100' : 'border-white/10 bg-[#0c0c0c]'
            }`}
          >
            <div className="relative flex-1 flex items-center justify-center overflow-hidden min-h-[280px]">
              {activePhoto ? (
                <>
                  {/* 竖图/完整展示模式下叠加氛围光背景，避免留白生硬 */}
                  <img
                    src={activePhoto.src}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-30 pointer-events-none"
                  />
                  <img
                    src={activePhoto.src}
                    alt={`${item.name} - ${activePhoto.label}`}
                    className={`relative z-10 w-full h-full max-h-[440px] ${
                      item.imageFit === 'contain' ? 'object-contain p-3' : 'object-contain'
                    }`}
                  />
                </>
              ) : (
                <div className="w-full h-full min-h-[280px]">
                  <ItemBlueprint
                    kind={item._blueprintKind}
                    theme={theme}
                    code={item.code}
                  />
                </div>
              )}

              <div className="absolute top-3 right-3 z-20">
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-mono border backdrop-blur-sm ${
                    isLight ? statusStyle.badgeLight : statusStyle.badgeDark
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${statusStyle.dot}`} />
                  {lang === 'CN' ? item.status : item.statusEn || item.status}
                </span>
              </div>
            </div>

            {/* 多角度缩略图切换条 */}
            {photos.length > 1 && (
              <div
                className={`flex items-center gap-2 px-3 py-2.5 border-t ${
                  isLight ? 'border-gray-300 bg-white/90' : 'border-white/10 bg-black/70'
                }`}
              >
                {photos.map((photo, pIdx) => {
                  const isCurrent = pIdx === activePhotoIdx;
                  return (
                    <button
                      key={pIdx}
                      type="button"
                      onClick={() => setPhotoState({ itemId: item.id, index: pIdx })}
                      className={`flex items-center gap-2 px-2 py-1 border text-[11px] font-mono transition-all ${
                        isCurrent
                          ? isLight
                            ? 'border-amber-600 bg-end-yellow/15 text-amber-900 font-bold'
                            : 'border-end-yellow bg-end-yellow/15 text-end-yellow font-bold'
                          : isLight
                            ? 'border-gray-300 text-gray-600 hover:border-gray-900'
                            : 'border-white/15 text-gray-400 hover:border-white/40 hover:text-white'
                      }`}
                    >
                      <img
                        src={photo.src}
                        alt={photo.label}
                        className="w-8 h-6 object-cover border border-white/15"
                      />
                      <span>{photo.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* 右侧：完整档案参数 */}
          <div className="md:col-span-6 p-4 md:p-6 flex flex-col gap-5">
            <div>
              <div
                className={`font-mono text-[11px] tracking-widest font-bold mb-1 ${
                  isLight ? 'text-amber-700' : 'text-end-yellow'
                }`}
              >
                {item.brand}
              </div>
              <h3 className="text-xl md:text-2xl font-black tracking-tight leading-snug">
                {item.name}
              </h3>
              {item.enName && (
                <div className="font-mono text-xs opacity-50 mt-1">{item.enName}</div>
              )}
            </div>

            {item.summary && item.notes && item.summary !== item.notes && item.statusType !== 'template' && (
              <p className="text-sm leading-relaxed opacity-80">{item.summary}</p>
            )}

            {/* 评分 + 年份 */}
            <div
              className={`flex flex-wrap items-center justify-between gap-3 py-3 border-y ${
                isLight ? 'border-gray-300' : 'border-white/10'
              }`}
            >
              <div>
                <div className="text-[10px] font-mono opacity-50 mb-1">
                  {lang === 'CN' ? '主观喜爱度 / RATING' : 'PERSONAL RATING'}
                </div>
                <TacticalRatingBar rating={item.rating} theme={theme} />
              </div>
              {item.acquired && (
                <div className="text-right">
                  <div className="text-[10px] font-mono opacity-50 mb-1">
                    {lang === 'CN' ? '归档年份' : 'ARCHIVED'}
                  </div>
                  <div className="font-mono text-xs font-bold">{item.acquired}</div>
                </div>
              )}
            </div>

            {/* 规格参数表 */}
            {item.specs && item.specs.length > 0 && (
              <div>
                <div className="text-[10px] font-mono tracking-widest opacity-55 mb-2.5">
                  // {lang === 'CN' ? '实物规格参数' : 'SPECIFICATIONS'}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {item.specs.map((spec, idx) => (
                    <div
                      key={idx}
                      className={`p-2.5 border ${
                        isLight
                          ? 'bg-white border-gray-300'
                          : 'bg-white/[0.03] border-white/10'
                      }`}
                    >
                      <div className="text-[10px] font-mono opacity-50">{spec.label}</div>
                      <div className="text-xs font-bold mt-0.5 break-words">{spec.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 体验手记 */}
            <div>
              <div className="text-[10px] font-mono tracking-widest opacity-55 mb-2">
                // {lang === 'CN' ? '个人体验与备注' : 'FIELD NOTES'}
              </div>
              <p
                className={`text-sm leading-relaxed border-l-2 border-end-yellow pl-3.5 py-1 ${
                  isLight ? 'text-gray-700' : 'text-gray-300'
                }`}
              >
                {item.notes || item.summary}
              </p>
            </div>

            {/* 标签 */}
            {item.tags && item.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`px-2 py-0.5 text-[10px] font-mono border ${
                      isLight
                        ? 'border-gray-300 bg-white text-gray-700'
                        : 'border-white/15 bg-white/5 text-gray-300'
                    }`}
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* 数据定位提示（方便作者后续直接编辑） */}
            <div
              className={`mt-auto pt-3 border-t text-[10px] font-mono flex flex-wrap items-center justify-between gap-x-3 gap-y-1 opacity-65 ${
                isLight ? 'border-gray-300' : 'border-white/10'
              }`}
            >
              <span className="break-all">SRC: {dataPathHint}</span>
              <span className="shrink-0">ID: {item.id}</span>
            </div>
          </div>
        </div>
      </Motion.div>
    </SignalDialog>
  );
};

// ----------------------------------------------------------------------------
// 快速录入代码模板生成器弹窗 (方便作者后续直接添加实物)
// ----------------------------------------------------------------------------
const AddTemplateModal = ({
  onClose,
  initialCategory,
  initialSubCategory,
  theme,
  lang,
}) => {
  const isLight = theme === 'light';
  const [catId, setCatId] = useState(initialCategory || 'badminton');
  const [subId, setSubId] = useState(
    initialSubCategory && initialSubCategory !== 'all' ? initialSubCategory : 'rackets'
  );
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [imageFile, setImageFile] = useState('');
  const [statusText, setStatusText] = useState('主力服役');
  const [summary, setSummary] = useState('');
  const [specValues, setSpecValues] = useState({});
  const [copied, setCopied] = useState(false);

  const activeCategoryObj = useMemo(
    () => SIGNAL_CATEGORIES.find((c) => c.id === catId) || SIGNAL_CATEGORIES[0],
    [catId]
  );

  const activeSubObj = useMemo(
    () =>
      catId === 'badminton'
        ? activeCategoryObj.subCategories.find((s) => s.id === subId) ||
          activeCategoryObj.subCategories[0]
        : null,
    [catId, subId, activeCategoryObj]
  );

  const specFields = useMemo(
    () => (activeSubObj ? activeSubObj.specKeys : activeCategoryObj.specKeys || []),
    [activeSubObj, activeCategoryObj]
  );

  const prefix = activeSubObj ? activeSubObj.prefix : activeCategoryObj.prefix || 'ITEM';
  const targetPath =
    catId === 'badminton'
      ? `signalCollections.badminton.${subId}`
      : `signalCollections.${catId}`;

  const nextIndexStr = useMemo(() => {
    const existingList =
      catId === 'badminton'
        ? signalCollections.badminton[subId] || []
        : signalCollections[catId] || [];
    return String(existingList.length + 1).padStart(2, '0');
  }, [catId, subId]);

  const generatedSnippet = useMemo(() => {
    const safeSlug = `${prefix.toLowerCase()}-${nextIndexStr}`;
    const safeImage = imageFile.trim() ? `"signal/${imageFile.trim()}"` : 'null';
    const specLines = specFields
      .map((field) => {
        const val = (specValues[field.key] || field.placeholder.replace(/^例如：/, '')).replace(/'/g, "\\'");
        return `    { label: '${field.key}', value: '${val}' },`;
      })
      .join('\n');

    return `{
  id: '${safeSlug}',
  code: '${prefix}-${nextIndexStr}',
  name: '${(name.trim() || `我的新${activeSubObj ? activeSubObj.label.CN : activeCategoryObj.label.CN}`).replace(/'/g, "\\'")}',
  brand: '${(brand.trim() || 'BRAND').replace(/'/g, "\\'")}',
  status: '${(statusText.trim() || '主力服役').replace(/'/g, "\\'")}',
  statusEn: 'ACTIVE',
  statusType: 'active', // 'active' | 'display' | 'archive'
  image: ${safeImage}, // 图片放在 public/signal/ 或用 import 引入
  imageFit: 'cover', // 竖图/手办全身可改为 'contain'
  rating: 9.0,
  acquired: '${new Date().getFullYear()}',
  tags: ['${activeSubObj ? activeSubObj.label.CN : activeCategoryObj.label.CN}'],
  specs: [
${specLines}
  ],
  summary: '${(summary.trim() || '一句话记录这件实物的亮点与体验。').replace(/'/g, "\\'")}',
  notes: '${(summary.trim() || '在这里补充更详细的使用手感、参数搭配或收藏故事。').replace(/'/g, "\\'")}',
},`;
  }, [prefix, nextIndexStr, imageFile, specFields, specValues, name, brand, statusText, summary, activeSubObj, activeCategoryObj]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedSnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <SignalDialog title={lang === 'CN' ? '新增实物模板' : 'Add template'} onClose={onClose}>
      <Motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-4xl max-h-[90vh] overflow-hidden border flex flex-col ${
          isLight
            ? 'bg-[#F6F6F3] border-gray-800 text-gray-900 shadow-2xl'
            : 'bg-[#121212] border-end-yellow/40 text-white shadow-2xl'
        }`}
      >
        <div className="h-1 w-full bg-end-yellow" />
        <div
          className={`flex items-center justify-between px-5 py-3 border-b font-mono text-xs ${
            isLight ? 'border-gray-300 bg-white/80' : 'border-white/10 bg-black/40'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <Plus size={14} className="text-end-yellow" />
            <span className="font-bold tracking-wider">
              {lang === 'CN' ? '实物录入生成器 // SIGNAL DATA TEMPLATE' : 'ENTRY BUILDER // SIGNAL DATA TEMPLATE'}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'CN' ? '关闭模板' : 'Close template'}
            className={`p-1.5 border transition-colors ${
              isLight
                ? 'border-gray-300 hover:bg-black hover:text-white'
                : 'border-white/15 hover:border-end-yellow hover:text-end-yellow'
            }`}
          >
            <X size={16} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 custom-scrollbar">
          {/* 左侧：表单 */}
          <div className={`lg:col-span-6 p-5 space-y-4 border-b lg:border-b-0 lg:border-r ${isLight ? 'border-gray-300' : 'border-white/10'}`}>
            <div>
              <label className="block text-[10px] font-mono opacity-60 mb-1.5">
                01 // 选择大分类
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {SIGNAL_CATEGORIES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setCatId(c.id);
                      setSpecValues({});
                    }}
                    className={`py-2 px-2 text-xs font-mono border transition-all ${
                      catId === c.id
                        ? 'bg-end-yellow text-black border-end-yellow font-bold'
                        : isLight
                          ? 'bg-white border-gray-300 text-gray-700 hover:border-gray-700'
                          : 'bg-white/5 border-white/10 text-gray-300 hover:border-white/40'
                    }`}
                  >
                    {c.label.CN}
                  </button>
                ))}
              </div>
            </div>

            {catId === 'badminton' && (
              <div>
                <label className="block text-[10px] font-mono opacity-60 mb-1.5">
                  02 // 选择羽毛球子分类
                </label>
                <div className="grid grid-cols-4 gap-1.5">
                  {activeCategoryObj.subCategories.map((sub) => (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => {
                        setSubId(sub.id);
                        setSpecValues({});
                      }}
                      className={`py-1.5 px-2 text-xs font-mono border transition-all ${
                        subId === sub.id
                          ? isLight
                            ? 'bg-gray-900 text-end-yellow border-gray-900 font-bold'
                            : 'bg-end-yellow/20 text-end-yellow border-end-yellow font-bold'
                          : isLight
                            ? 'bg-white border-gray-300 text-gray-700'
                            : 'bg-white/5 border-white/10 text-gray-400'
                      }`}
                    >
                      {sub.label.CN}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-mono opacity-60 mb-1">实物名称</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="例如：天斧 100ZZ 藏青"
                  className={`w-full px-3 py-2 text-xs font-mono border focus:outline-none focus:border-end-yellow ${
                    isLight ? 'bg-white border-gray-300 text-black' : 'bg-black/40 border-white/15 text-white'
                  }`}
                />
              </div>
              <div>
                <label className="block text-[10px] font-mono opacity-60 mb-1">品牌 / 厂商</label>
                <input
                  type="text"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  placeholder="例如：YONEX"
                  className={`w-full px-3 py-2 text-xs font-mono border focus:outline-none focus:border-end-yellow ${
                    isLight ? 'bg-white border-gray-300 text-black' : 'bg-black/40 border-white/15 text-white'
                  }`}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-mono opacity-60 mb-1">状态标签</label>
                <input
                  type="text"
                  value={statusText}
                  onChange={(e) => setStatusText(e.target.value)}
                  placeholder="主力服役 / 收藏中 / 在喝"
                  className={`w-full px-3 py-2 text-xs font-mono border focus:outline-none focus:border-end-yellow ${
                    isLight ? 'bg-white border-gray-300 text-black' : 'bg-black/40 border-white/15 text-white'
                  }`}
                />
              </div>
              <div>
                <label className="block text-[10px] font-mono opacity-60 mb-1">照片文件名（选填）</label>
                <input
                  type="text"
                  value={imageFile}
                  onChange={(e) => setImageFile(e.target.value)}
                  placeholder="例如：100zz.jpg"
                  className={`w-full px-3 py-2 text-xs font-mono border focus:outline-none focus:border-end-yellow ${
                    isLight ? 'bg-white border-gray-300 text-black' : 'bg-black/40 border-white/15 text-white'
                  }`}
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono opacity-60 mb-1.5">核心参数（自动匹配该品类）</label>
              <div className="grid grid-cols-2 gap-2.5">
                {specFields.map((field) => (
                  <div key={field.key}>
                    <span className="block text-[10px] font-mono opacity-50 mb-0.5">{field.key}</span>
                    <input
                      type="text"
                      value={specValues[field.key] || ''}
                      onChange={(e) =>
                        setSpecValues((prev) => ({ ...prev, [field.key]: e.target.value }))
                      }
                      placeholder={field.placeholder}
                      className={`w-full px-2.5 py-1.5 text-xs font-mono border focus:outline-none focus:border-end-yellow ${
                        isLight ? 'bg-white border-gray-300 text-black' : 'bg-black/40 border-white/15 text-white'
                      }`}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono opacity-60 mb-1">简评 / 体验备注</label>
              <textarea
                rows={2}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="记录打感、风味、做工亮点或入手故事..."
                className={`w-full px-3 py-2 text-xs font-mono border resize-none focus:outline-none focus:border-end-yellow ${
                  isLight ? 'bg-white border-gray-300 text-black' : 'bg-black/40 border-white/15 text-white'
                }`}
              />
            </div>
          </div>

          {/* 右侧：实时生成的可粘贴代码片段 */}
          <div className="lg:col-span-6 min-w-0 p-5 flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-[11px] font-mono break-all">
                <span className="opacity-60">粘贴到 </span>
                <span className="text-end-yellow font-bold">src/signalData.js</span>
                <span className="opacity-60"> → </span>
                <span className={isLight ? 'text-gray-900 font-bold' : 'text-end-cyan'}>{targetPath}</span>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-bold transition-all ${
                  copied
                    ? 'bg-green-500 text-black'
                    : 'bg-end-yellow text-black hover:bg-white'
                }`}
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? '已复制' : '复制代码'}</span>
              </button>
            </div>

            <pre className="flex-1 p-4 bg-[#0c0c0c] text-gray-200 border border-white/10 text-xs font-mono leading-relaxed whitespace-pre-wrap break-all overflow-auto custom-scrollbar max-h-[340px]">
              <code>{generatedSnippet}</code>
            </pre>

            <div
              className={`p-3 border text-[11px] font-mono leading-relaxed space-y-1 ${
                isLight
                  ? 'bg-amber-50 border-amber-300 text-amber-950'
                  : 'bg-end-yellow/5 border-end-yellow/30 text-gray-300'
              }`}
            >
              <div className="font-bold text-end-yellow">TIP // 图片放置方式</div>
              <div>1. 把拍好的实物图放进 <code className="text-end-cyan">public/signal/</code> 目录，上面填文件名即可自动加载；</div>
              <div>2. 或者放进 <code className="text-end-cyan">src/assets/signal/</code> 并用 ES <code className="text-end-cyan">import</code> 引入。</div>
            </div>
          </div>
        </div>
      </Motion.div>
    </SignalDialog>
  );
};

// ----------------------------------------------------------------------------
function CoffeeBean() {
  return (
    <svg className="coffee-bean" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path d="M2 15C-2 8 9 -3 16 3C9 5 12 13 2 15ZM4 17C13 14 10 7 18 5C22 13 11 23 4 17Z" />
    </svg>
  );
}

function CoffeeCaption({ item }) {
  const notes = item.specs?.find(spec => spec.label.includes('风味'))?.value;
  return (
    <>
      <h3>{item.previewName || item.name}</h3>
      <div className="coffee-flavors">
        <CoffeeBean />
        {item.previewNotes || notes?.split(' · ').slice(0, 3).join(' · ') || item.brand?.split(' // ')[0]}
        <ArrowUpRight aria-hidden="true" />
      </div>
    </>
  );
}

// 完整名称与规格保留在详情中。
function SignalCard({ item, offset, theme, lang, onSelect, onOpen }) {
  const photos = getItemPhotos(item);
  const [photoIndex, setPhotoIndex] = useState(0);
  const photo = photos[photoIndex];
  const brand = item.brand?.split(' // ')[0];
  const label = photo ? brand : (lang === 'CN' ? '待收录' : 'BLUEPRINT');
  const current = offset === 0;
  const coffee = item._category === 'coffee';

  return (
    <article
      className="signal-card"
      data-kind={item._blueprintKind}
      data-offset={offset}
      style={{ '--side': Math.sign(offset), '--depth': Math.abs(offset), '--tint': item.previewTint }}
    >
      <button
        type="button"
        className="signal-open"
        aria-label={item.name}
        aria-current={current ? 'true' : undefined}
        aria-haspopup={current ? 'dialog' : undefined}
        tabIndex={current ? 0 : -1}
        onClick={() => current ? onOpen(item, photoIndex) : onSelect(item.id)}
      >
        <div className="signal-art">
          {photo && ['shoes', 'rackets'].includes(item._subCategory) && (
            <img className="signal-backdrop" src={photo.src} alt="" />
          )}
          {photo ? (
            <img src={photo.src} alt="" draggable="false" decoding="async"
              style={{ objectPosition: item.previewPosition }} />
          ) : (
            <ItemBlueprint kind={item._blueprintKind} theme={theme} code={item.code} preview />
          )}
        </div>
        <div className="signal-caption">
          {coffee ? <CoffeeCaption item={item} /> : (
            <>
              <div className="signal-brand">
                {label}
                <ArrowUpRight aria-hidden="true" />
              </div>
              <h3>{item.previewName || item.name}</h3>
            </>
          )}
        </div>
        <span className="signal-spine" aria-hidden="true">{coffee ? label : item.code}</span>
      </button>
      {current && photos.length > 1 && (
        <div className="signal-angles">
          {photos.map(({ label }, index) => (
            <button
              key={index}
              type="button"
              aria-label={label}
              aria-pressed={index === photoIndex}
              onClick={() => setPhotoIndex(index)}
            >
              {label.replace(/视角|细节/g, '')}
            </button>
          ))}
        </div>
      )}
    </article>
  );
}

// 表盘只作背景，切换藏品时外圈跟着转过一格。
const SignalDial = React.memo(function SignalDial({ index }) {
  return (
    <svg className="signal-dial" viewBox="-360 -360 720 720" fill="none" aria-hidden="true">
      <circle r="341" stroke="currentColor" opacity=".2" />
      <circle r="304" stroke="currentColor" opacity=".3" strokeDasharray="2 6" />
      <circle r="280" stroke="currentColor" opacity=".15" />
      <g className="signal-ticks" style={{ transform: `rotate(${index * 10}deg)` }}>
        {Array.from({ length: 144 }, (_, i) => (
          <path
            key={i}
            d={i % 12 === 0 ? 'M0 -341v21' : i % 4 === 0 ? 'M0 -341v12' : 'M0 -341v5'}
            transform={`rotate(${i * 2.5})`}
            stroke={i % 12 === 0 ? 'var(--signal-yellow)' : 'currentColor'}
            strokeWidth={i % 12 === 0 ? 2 : 1}
            opacity={i % 12 === 0 ? 1 : .42}
          />
        ))}
      </g>
      {[0, 90, 180, 270].map(angle => (
        <g key={angle} transform={`rotate(${angle})`} fill="var(--signal-yellow)">
          <path d="M-5 -352H5L0 -345Z" />
          <path d="M-69 -338A345 345 0 0 1 69 -338" fill="none" stroke="var(--signal-yellow)" strokeWidth="2" />
        </g>
      ))}
    </svg>
  );
});

const formatIndex = number => String(number).padStart(2, '0');

function SignalDeck({ items, activeId, onSelect, onOpen, theme, lang, paused }) {
  const touch = useRef(null);
  const stage = useRef(null);
  const count = items.length;
  const index = Math.max(0, items.findIndex(item => item.id === activeId));
  const coffee = items[index]._category === 'coffee';
  const isCN = lang === 'CN';

  const step = React.useCallback((direction) => {
    onSelect(items[(index + direction + count) % count].id);
  }, [count, index, items, onSelect]);

  // 焦点随主卡移动，方向键切换后按 Enter 仍能打开当前藏品。
  useLayoutEffect(() => {
    if (!paused && stage.current.contains(document.activeElement)) {
      stage.current.querySelector('.signal-open[aria-current]')?.focus({ preventScroll: true });
    }
  }, [index, paused]);

  useEffect(() => {
    if (paused || count < 2) return;
    function handleKey(event) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey ||
          event.target.closest?.('input, textarea, select, dialog, [contenteditable], .signal-picker:has(.signal-options)')) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      step(event.key === 'ArrowRight' ? 1 : -1);
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [count, step, paused]);

  function onTouchEnd(event) {
    const start = touch.current;
    touch.current = null;
    if (!start || count < 2) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > Math.max(36, Math.abs(dy) * 1.4)) step(dx < 0 ? 1 : -1);
  }

  return (
    <section className="signal-deck" data-category={items[index]._category}
      style={{ '--tint': items[index].previewTint || '#d5955c' }}
      aria-label={isCN ? '藏品浏览' : 'Collection carousel'}>
      <div
        ref={stage}
        className="signal-stage"
        onTouchStart={event => { touch.current = event.touches.length === 1 ? event.touches[0] : null; }}
        onTouchEnd={onTouchEnd}
        onTouchCancel={() => { touch.current = null; }}
      >
        {!coffee && <SignalDial index={index} />}
        {items.map((item, i) => {
          // 环绕排序，最多渲染前后各两张，不复制短列表里的藏品。
          let offset = (i - index + count) % count;
          if (offset > count / 2 || (offset === count / 2 && i < index)) offset -= count;
          if (Math.abs(offset) > 2) return null;
          return (
            <SignalCard key={item.id} item={item} offset={offset} theme={theme} lang={lang}
              onSelect={onSelect} onOpen={onOpen} />
          );
        })}
      </div>
      <span className="sr-only" aria-live="polite">
        {index + 1} / {count} · {items[index].name}
      </span>
      {count > 1 && (
        <div className="signal-controls">
          <button type="button" className="signal-step" onClick={() => step(-1)}
            aria-label={isCN ? '上一件' : 'Previous item'}>
            <ChevronLeft />
          </button>
          <strong>{formatIndex(index + 1)}</strong>
          <div className="signal-steps">
            {items.map((item, i) => (
              <button key={item.id} type="button" aria-label={item.name} title={item.name}
                aria-current={index === i ? 'true' : undefined} onClick={() => onSelect(item.id)}>
                {coffee && <CoffeeBean />}
              </button>
            ))}
          </div>
          <span>{formatIndex(count)}</span>
          <button type="button" className="signal-step" onClick={() => step(1)}
            aria-label={isCN ? '下一件' : 'Next item'}>
            <ChevronRight />
          </button>
        </div>
      )}
    </section>
  );
}

function FilterPicker({ options, value, onChange, lang }) {
  const [open, setOpen] = useState(false);
  const picker = useRef(null);
  const trigger = useRef(null);
  const label = options.find(option => option.id === value)?.label;
  const title = `${lang === 'CN' ? '筛选' : 'Filter'} · ${label}`;

  useEffect(() => {
    if (!open) return;
    const outside = (event) => {
      if (!picker.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);

  function close() {
    setOpen(false);
    trigger.current.focus();
  }

  return (
    <div
      ref={picker}
      className="signal-picker"
      onBlur={e => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={e => {
        if (open && e.key === 'Escape') close();
      }}
    >
      <button
        type="button"
        ref={trigger}
        title={title}
        aria-label={title}
        aria-expanded={open}
        className="signal-tool"
        data-filtered={value !== 'all'}
        onClick={() => setOpen(!open)}
      >
        <SlidersHorizontal size={17} />
        <span>{label}</span>
        <ChevronDown size={13} />
      </button>
      {open && (
        <div className="signal-options">
          {options.map(option => (
            <button
              key={option.id}
              type="button"
              aria-pressed={option.id === value}
              onClick={() => {
                onChange(option.id);
                close();
              }}
            >
              {option.icon}
              {option.label}
              <small>{option.count}</small>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function SignalSection({ theme = 'dark', lang = 'EN', initialCategory }) {
  const [categoryId, setCategoryId] = useState(initialCategory);
  const [filter, setFilter] = useState('all');
  const [searching, setSearching] = useState(false);
  const [query, setQuery] = useState('');
  const [selection, setSelection] = useState(null);
  const [templateModalOpen, setTemplateModalOpen] = useState(false);
  const searchTrigger = useRef(null);
  const [activeId, setActiveId] = useState(null);
  const category = SIGNAL_CATEGORIES.find(c => c.id === categoryId) || SIGNAL_CATEGORIES[0];
  const collection = signalCollections[category.id];
  const isCN = lang === 'CN';

  const items = useMemo(() => {
    const group = (list, sub) => list.map(item => ({
      ...item,
      _category: category.id,
      _categoryLabel: category.label[lang],
      _subCategory: sub?.id,
      _subCategoryLabel: sub?.label[lang],
      _blueprintKind: sub?.id || category.id,
    }));
    return category.subCategories
      ? category.subCategories.flatMap(sub => group(collection[sub.id], sub))
      : group(collection);
  }, [collection, category, lang]);

  const options = useMemo(() => {
    const all = { id: 'all', label: isCN ? '全部' : 'All', count: items.length, icon: <Layers size={15} /> };
    if (category.subCategories) {
      return [all, ...category.subCategories.filter(sub => collection[sub.id].length > 0).map(sub => ({
        id: sub.id,
        label: sub.label[lang],
        count: collection[sub.id].length,
        icon: <SubCategoryIcon subId={sub.id} />,
      }))];
    }
    const counts = new Map();
    items.forEach(item => item.tags?.forEach(tag => {
      if (tag !== '待上传实物') counts.set(tag, (counts.get(tag) || 0) + 1);
    }));
    return [all, ...Array.from(counts, ([id, count]) => ({ id, label: id, count, icon: <Tag size={14} /> }))];
  }, [category, collection, items, isCN, lang]);

  const visibleItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(item => {
      if (filter !== 'all' && !(category.subCategories
        ? item._subCategory === filter
        : item.tags?.includes(filter))) return false;
      return !q || [
        item.name, item.previewName, item.enName, item.brand, item.code, item.summary,
        item.status, item.statusEn, item._subCategoryLabel, ...(item.tags || []),
        ...(item.specs || []).map(s => `${s.label} ${s.value}`),
      ].join(' ').toLowerCase().includes(q);
    });
  }, [items, filter, category, query]);

  function resetFilters() {
    setQuery('');
    setFilter('all');
    setSearching(false);
    setActiveId(null);
  }

  function closeSearch() {
    setQuery('');
    setSearching(false);
    setActiveId(null);
    requestAnimationFrame(() => searchTrigger.current?.focus());
  }

  function openItem(item, photoIndex = 0) {
    setActiveId(item.id);
    setSelection({ item, photoIndex });
  }

  const searchLabel = isCN ? '搜索名称或品牌' : 'Search by name or brand';
  const addLabel = isCN ? '新增实物模板' : 'Add template';

  return (
    <div className="signal-gallery" data-theme={theme}>
      <div className="signal-bar">
        <h2>SIGNAL</h2>
        <div className="signal-categories" lang={isCN ? 'zh' : 'en'} role="group" aria-label={isCN ? '收藏分类' : 'Collections'}>
          {SIGNAL_CATEGORIES.map(cat => (
            <button
              type="button"
              key={cat.id}
              title={cat.label[lang]}
              aria-label={cat.label[lang]}
              aria-pressed={category.id === cat.id}
              onClick={() => {
                setCategoryId(cat.id);
                resetFilters();
              }}
            >
              <CategoryIcon categoryId={cat.id} />
              <span>{cat.label[lang]}</span>
            </button>
          ))}
        </div>
        <div className="signal-tools">
          <FilterPicker
            options={options}
            value={filter}
            lang={lang}
            onChange={id => {
              setFilter(id);
              setActiveId(null);
            }}
          />
          <button
            type="button"
            className="signal-tool"
            ref={searchTrigger}
            aria-label={searchLabel}
            title={searchLabel}
            aria-expanded={searching}
            onClick={() => setSearching(true)}
          >
            <Search size={18} />
          </button>
          <button
            type="button"
            className="signal-tool"
            aria-label={addLabel}
            title={addLabel}
            onClick={() => setTemplateModalOpen(true)}
          >
            <Plus size={20} />
          </button>
        </div>
        {searching && (
          <div className="signal-search">
            <Search size={18} />
            <input
              autoFocus
              aria-label={searchLabel}
              placeholder={searchLabel}
              value={query}
              onKeyDown={e => {
                if (e.key === 'Escape' && !e.nativeEvent.isComposing) closeSearch();
              }}
              onChange={e => {
                setQuery(e.target.value);
                setActiveId(null);
              }}
            />
            <small aria-live="polite">{visibleItems.length} / {items.length}</small>
            <button type="button" className="signal-tool" aria-label={isCN ? '关闭搜索' : 'Close search'} onClick={closeSearch}>
              <X size={18} />
            </button>
          </div>
        )}
      </div>

      {visibleItems.length ? (
        <SignalDeck
          key={`${category.id}-${filter}`}
          items={visibleItems}
          activeId={activeId}
          onSelect={setActiveId}
          onOpen={openItem}
          theme={theme}
          lang={lang}
          paused={Boolean(selection || templateModalOpen)}
        />
      ) : (
        <div className="signal-empty">
          <p>{isCN ? '没有找到匹配的藏品' : 'No matching items'}</p>
          <button type="button" onClick={resetFilters}>{isCN ? '重置筛选' : 'Reset filters'}</button>
        </div>
      )}

      <AnimatePresence>
        {selection && (
          <SpecSheetModal
            item={selection.item}
            initialPhotoIndex={selection.photoIndex}
            items={visibleItems}
            onClose={() => setSelection(null)}
            onSelect={openItem}
            theme={theme}
            lang={lang}
          />
        )}
        {templateModalOpen && (
          <AddTemplateModal
            onClose={() => setTemplateModalOpen(false)}
            initialCategory={category.id}
            initialSubCategory={category.subCategories ? filter : 'all'}
            theme={theme}
            lang={lang}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
