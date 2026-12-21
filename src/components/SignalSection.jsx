import React, { useState, useMemo, useEffect, useRef } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import {
  Radio,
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
// 实物详情检查弹窗 (Spec Sheet Modal)
// ----------------------------------------------------------------------------
const SpecSheetModal = ({
  item,
  items,
  onClose,
  onSelect,
  theme,
  lang,
}) => {
  const isLight = theme === 'light';
  const currentIndex = items.findIndex((i) => i.id === item?.id);
  const [photoState, setPhotoState] = useState({ itemId: item?.id, index: 0 });

  useEffect(() => {
    if (!item) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && items.length > 1) {
        onSelect(items[(currentIndex - 1 + items.length) % items.length]);
      }
      if (e.key === 'ArrowRight' && items.length > 1) {
        onSelect(items[(currentIndex + 1) % items.length]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, items, currentIndex, onClose, onSelect]);

  if (!item) return null;

  const photos = getItemPhotos(item);
  const activePhotoIdx = photoState.itemId === item.id ? Math.min(photoState.index, Math.max(photos.length - 1, 0)) : 0;
  const activePhoto = photos[activePhotoIdx] || null;
  const statusStyle = STATUS_STYLES[item.statusType] || STATUS_STYLES.archive;
  const dataPathHint = item._subCategory
    ? `signalCollections.badminton.${item._subCategory}`
    : `signalCollections.${item._category}`;

  return (
    <Motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/75 backdrop-blur-md"
      onClick={onClose}
    >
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
          className={`flex items-center justify-between px-5 py-3 border-b font-mono text-xs ${
            isLight ? 'border-gray-300 bg-white/80' : 'border-white/10 bg-black/40'
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="bg-end-yellow text-black font-bold px-2 py-0.5">{item.code}</span>
            <span className="truncate opacity-70">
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
        <div className="flex-1 overflow-y-auto grid grid-cols-1 md:grid-cols-12 custom-scrollbar">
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
                      item.imageFit === 'contain' ? 'object-contain p-3' : 'object-contain md:object-cover'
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
                          ? 'border-end-yellow bg-end-yellow/15 text-end-yellow font-bold'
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
          <div className="md:col-span-6 p-6 flex flex-col gap-5">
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
    </Motion.div>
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

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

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
    <Motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/75 backdrop-blur-md"
      onClick={onClose}
    >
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
          <div className="lg:col-span-6 p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <div className="text-[11px] font-mono">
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

            <pre className="flex-1 p-4 bg-[#0c0c0c] text-gray-200 border border-white/10 text-xs font-mono leading-relaxed overflow-auto custom-scrollbar max-h-[340px]">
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
    </Motion.div>
  );
};

// ----------------------------------------------------------------------------
// SIGNAL 主板块组件
// ----------------------------------------------------------------------------
export default function SignalSection({ theme = 'dark', lang = 'EN', initialCategory = null }) {
  const isLight = theme === 'light';
  const validInitial =
    initialCategory && SIGNAL_CATEGORIES.some((c) => c.id === initialCategory)
      ? initialCategory
      : 'badminton';
  const [activeCategory, setActiveCategory] = useState(validInitial);
  const [activeBadmintonSub, setActiveBadmintonSub] = useState('all');
  const [activeTag, setActiveTag] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);
  const [templateModalOpen, setTemplateModalOpen] = useState(false);
  const [cardPhotoIndexMap, setCardPhotoIndexMap] = useState({});
  const gridScrollRef = useRef(null);

  const handleSelectCategory = (nextCatId) => {
    setActiveCategory(nextCatId);
    setActiveTag('all');
    if (nextCatId !== 'badminton') setActiveBadmintonSub('all');
    if (gridScrollRef.current) gridScrollRef.current.scrollTop = 0;
  };

  const handleSelectBadmintonSub = (nextSubId) => {
    setActiveBadmintonSub(nextSubId);
    if (gridScrollRef.current) gridScrollRef.current.scrollTop = 0;
  };

  // 统计各分类和子分类实物数量
  const counts = useMemo(() => {
    const b = signalCollections.badminton;
    const badmintonSubs = {
      rackets: b.rackets.length,
      shoes: b.shoes.length,
      shuttles: b.shuttles.length,
      grips: b.grips.length,
    };
    const badmintonTotal =
      badmintonSubs.rackets + badmintonSubs.shoes + badmintonSubs.shuttles + badmintonSubs.grips;
    const coffeeTotal = signalCollections.coffee.length;
    const figuresTotal = signalCollections.figures.length;
    const merchTotal = signalCollections.merch.length;

    return {
      badminton: badmintonTotal,
      badmintonSubs,
      coffee: coffeeTotal,
      figures: figuresTotal,
      merch: merchTotal,
      total: badmintonTotal + coffeeTotal + figuresTotal + merchTotal,
    };
  }, []);

  const currentCategoryObj =
    SIGNAL_CATEGORIES.find((c) => c.id === activeCategory) || SIGNAL_CATEGORIES[0];

  // 获取当前分类下的全部扁平化实物列表（附带品类元信息）
  const categoryItems = useMemo(() => {
    if (activeCategory === 'badminton') {
      const subMetaMap = Object.fromEntries(
        currentCategoryObj.subCategories.map((s) => [s.id, s])
      );
      const subKeys =
        activeBadmintonSub === 'all'
          ? ['rackets', 'shoes', 'shuttles', 'grips']
          : [activeBadmintonSub];

      return subKeys.flatMap((subKey) =>
        (signalCollections.badminton[subKey] || []).map((item) => ({
          ...item,
          _category: 'badminton',
          _categoryLabel: currentCategoryObj.label[lang],
          _subCategory: subKey,
          _subCategoryLabel: subMetaMap[subKey]?.label[lang] || subKey,
          _subCategoryCn: subMetaMap[subKey]?.label.CN || subKey,
          _blueprintKind: subKey,
        }))
      );
    }

    return (signalCollections[activeCategory] || []).map((item) => ({
      ...item,
      _category: activeCategory,
      _categoryLabel: currentCategoryObj.label[lang],
      _subCategory: null,
      _subCategoryLabel: null,
      _blueprintKind: activeCategory,
    }));
  }, [activeCategory, activeBadmintonSub, currentCategoryObj, lang]);

  // 提取非羽毛球分类下的快捷标签筛选列表
  const availableTags = useMemo(() => {
    if (activeCategory === 'badminton') return [];
    const tagSet = new Set();
    categoryItems.forEach((item) => {
      (item.tags || []).forEach((t) => {
        if (t !== '待上传实物') tagSet.add(t);
      });
    });
    return Array.from(tagSet);
  }, [activeCategory, categoryItems]);

  // 最终展示的列表（叠加标签筛选 + 搜索词）
  const visibleItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return categoryItems.filter((item) => {
      if (activeCategory !== 'badminton' && activeTag !== 'all') {
        if (!(item.tags || []).includes(activeTag)) return false;
      }
      if (!q) return true;
      const haystack = [
        item.name,
        item.enName,
        item.brand,
        item.code,
        item.summary,
        item.status,
        ...(item.tags || []),
        ...(item.specs || []).map((s) => `${s.label} ${s.value}`),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [categoryItems, activeCategory, activeTag, searchQuery]);

  const activeSubObj =
    activeCategory === 'badminton' && activeBadmintonSub !== 'all'
      ? currentCategoryObj.subCategories.find((s) => s.id === activeBadmintonSub)
      : null;

  const addSlotLabel = activeSubObj
    ? lang === 'CN'
      ? `录入新的${activeSubObj.label.CN}`
      : `ADD ${activeSubObj.label.EN}`
    : lang === 'CN'
      ? `录入新的${currentCategoryObj.label.CN}实物`
      : `ADD ${currentCategoryObj.label.EN} ITEM`;

  return (
    <div className="h-full w-full flex flex-col min-h-0 overflow-hidden">
      {/* ================================================================
          1. 顶部 SIGNAL 主标题与频段遥测栏 (保留 SIGNAL 大标题)
         ================================================================ */}
      <div
        className={`flex flex-col lg:flex-row lg:items-end justify-between gap-3 pb-4 mb-4 border-b shrink-0 ${
          isLight ? 'border-gray-300' : 'border-white/10'
        }`}
      >
        <div className="flex items-start gap-3.5">
          <div className="w-1.5 self-stretch bg-end-yellow shrink-0" />
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h2 className="text-2xl md:text-3xl font-black tracking-tight uppercase leading-none flex items-center gap-2.5">
                <span>SIGNAL</span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono font-bold bg-end-yellow text-black tracking-wider">
                  <Radio size={11} />
                  {currentCategoryObj.code} · {currentCategoryObj.freq}
                </span>
              </h2>
            </div>
            <p className={`font-mono text-xs mt-1.5 ${isLight ? 'text-gray-600' : 'text-gray-400'}`}>
              <span className="text-end-yellow">//</span>{' '}
              {lang === 'CN'
                ? '个人娱乐爱好与实物收藏志 · 羽毛球 / 咖啡 / 手办 / 周边'
                : 'PERSONAL HOBBY & PHYSICAL COLLECTION ARCHIVE'}
            </p>
          </div>
        </div>

        {/* 右侧：搜索框 + 总归档数 + 录入模板快捷按钮 */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="relative flex-1 sm:flex-none">
            <Search
              size={14}
              className={`absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none ${
                isLight ? 'text-gray-500' : 'text-gray-400'
              }`}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'CN' ? '检索名称 / 品牌...' : 'Search gear / brand...'}
              className={`w-full sm:w-56 pl-8 pr-7 py-1.5 text-xs font-mono border transition-colors focus:outline-none focus:border-end-yellow ${
                isLight
                  ? 'bg-white/90 border-gray-300 text-gray-900 placeholder-gray-400'
                  : 'bg-black/40 border-white/15 text-white placeholder-gray-500'
              }`}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 opacity-60 hover:opacity-100"
                aria-label="Clear search"
              >
                <X size={12} />
              </button>
            )}
          </div>

          <div
            className={`hidden sm:flex items-center gap-2 px-3 py-1.5 border font-mono text-[11px] ${
              isLight ? 'border-gray-300 bg-white/70 text-gray-700' : 'border-white/10 bg-white/[0.03] text-gray-300'
            }`}
          >
            <Layers size={13} className="text-end-yellow" />
            <span>
              {lang === 'CN' ? '总归档' : 'TOTAL'}{' '}
              <strong className={isLight ? 'text-black' : 'text-white'}>{counts.total}</strong>
            </span>
          </div>

          <button
            type="button"
            onClick={() => setTemplateModalOpen(true)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-bold border transition-all active:scale-95 ${
              isLight
                ? 'bg-gray-900 text-end-yellow border-gray-900 hover:bg-end-yellow hover:text-black hover:border-end-yellow'
                : 'bg-end-yellow text-black border-end-yellow hover:bg-white hover:border-white'
            }`}
          >
            <Plus size={14} />
            <span>{lang === 'CN' ? '新增实物模板' : 'ADD TEMPLATE'}</span>
          </button>
        </div>
      </div>

      {/* ================================================================
          2. 四大娱乐爱好一级分类切换栏 (羽毛球 / 咖啡 / 手办 / 周边)
         ================================================================ */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 mb-3.5 shrink-0">
        {SIGNAL_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          const catCount = counts[cat.id] || 0;

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleSelectCategory(cat.id)}
              className={`group relative text-left px-3.5 py-2.5 md:px-4 md:py-3 border transition-all duration-200 overflow-hidden ${
                isActive
                  ? isLight
                    ? 'bg-gray-950 text-white border-gray-950 shadow-[4px_4px_0px_#FFC107]'
                    : 'bg-end-yellow/12 text-white border-end-yellow shadow-[0_0_20px_rgba(255,193,7,0.12)]'
                  : isLight
                    ? 'bg-white/80 text-gray-800 border-gray-300 hover:border-gray-900 hover:bg-white'
                    : 'bg-white/[0.03] text-gray-300 border-white/10 hover:border-white/30 hover:bg-white/[0.06]'
              }`}
            >
              {/* 顶部微标：编号 + 数量 */}
              <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                <span className={isActive ? 'text-end-yellow font-bold' : 'opacity-50'}>
                  {cat.code}
                </span>
                <span
                  className={`px-1.5 py-0.25 tabular-nums ${
                    isActive
                      ? 'bg-end-yellow text-black font-bold'
                      : isLight
                        ? 'bg-gray-200 text-gray-700'
                        : 'bg-white/10 text-gray-400'
                  }`}
                >
                  {String(catCount).padStart(2, '0')}
                </span>
              </div>

              {/* 图标 + 中英双语标题 */}
              <div className="flex items-center gap-2.5">
                <div
                  className={`p-1.5 border transition-colors ${
                    isActive
                      ? 'border-end-yellow/60 text-end-yellow bg-end-yellow/10'
                      : isLight
                        ? 'border-gray-200 text-gray-700 group-hover:text-black'
                        : 'border-white/10 text-gray-400 group-hover:text-end-yellow'
                  }`}
                >
                  <CategoryIcon categoryId={cat.id} className="w-4 h-4 md:w-5 md:h-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-bold text-sm md:text-base leading-tight truncate">
                    {cat.label.CN}
                  </div>
                  <div
                    className={`font-mono text-[10px] tracking-wider truncate mt-0.5 ${
                      isActive ? 'text-end-yellow/90' : 'opacity-50'
                    }`}
                  >
                    {cat.label.EN}
                  </div>
                </div>
              </div>

              {/* 底部高亮滑条 */}
              {isActive && (
                <Motion.div
                  layoutId="signalActiveChannelBar"
                  className="absolute bottom-0 left-0 right-0 h-[3px] bg-end-yellow"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* ================================================================
          3. 二级导航栏：羽毛球专属 4 子类（球拍 / 球鞋 / 球 / 手胶）
             或其他分类的标签快捷筛选条
         ================================================================ */}
      <div
        className={`flex flex-col md:flex-row md:items-center justify-between gap-2.5 px-3.5 py-2.5 mb-4 border shrink-0 ${
          isLight
            ? 'bg-white/75 border-gray-300'
            : 'bg-black/35 border-white/10'
        }`}
      >
        {activeCategory === 'badminton' ? (
          <>
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="font-mono text-[10px] tracking-widest opacity-55 mr-1 flex items-center gap-1">
                <SlidersHorizontal size={12} className="text-end-yellow" />
                {lang === 'CN' ? '装备分类' : 'LOADOUT'}
              </span>

              {/* 全部 */}
              <button
                type="button"
                onClick={() => handleSelectBadmintonSub('all')}
                className={`relative px-3 py-1.5 text-xs font-mono transition-colors flex items-center gap-1.5 border ${
                  activeBadmintonSub === 'all'
                    ? 'text-black font-bold border-end-yellow'
                    : isLight
                      ? 'border-transparent text-gray-600 hover:text-black hover:bg-gray-200/70'
                      : 'border-transparent text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {activeBadmintonSub === 'all' && (
                  <Motion.span
                    layoutId="badmintonSubPill"
                    className="absolute inset-0 bg-end-yellow -z-0"
                    transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                  />
                )}
                <span className="relative z-10">{lang === 'CN' ? '全部' : 'ALL'}</span>
                <span className="relative z-10 text-[10px] opacity-75">({counts.badminton})</span>
              </button>

              {/* 球拍 / 球鞋 / 球 / 手胶 四个核心子分类 */}
              {currentCategoryObj.subCategories.map((sub) => {
                const isSubActive = activeBadmintonSub === sub.id;
                const subCount = counts.badmintonSubs[sub.id] || 0;

                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => handleSelectBadmintonSub(sub.id)}
                    className={`relative px-3 py-1.5 text-xs font-mono transition-colors flex items-center gap-1.5 border ${
                      isSubActive
                        ? 'text-black font-bold border-end-yellow'
                        : isLight
                          ? 'border-gray-300/70 bg-white/60 text-gray-700 hover:border-gray-800 hover:text-black'
                          : 'border-white/10 bg-white/[0.02] text-gray-300 hover:border-end-yellow/50 hover:text-white'
                    }`}
                  >
                    {isSubActive && (
                      <Motion.span
                        layoutId="badmintonSubPill"
                        className="absolute inset-0 bg-end-yellow -z-0"
                        transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                      />
                    )}
                    <span className="relative z-10">
                      <SubCategoryIcon subId={sub.id} className="w-3.5 h-3.5" />
                    </span>
                    <span className="relative z-10">
                      {lang === 'CN' ? sub.label.CN : `${sub.label.CN} ${sub.label.EN}`}
                    </span>
                    <span className="relative z-10 text-[10px] opacity-75">({subCount})</span>
                  </button>
                );
              })}
            </div>

            <div className="hidden xl:block font-mono text-[11px] opacity-60 truncate">
              {activeSubObj
                ? `${activeSubObj.code} // ${activeSubObj.desc[lang]}`
                : currentCategoryObj.subtitle[lang]}
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="font-mono text-[10px] tracking-widest opacity-55 mr-1 flex items-center gap-1">
                <Tag size={12} className="text-end-yellow" />
                {lang === 'CN' ? '标签筛选' : 'TAGS'}
              </span>
              <button
                type="button"
                onClick={() => setActiveTag('all')}
                className={`px-2.5 py-1 text-xs font-mono border transition-colors ${
                  activeTag === 'all'
                    ? 'bg-end-yellow text-black border-end-yellow font-bold'
                    : isLight
                      ? 'border-gray-300 text-gray-600 hover:border-gray-900'
                      : 'border-white/10 text-gray-400 hover:border-white/30 hover:text-white'
                }`}
              >
                {lang === 'CN' ? '全部' : 'ALL'} ({categoryItems.length})
              </button>
              {availableTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setActiveTag(tag)}
                  className={`px-2.5 py-1 text-xs font-mono border transition-colors ${
                    activeTag === tag
                      ? 'bg-end-yellow text-black border-end-yellow font-bold'
                      : isLight
                        ? 'border-gray-300 bg-white text-gray-700 hover:border-gray-900'
                        : 'border-white/10 bg-white/[0.02] text-gray-300 hover:border-end-yellow/50'
                  }`}
                >
                  #{tag}
                </button>
              ))}
            </div>
            <div className="hidden 2xl:block font-mono text-[11px] opacity-60 shrink-0">
              {currentCategoryObj.subtitle[lang]}
            </div>
          </>
        )}
      </div>

      {/* ================================================================
          4. 实物展示卡片网格 (可滚动区域)
         ================================================================ */}
      <div ref={gridScrollRef} className="flex-1 min-h-0 overflow-y-auto custom-scrollbar pr-1 pb-4">
        <AnimatePresence mode="wait">
          <Motion.div
            key={`${activeCategory}-${activeBadmintonSub}-${activeTag}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
          >
            {visibleItems.map((item, idx) => {
              const photos = getItemPhotos(item);
              const activeCardIdx = Math.min(cardPhotoIndexMap[item.id] || 0, Math.max(photos.length - 1, 0));
              const activePhoto = photos[activeCardIdx] || null;
              const statusStyle = STATUS_STYLES[item.statusType] || STATUS_STYLES.archive;

              return (
                <Motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(idx * 0.05, 0.25), duration: 0.25 }}
                  onClick={() => setSelectedItem(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedItem(item);
                    }
                  }}
                  className={`group relative flex flex-col border cursor-pointer overflow-hidden transition-all duration-300 hover:-translate-y-0.5 ${
                    isLight
                      ? 'bg-white/90 border-gray-300 hover:border-gray-950 shadow-[4px_4px_0px_rgba(0,0,0,0.06)] hover:shadow-[6px_6px_0px_rgba(255,193,7,0.55)]'
                      : 'bg-[#141414]/90 border-white/10 hover:border-end-yellow/80 hover:bg-[#191919] shadow-lg'
                  }`}
                >
                  {/* 顶部悬浮黄条 */}
                  <div className="h-[2px] w-full bg-transparent group-hover:bg-end-yellow transition-colors" />

                  {/* 上半区：实物照片 / 工业蓝图舞台 */}
                  <div
                    className={`relative aspect-[4/3] w-full overflow-hidden border-b ${
                      isLight ? 'border-gray-200 bg-gray-100' : 'border-white/10 bg-[#0d0d0d]'
                    }`}
                  >
                    {activePhoto ? (
                      <>
                        {item.imageFit === 'contain' && (
                          <img
                            src={activePhoto.src}
                            alt=""
                            aria-hidden="true"
                            className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-35 pointer-events-none"
                          />
                        )}
                        <img
                          src={activePhoto.src}
                          alt={item.name}
                          loading="lazy"
                          decoding="async"
                          className={`relative z-10 w-full h-full transition-transform duration-500 group-hover:scale-105 ${
                            item.imageFit === 'contain' ? 'object-contain p-2' : 'object-cover'
                          }`}
                        />
                        <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/50 via-transparent to-black/20 pointer-events-none" />
                      </>
                    ) : (
                      <ItemBlueprint
                        kind={item._blueprintKind}
                        theme={theme}
                        code={item.code}
                      />
                    )}

                    {/* 左上角编号 + 羽毛球子分类角标 */}
                    <div className="absolute top-2.5 left-2.5 z-20 flex items-center gap-1.5">
                      <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-black/80 text-end-yellow border border-end-yellow/40">
                        {item.code}
                      </span>
                      {item._subCategory && activeBadmintonSub === 'all' && (
                        <span className="px-2 py-0.5 text-[10px] font-mono bg-end-yellow text-black font-bold flex items-center gap-1">
                          <SubCategoryIcon subId={item._subCategory} className="w-3 h-3" />
                          {item._subCategoryCn}
                        </span>
                      )}
                    </div>

                    {/* 右上角状态标签 */}
                    <div className="absolute top-2.5 right-2.5 z-20">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-mono border backdrop-blur-sm ${
                          isLight ? statusStyle.badgeLight : statusStyle.badgeDark
                        }`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${statusStyle.dot}`} />
                        {lang === 'CN' ? item.status : item.statusEn || item.status}
                      </span>
                    </div>

                    {/* 右下角：多视角快捷切换（如球鞋 侧面 / 后跟） */}
                    {photos.length > 1 && (
                      <div
                        className="absolute bottom-2.5 right-2.5 z-20 flex items-center gap-1 bg-black/75 backdrop-blur-sm p-1 border border-white/15"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {photos.map((photo, pIdx) => (
                          <button
                            key={pIdx}
                            type="button"
                            onClick={() =>
                              setCardPhotoIndexMap((prev) => ({ ...prev, [item.id]: pIdx }))
                            }
                            className={`px-2 py-0.5 text-[10px] font-mono transition-colors ${
                              pIdx === activeCardIdx
                                ? 'bg-end-yellow text-black font-bold'
                                : 'text-gray-300 hover:text-white'
                            }`}
                          >
                            {photo.label.replace(/视角|细节/g, '')}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* 下半区：结构化信息 */}
                  <div className="flex-1 flex flex-col p-4">
                    <div className="flex items-center justify-between gap-2 text-[10px] font-mono mb-1">
                      <span
                        className={`font-bold truncate ${
                          isLight ? 'text-amber-700' : 'text-end-yellow'
                        }`}
                      >
                        {item.brand}
                      </span>
                      {item.acquired && <span className="opacity-50 shrink-0">{item.acquired}</span>}
                    </div>

                    <h3
                      className={`text-base font-bold leading-snug mb-2.5 transition-colors line-clamp-1 ${
                        isLight ? 'text-gray-950 group-hover:text-amber-700' : 'text-white group-hover:text-end-yellow'
                      }`}
                    >
                      {item.name}
                    </h3>

                    {/* 2×2 核心参数网格 */}
                    {item.specs && item.specs.length > 0 && (
                      <div className="grid grid-cols-2 gap-1.5 mb-3">
                        {item.specs.slice(0, 4).map((spec, sIdx) => (
                          <div
                            key={sIdx}
                            className={`px-2 py-1.5 border ${
                              isLight
                                ? 'bg-gray-50 border-gray-200'
                                : 'bg-white/[0.03] border-white/[0.07]'
                            }`}
                          >
                            <div className="text-[9px] font-mono opacity-50 truncate">{spec.label}</div>
                            <div className="text-[11px] font-mono font-bold truncate mt-0.5">
                              {spec.value}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* 简评 */}
                    <p
                      className={`text-xs leading-relaxed line-clamp-2 mb-3.5 ${
                        isLight ? 'text-gray-600' : 'text-gray-400'
                      }`}
                    >
                      {item.summary}
                    </p>

                    {/* 底部：评分条 + 详情提示 */}
                    <div
                      className={`mt-auto pt-3 border-t flex items-center justify-between gap-2 ${
                        isLight ? 'border-gray-200' : 'border-white/10'
                      }`}
                    >
                      <TacticalRatingBar rating={item.rating} theme={theme} />
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-mono font-bold tracking-wider transition-transform group-hover:translate-x-0.5 ${
                          isLight ? 'text-gray-800 group-hover:text-black' : 'text-gray-400 group-hover:text-end-yellow'
                        }`}
                      >
                        {lang === 'CN' ? '查看档案' : 'INSPECT'}
                        <ArrowUpRight size={13} />
                      </span>
                    </div>
                  </div>
                </Motion.article>
              );
            })}

            {/* ============================================================
                末尾虚线槽位卡片：点击弹出该品类的快捷录入代码生成器
               ============================================================ */}
            <button
              type="button"
              onClick={() => setTemplateModalOpen(true)}
              className={`group relative min-h-[280px] flex flex-col items-center justify-center p-6 border-2 border-dashed text-center transition-all duration-300 ${
                isLight
                  ? 'border-gray-400/80 bg-white/40 hover:bg-white/90 hover:border-gray-900 text-gray-700'
                  : 'border-white/15 bg-white/[0.015] hover:bg-end-yellow/[0.05] hover:border-end-yellow/70 text-gray-400'
              }`}
            >
              <div
                className={`w-12 h-12 border flex items-center justify-center mb-3 transition-all duration-300 group-hover:scale-110 ${
                  isLight
                    ? 'border-gray-400 bg-white text-gray-800 group-hover:bg-end-yellow group-hover:border-end-yellow group-hover:text-black'
                    : 'border-white/20 bg-black/40 text-end-yellow group-hover:bg-end-yellow group-hover:text-black group-hover:border-end-yellow'
                }`}
              >
                <Plus size={22} />
              </div>

              <div
                className={`font-mono text-sm font-bold tracking-wide mb-1 ${
                  isLight ? 'text-gray-900' : 'text-white group-hover:text-end-yellow'
                }`}
              >
                {addSlotLabel}
              </div>

              <p className="font-mono text-[11px] opacity-65 max-w-[240px] leading-relaxed">
                {lang === 'CN'
                  ? '点击快速生成对应品类的实物代码片段，粘贴进 src/signalData.js 即可展示实物'
                  : 'Generate a ready-to-paste item snippet for src/signalData.js'}
              </p>

              <span
                className={`mt-4 px-2.5 py-0.5 text-[10px] font-mono border ${
                  isLight
                    ? 'border-amber-700/50 text-amber-800 bg-amber-50'
                    : 'border-end-yellow/40 text-end-yellow'
                }`}
              >
                SLOT // OPEN_BUILDER
              </span>
            </button>
          </Motion.div>
        </AnimatePresence>

        {/* 搜索无结果提示 */}
        {visibleItems.length === 0 && searchQuery && (
          <div className="mt-6 text-center font-mono text-xs opacity-60">
            {lang === 'CN'
              ? `未找到匹配 "${searchQuery}" 的实物记录，点击上方槽位可添加新条目。`
              : `No items matching "${searchQuery}" in this channel.`}
          </div>
        )}
      </div>

      {/* 实物详情检查弹窗 */}
      <AnimatePresence>
        {selectedItem && (
          <SpecSheetModal
            item={selectedItem}
            items={visibleItems}
            onClose={() => setSelectedItem(null)}
            onSelect={(next) => setSelectedItem(next)}
            theme={theme}
            lang={lang}
          />
        )}
      </AnimatePresence>

      {/* 快速录入模板弹窗 */}
      <AnimatePresence>
        {templateModalOpen && (
          <AddTemplateModal
            onClose={() => setTemplateModalOpen(false)}
            initialCategory={activeCategory}
            initialSubCategory={activeBadmintonSub}
            theme={theme}
            lang={lang}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
