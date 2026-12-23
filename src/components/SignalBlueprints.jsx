import React from 'react';

// ============================================================================
// 1. 品类专属微图标 (保持与 Lucide 一致的 2px 工业线条语言)
// ============================================================================

export const BadmintonIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 19a3 3 0 0 1-3-3h6a3 3 0 0 1-3 3Z" />
    <path d="M9 16L5.5 5.5l4.2 1.8L12 3.5l2.3 3.8 4.2-1.8L15 16" />
    <path d="M8.5 11h7" />
    <path d="M12 3.5V16" />
  </svg>
);

export const RacketIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <ellipse cx="14.5" cy="9.5" rx="5.5" ry="6.8" transform="rotate(42 14.5 9.5)" />
    <path d="M10 14L4 20" />
    <path d="M3.2 19.2l1.6 1.6" />
    <path d="M12 7l5 5" opacity="0.6" />
    <path d="M11 11l6-3" opacity="0.6" />
  </svg>
);

export const ShoeIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M3 16.5V11l4.5-2.5 2.5 2 3.5-1.5 2.5 3.5 4.2 1.2a1.5 1.5 0 0 1 1.1 1.4V17a1.5 1.5 0 0 1-1.5 1.5H4.5A1.5 1.5 0 0 1 3 17v-.5Z" />
    <path d="M3 16h18" opacity="0.5" />
    <path d="M11.5 10.5l1.5 1.5" />
  </svg>
);

export const ShuttleIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 20a2.8 2.8 0 0 1-2.8-2.8h5.6A2.8 2.8 0 0 1 12 20Z" />
    <path d="M9.2 17.2L6 5l6 2 6-2-3.2 12.2" />
    <path d="M12 7v10.2" />
    <path d="M8.5 12h7" />
  </svg>
);

export const GripIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="10" cy="12" r="6" />
    <circle cx="10" cy="12" r="2.3" />
    <path d="M14.5 16.2L20.5 18v-3l-5-1.5" />
  </svg>
);

export const CoffeeIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M5 10h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5v-5Z" />
    <path d="M16 11h2a2.5 2.5 0 0 1 0 5h-2" />
    <path d="M8 6.5c0-1 .8-1.5.8-2.5" />
    <path d="M12 6.5c0-1 .8-1.5.8-2.5" />
    <path d="M4 20h14" />
  </svg>
);

export const FigureIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="5.5" r="2.3" />
    <path d="M8.5 10.5l3.5-1.2 3.5 1.2-1 5.5h-5l-1-5.5Z" />
    <path d="M6 19.5h12" />
    <path d="M8 19.5l1.5-3.5h5L16 19.5" />
  </svg>
);

export const MerchIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polygon points="12 3 14.6 8.2 20.4 9 16.2 13.1 17.2 18.8 12 16.1 6.8 18.8 7.8 13.1 3.6 9 9.4 8.2 12 3" />
  </svg>
);

export const CategoryIcon = ({ categoryId, className = 'w-5 h-5' }) => {
  switch (categoryId) {
    case 'badminton':
      return <BadmintonIcon className={className} />;
    case 'coffee':
      return <CoffeeIcon className={className} />;
    case 'figures':
      return <FigureIcon className={className} />;
    case 'merch':
      return <MerchIcon className={className} />;
    default:
      return <MerchIcon className={className} />;
  }
};

export const SubCategoryIcon = ({ subId, className = 'w-4 h-4' }) => {
  switch (subId) {
    case 'rackets':
      return <RacketIcon className={className} />;
    case 'shoes':
      return <ShoeIcon className={className} />;
    case 'shuttles':
      return <ShuttleIcon className={className} />;
    case 'grips':
      return <GripIcon className={className} />;
    default:
      return <BadmintonIcon className={className} />;
  }
};

// ============================================================================
// 2. Endfield 工业风实物占位技术蓝图 (当 item.image 为空时自动渲染)
// ============================================================================

export const ItemBlueprint = ({ kind, theme = 'dark', code = 'SLOT-01', preview = false }) => {
  const isLight = theme === 'light';
  const strokeMain = isLight ? '#18181b' : '#e4e4e7';
  const strokeMuted = isLight ? '#a1a1aa' : '#52525b';
  const accentYellow = isLight ? '#d97706' : '#FFC107';
  const accentCyan = isLight ? '#0891b2' : '#00E5FF';
  const gridStroke = isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.05)';

  return (
    <div
      className={`relative w-full h-full overflow-hidden select-none flex items-center justify-center ${
        isLight
          ? 'bg-gradient-to-br from-[#f4f4f1] via-[#ecece7] to-[#e4e4de]'
          : 'bg-gradient-to-br from-[#161616] via-[#111111] to-[#0b0b0b]'
      }`}
    >
      {/* 细密技术坐标网格 */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id={`bp-grid-${kind}-${code}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke={gridStroke} strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#bp-grid-${kind}-${code})`} />
      </svg>

      {/* 四角校准十字标 */}
      <div className={`absolute top-2.5 left-2.5 w-3 h-3 border-t border-l ${isLight ? 'border-gray-500/60' : 'border-end-yellow/40'}`} />
      <div className={`absolute top-2.5 right-2.5 w-3 h-3 border-t border-r ${isLight ? 'border-gray-500/60' : 'border-end-yellow/40'}`} />
      <div className={`absolute bottom-2.5 left-2.5 w-3 h-3 border-b border-l ${isLight ? 'border-gray-500/60' : 'border-end-yellow/40'}`} />
      <div className={`absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r ${isLight ? 'border-gray-500/60' : 'border-end-yellow/40'}`} />

      {/* 蓝图主体线稿 */}
      <svg
        viewBox="0 0 320 190"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-[82%] h-[82%] transition-transform duration-500 group-hover:scale-105"
      >
        {/* 通用背景参考圆与轴线 */}
        <line x1="20" y1="95" x2="300" y2="95" stroke={strokeMuted} strokeWidth="0.7" strokeDasharray="3 4" opacity="0.45" />
        <line x1="160" y1="14" x2="160" y2="176" stroke={strokeMuted} strokeWidth="0.7" strokeDasharray="3 4" opacity="0.45" />
        <circle cx="160" cy="95" r="64" stroke={strokeMuted} strokeWidth="0.8" strokeDasharray="2 5" opacity="0.35" />

        {kind === 'rackets' && (
          <g>
            {/* 球拍拍框（斜向战术摆放） */}
            <g transform="rotate(-38 160 95)">
              <ellipse cx="192" cy="95" rx="46" ry="34" stroke={strokeMain} strokeWidth="2.4" />
              <ellipse cx="192" cy="95" rx="40" ry="28.5" stroke={accentYellow} strokeWidth="1" opacity="0.85" />
              {/* 拍线网格 */}
              <g stroke={strokeMuted} strokeWidth="0.65" opacity="0.65">
                <line x1="164" y1="74" x2="164" y2="116" />
                <line x1="176" y1="68" x2="176" y2="122" />
                <line x1="188" y1="67" x2="188" y2="123" />
                <line x1="200" y1="67" x2="200" y2="123" />
                <line x1="212" y1="69" x2="212" y2="121" />
                <line x1="224" y1="75" x2="224" y2="115" />
                <line x1="156" y1="81" x2="228" y2="81" />
                <line x1="152" y1="90" x2="232" y2="90" />
                <line x1="152" y1="100" x2="232" y2="100" />
                <line x1="156" y1="109" x2="228" y2="109" />
              </g>
              {/* 甜区指示菱形 */}
              <polygon points="196,86 206,95 196,104 186,95" stroke={accentCyan} strokeWidth="1.2" fill={accentCyan} fillOpacity="0.12" />
              {/* T头、中杆、手柄 */}
              <path d="M146 91 L136 93.5 L136 96.5 L146 99" stroke={strokeMain} strokeWidth="1.8" />
              <line x1="136" y1="95" x2="84" y2="95" stroke={strokeMain} strokeWidth="2.8" />
              <rect x="44" y="89.5" width="40" height="11" rx="2" stroke={accentYellow} strokeWidth="1.8" fill={accentYellow} fillOpacity="0.1" />
              <line x1="54" y1="89.5" x2="60" y2="100.5" stroke={accentYellow} strokeWidth="1" opacity="0.7" />
              <line x1="65" y1="89.5" x2="71" y2="100.5" stroke={accentYellow} strokeWidth="1" opacity="0.7" />
              <line x1="76" y1="89.5" x2="82" y2="100.5" stroke={accentYellow} strokeWidth="1" opacity="0.7" />
            </g>
            {/* 尺寸标注 */}
            <text x="234" y="38" fill={accentYellow} fontSize="8" fontFamily="JetBrains Mono, monospace">SWEET_SPOT</text>
            <line x1="210" y1="54" x2="230" y2="39" stroke={accentYellow} strokeWidth="0.9" />
            <text x="34" y="156" fill={strokeMuted} fontSize="8" fontFamily="JetBrains Mono, monospace">675MM // SPEC</text>
          </g>
        )}

        {kind === 'shoes' && (
          <g>
            {/* 羽毛球实战鞋侧视图蓝图 */}
            <path
              d="M66 128 L66 76 C75 74 86 78 96 86 L124 62 C133 73 145 84 166 91 L226 101 C244 104 256 114 256 126 L256 134 C256 139 251 142 245 142 L74 142 C68 142 66 138 66 128 Z"
              stroke={strokeMain}
              strokeWidth="2.2"
              fill={strokeMain}
              fillOpacity="0.04"
            />
            {/* 中底缓震层与抗扭片 */}
            <path d="M66 127 C115 130 185 129 255 126" stroke={accentYellow} strokeWidth="2" />
            <path d="M135 129 L176 129 L169 138 L142 138 Z" stroke={accentCyan} strokeWidth="1.2" fill={accentCyan} fillOpacity="0.18" />
            {/* 侧面防侧翻支撑爪 */}
            <path d="M188 106 L204 126 M206 108 L220 126 M108 82 L134 114" stroke={accentYellow} strokeWidth="1.2" opacity="0.85" />
            {/* 鞋带孔 */}
            <circle cx="136" cy="77" r="2" fill={accentYellow} />
            <circle cx="147" cy="84" r="2" fill={accentYellow} />
            <circle cx="159" cy="89" r="2" fill={accentYellow} />
            {/* 生胶鞋底纹路 */}
            <line x1="72" y1="146" x2="248" y2="146" stroke={strokeMuted} strokeWidth="1" strokeDasharray="6 3" />
            <text x="130" y="164" fill={accentCyan} fontSize="8" fontFamily="JetBrains Mono, monospace">CARBON_SHANK // ANTI-TORSION</text>
            <text x="64" y="54" fill={accentYellow} fontSize="8" fontFamily="JetBrains Mono, monospace">COURT_GRIP_UNIT</text>
          </g>
        )}

        {kind === 'shuttles' && (
          <g>
            {/* 羽毛球精密几何蓝图 */}
            <g transform="rotate(24 160 96)">
              {/* 软木球头 */}
              <path d="M142 130 A18 18 0 0 0 178 130 Z" stroke={accentYellow} strokeWidth="2.2" fill={accentYellow} fillOpacity="0.14" />
              <rect x="142" y="121" width="36" height="9" stroke={strokeMain} strokeWidth="1.8" />
              {/* 16根羽片骨架 */}
              <path d="M144 121 L114 44 L132 50 L150 121" stroke={strokeMain} strokeWidth="1.6" />
              <path d="M150 121 L136 40 L154 46 L158 121" stroke={strokeMain} strokeWidth="1.6" />
              <path d="M158 121 L160 38 L178 44 L167 121" stroke={strokeMain} strokeWidth="1.6" />
              <path d="M167 121 L184 44 L206 46 L176 121" stroke={strokeMain} strokeWidth="1.6" />
              {/* 线圈 */}
              <path d="M132 92 Q160 99 188 92" stroke={accentCyan} strokeWidth="1.5" />
              <path d="M124 72 Q160 80 196 72" stroke={accentYellow} strokeWidth="1.3" />
            </g>
            {/* 空气动力学辅助弧线 */}
            <path d="M72 60 Q98 92 78 134" stroke={accentCyan} strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
            <text x="218" y="48" fill={accentYellow} fontSize="8" fontFamily="JetBrains Mono, monospace">SPEED_77 // AERO</text>
            <text x="44" y="156" fill={strokeMuted} fontSize="8" fontFamily="JetBrains Mono, monospace">16_FEATHER_ARRAY</text>
          </g>
        )}

        {kind === 'grips' && (
          <g>
            {/* 手胶卷蓝图 */}
            <circle cx="132" cy="98" r="46" stroke={strokeMain} strokeWidth="2.2" fill={strokeMain} fillOpacity="0.04" />
            <circle cx="132" cy="98" r="35" stroke={strokeMuted} strokeWidth="1" strokeDasharray="4 3" />
            <circle cx="132" cy="98" r="24" stroke={accentYellow} strokeWidth="1.5" />
            <circle cx="132" cy="98" r="14" stroke={strokeMain} strokeWidth="1.8" />
            {/* 展开胶带尾部 */}
            <path d="M152 139 L252 152 L258 124 L172 114" stroke={accentYellow} strokeWidth="2" fill={accentYellow} fillOpacity="0.12" />
            <line x1="184" y1="120" x2="178" y2="142" stroke={accentYellow} strokeWidth="1" opacity="0.6" />
            <line x1="208" y1="122" x2="202" y2="145" stroke={accentYellow} strokeWidth="1" opacity="0.6" />
            <line x1="232" y1="125" x2="226" y2="148" stroke={accentYellow} strokeWidth="1" opacity="0.6" />
            {/* 封口胶标记 */}
            <rect x="239" y="126" width="14" height="24" transform="rotate(8 239 126)" stroke={accentCyan} strokeWidth="1.4" fill={accentCyan} fillOpacity="0.2" />
            <text x="196" y="66" fill={accentYellow} fontSize="8" fontFamily="JetBrains Mono, monospace">0.6MM // TACKY_PU</text>
            <text x="196" y="80" fill={strokeMuted} fontSize="8" fontFamily="JetBrains Mono, monospace">LENGTH: 1100MM</text>
          </g>
        )}

        {kind === 'coffee' && (
          <g>
            {/* V60 手冲滤杯 + 分享壶技术蓝图 */}
            <polygon points="116,44 204,44 176,94 144,94" stroke={strokeMain} strokeWidth="2.2" fill={accentYellow} fillOpacity="0.06" />
            <path d="M130 44 L152 94 M160 44 L160 94 M190 44 L168 94" stroke={strokeMuted} strokeWidth="0.9" opacity="0.65" />
            {/* 滤杯底座 */}
            <line x1="124" y1="94" x2="196" y2="94" stroke={accentYellow} strokeWidth="2.4" />
            {/* 下方玻璃分享壶 */}
            <path d="M138 94 L126 146 C125 151 129 155 135 155 L185 155 C191 155 195 151 194 146 L182 94" stroke={strokeMain} strokeWidth="2" />
            {/* 手柄 */}
            <path d="M186 106 L206 106 C213 106 215 112 213 122 L207 142 C205 147 201 149 194 149" stroke={strokeMain} strokeWidth="2" />
            {/* 咖啡液面与萃取水滴 */}
            <path d="M130 132 Q160 128 190 132 L193 147 C193 151 189 154 185 154 L135 154 C131 154 127 151 127 147 Z" fill={accentYellow} fillOpacity="0.18" stroke={accentYellow} strokeWidth="1.2" />
            <circle cx="160" cy="108" r="2.2" fill={accentYellow} />
            <circle cx="160" cy="120" r="1.6" fill={accentCyan} />
            {/* 蒸汽曲线 */}
            <path d="M146 34 Q142 26 148 18" stroke={accentCyan} strokeWidth="1.3" opacity="0.8" />
            <path d="M162 32 Q158 24 164 16" stroke={accentYellow} strokeWidth="1.3" opacity="0.8" />
            <path d="M176 34 Q172 26 178 18" stroke={accentCyan} strokeWidth="1.3" opacity="0.8" />
            <text x="216" y="64" fill={accentYellow} fontSize="8" fontFamily="JetBrains Mono, monospace">LEBLANC_V60</text>
            <text x="216" y="77" fill={strokeMuted} fontSize="8" fontFamily="JetBrains Mono, monospace">92°C // 1:15</text>
          </g>
        )}

        {kind === 'figures' && (
          <g>
            {/* 展示盒 & 手办底座全息蓝图 */}
            <polygon points="160,136 226,152 160,168 94,152" stroke={accentCyan} strokeWidth="1.8" fill={accentCyan} fillOpacity="0.1" />
            <polygon points="160,144 216,157 160,170 104,157" stroke={strokeMuted} strokeWidth="1" opacity="0.6" />
            {/* 全息展示罩轮廓 */}
            <path d="M112 146 L112 42 L160 28 L208 42 L208 146" stroke={strokeMuted} strokeWidth="1" strokeDasharray="4 4" />
            {/* 抽象手办立绘剪影线框 */}
            <circle cx="160" cy="58" r="11" stroke={strokeMain} strokeWidth="2" />
            <path d="M142 82 L160 72 L178 82 L172 118 L148 118 Z" stroke={strokeMain} strokeWidth="2" fill={accentYellow} fillOpacity="0.1" />
            <path d="M148 118 L142 150 M172 118 L178 150" stroke={strokeMain} strokeWidth="2" />
            {/* 飘逸披风/特效环 */}
            <path d="M132 76 C116 96 124 128 140 140" stroke={accentYellow} strokeWidth="1.6" />
            <path d="M188 76 C204 96 196 128 180 140" stroke={accentCyan} strokeWidth="1.6" />
            <text x="218" y="60" fill={accentCyan} fontSize="8" fontFamily="JetBrains Mono, monospace">SCALE_1/7</text>
            <text x="218" y="74" fill={strokeMuted} fontSize="8" fontFamily="JetBrains Mono, monospace">DISPLAY_CASE</text>
          </g>
        )}

        {kind === 'merch' && (
          <g>
            {/* 吧唧徽章 + 亚克力立牌 + 黑胶组合蓝图 */}
            {/* 左侧黑胶/徽章圆盘 */}
            <circle cx="116" cy="100" r="38" stroke={strokeMain} strokeWidth="2" fill={strokeMain} fillOpacity="0.04" />
            <circle cx="116" cy="100" r="28" stroke={strokeMuted} strokeWidth="0.9" strokeDasharray="3 3" />
            <circle cx="116" cy="100" r="13" stroke={accentYellow} strokeWidth="1.8" fill={accentYellow} fillOpacity="0.15" />
            <circle cx="116" cy="100" r="3" fill={accentYellow} />
            {/* 右侧亚克力立牌 */}
            <rect x="172" y="46" width="66" height="92" rx="4" stroke={strokeMain} strokeWidth="2" fill={accentCyan} fillOpacity="0.06" />
            <polygon points="205,66 211,80 226,82 215,92 218,107 205,99 192,107 195,92 184,82 199,80" stroke={accentYellow} strokeWidth="1.6" fill={accentYellow} fillOpacity="0.16" />
            {/* 立牌底座 */}
            <ellipse cx="205" cy="144" rx="40" ry="9" stroke={accentCyan} strokeWidth="1.6" fill={accentCyan} fillOpacity="0.1" />
            <text x="78" y="158" fill={accentYellow} fontSize="8" fontFamily="JetBrains Mono, monospace">BADGE / VINYL</text>
            <text x="180" y="38" fill={accentCyan} fontSize="8" fontFamily="JetBrains Mono, monospace">ACRYLIC_STAND</text>
          </g>
        )}
      </svg>

      {/* 底部待上传实拍提示条 */}
      {!preview && <div
        className={`absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[10px] font-mono tracking-wider ${
          isLight ? 'text-gray-600' : 'text-gray-400'
        }`}
      >
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-1.5 h-1.5 bg-end-yellow animate-pulse" />
          BLUEPRINT // {code}
        </span>
        <span className="opacity-75">PHOTO SLOT</span>
      </div>}
    </div>
  );
};
