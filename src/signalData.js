// ============================================================================
// SIGNAL // 个人娱乐爱好与实物志数据配置
// ============================================================================
// 如何添加新的实物：
// 1. 将实物照片放到 `src/assets/badminton/`（或 `src/assets/signal/`）用 ES import 引入，
//    或放到 `public/signal/`（image 填 "signal/你的图片.jpg"）。
// 2. 在下方 `signalCollections` 对应分类数组里新增一个对象即可：
//    - 羽毛球 -> 球拍: signalCollections.badminton.rackets
//    - 羽毛球 -> 球鞋: signalCollections.badminton.shoes
//    - 羽毛球 -> 球:   signalCollections.badminton.shuttles
//    - 羽毛球 -> 手胶: signalCollections.badminton.grips
//    - 咖啡:           signalCollections.coffee
//    - 手办:           signalCollections.figures
//    - 周边:           signalCollections.merch
// 3. 多角度实拍可使用 `gallery: [{ src: 图1, label: '侧面' }, { src: 图2, label: '后跟' }]`。
// 4. previewName 为可选的卡片短标题，省略时显示完整名称 name。
// 5. 当 `image: null` 时，卡片会自动渲染该品类专属的工业蓝图线稿。
// ============================================================================

// --- 羽毛球实拍图片导入：球拍 ---
import racket100zzVa from './assets/badminton/rackets/yonex-astrox-100zz-va.jpg';
import racket88dPro2ndCba from './assets/badminton/rackets/yonex-astrox-88d-pro-2nd-cba.jpg';
import racket88dPro2nd from './assets/badminton/rackets/yonex-astrox-88d-pro-2nd.jpg';
import racket88Pro3rd from './assets/badminton/rackets/yonex-astrox-88-pro-3rd.jpg';
import racketThrusterF from './assets/badminton/rackets/victor-thruster-f-falcon.jpg';

// --- 羽毛球实拍图片导入：球鞋（侧面 + 后跟双视角） ---
import shoeDf01MaxJokerSide from './assets/badminton/shoes/lining-df01-max-joker-side.jpg';
import shoeDf01MaxJokerHeel from './assets/badminton/shoes/lining-df01-max-joker-heel.jpg';
import shoeDf01ProHzSide from './assets/badminton/shoes/lining-df01-pro-hangzhou-side.jpg';
import shoeDf01ProHzHeel from './assets/badminton/shoes/lining-df01-pro-hangzhou-heel.jpg';
import shoeDf01MaxGoldSide from './assets/badminton/shoes/lining-df01-max-gold-side.jpg';
import shoeDf01MaxGoldHeel from './assets/badminton/shoes/lining-df01-max-gold-heel.jpg';
import shoeVictorA970Side from './assets/badminton/shoes/victor-a970nl-ag-side.jpg';
import shoeVictorA970Heel from './assets/badminton/shoes/victor-a970nl-ag-heel.jpg';

// --- 咖啡实拍图片导入（11 张） ---
import coffeeEmptyBagsWall from './assets/coffee/coffee-empty-bags-wall.jpg';
import coffeeGeorgeWarthog from './assets/coffee/captain-george-no03-warthog-blend.jpg';
import coffeeGeorgeCherryLee from './assets/coffee/captain-george-cherry-lee-soe.jpg';
import coffeeLumosEspresso from './assets/coffee/lumos-espresso-blend.jpg';
import coffeeSinloyLycheeNatural from './assets/coffee/sinloy-lychee-geisha-natural.jpg';
import coffeeSinloyLycheeWashed from './assets/coffee/sinloy-lychee-geisha-washed.jpg';
import coffeeSinloyLycheeHoney from './assets/coffee/sinloy-lychee-geisha-honey.jpg';
import coffeeSinloyGrapeRwanda from './assets/coffee/sinloy-grape-soe-rwanda.jpg';
import coffeeSinloyHambelaPro from './assets/coffee/sinloy-2026-hambela-pro.jpg';
import coffeeSinloyHambelaMax from './assets/coffee/sinloy-2026-hambela-max.jpg';
import coffeeSinloyHuayeWashed from './assets/coffee/sinloy-2026-huaye-washed.jpg';

export const SIGNAL_CATEGORIES = [
  {
    id: 'badminton',
    code: 'CH_01',
    freq: '108.4 MHz',
    label: { CN: '羽毛球', EN: 'BADMINTON' },
    subtitle: {
      CN: '实战装备库 · 球拍 / 球鞋 / 球 / 手胶',
      EN: 'COURT LOADOUT · RACKETS / SHOES / SHUTTLES / GRIPS',
    },
    accent: 'yellow',
    subCategories: [
      {
        id: 'rackets',
        code: 'BAD-01',
        prefix: 'RKT',
        label: { CN: '球拍', EN: 'RACKETS' },
        desc: { CN: '主力进攻 / 双打后场 / 收藏球拍', EN: 'Primary / Attack / Collection Rackets' },
        specKeys: [
          { key: '重量规格', placeholder: '例如：4U G5' },
          { key: '拍线 / 磅数', placeholder: '例如：BG66UM · 26lbs' },
          { key: '平衡点 / 定位', placeholder: '例如：头重进攻型' },
          { key: '中杆硬度', placeholder: '例如：适中偏硬' },
        ],
      },
      {
        id: 'shoes',
        code: 'BAD-02',
        prefix: 'SHOE',
        label: { CN: '球鞋', EN: 'SHOES' },
        desc: { CN: '实战鞋柜 · 侧面与后跟细节归档', EN: 'Court Footwear · Side & Heel Archive' },
        specKeys: [
          { key: '尺码', placeholder: '例如：42 (265mm)' },
          { key: '定位', placeholder: '例如：全面 / 速度 / 缓震' },
          { key: '中底科技', placeholder: '例如：李宁䨻 / NitroLite + E-TPU' },
          { key: '配色版本', placeholder: '例如：JOKER 扑克 / 杭州限定' },
        ],
      },
      {
        id: 'shuttles',
        code: 'BAD-03',
        prefix: 'SHT',
        label: { CN: '球', EN: 'SHUTTLES' },
        desc: { CN: '日常口粮球 / 比赛级鹅毛鸭毛测评', EN: 'Feather Shuttlecocks & Flight Log' },
        specKeys: [
          { key: '球速', placeholder: '例如：77速' },
          { key: '毛片材质', placeholder: '例如：精选鹅毛 / 嫩鸭毛' },
          { key: '耐打度', placeholder: '例如：高耐打 / 实战性价比' },
          { key: '飞行稳定性', placeholder: '例如：轨迹稳定 · 落点精准' },
        ],
      },
      {
        id: 'grips',
        code: 'BAD-04',
        prefix: 'GRP',
        label: { CN: '手胶', EN: 'GRIPS' },
        desc: { CN: '吸汗防滑 / 干性粘性 / 毛巾胶偏好', EN: 'Overgrips & Handle Wraps' },
        specKeys: [
          { key: '类型', placeholder: '例如：平面粘性 / 干性 / 毛巾胶' },
          { key: '厚度', placeholder: '例如：0.6mm' },
          { key: '手感特征', placeholder: '例如：细腻防滑 · 吸汗快' },
          { key: '常用配色', placeholder: '例如：纯白 / 亮黄 / 炭黑' },
        ],
      },
    ],
  },
  {
    id: 'coffee',
    code: 'CH_02',
    freq: '94.2 MHz',
    label: { CN: '咖啡', EN: 'COFFEE' },
    subtitle: {
      CN: '卢布朗风味档案 · 手冲豆 / 器具 / 咖啡馆记录',
      EN: 'LEBLANC BREW LOG · BEANS / GEAR / TASTING NOTES',
    },
    prefix: 'COF',
    accent: 'amber',
    specKeys: [
      { key: '产区 / 品牌', placeholder: '例如：埃塞俄比亚 耶加雪菲' },
      { key: '处理法 / 烘焙', placeholder: '例如：水洗 · 浅度烘焙' },
      { key: '风味笔记', placeholder: '例如：茉莉花 / 柑橘 / 白桃' },
      { key: '冲煮方式', placeholder: '例如：V60 92℃ · 1:15' },
    ],
  },
  {
    id: 'figures',
    code: 'CH_03',
    freq: '112.8 MHz',
    label: { CN: '手办', EN: 'FIGURES' },
    subtitle: {
      CN: '桌面与展示柜藏品 · 比例手办 / 粘土人 / 景品',
      EN: 'DISPLAY CABINET · SCALE FIGURES & COLLECTIBLES',
    },
    prefix: 'FIG',
    accent: 'cyan',
    specKeys: [
      { key: '出处 / IP', placeholder: '例如：女神异闻录5 / 明日方舟' },
      { key: '厂商', placeholder: '例如：Good Smile / Alter / APEX' },
      { key: '比例 / 高度', placeholder: '例如：1/7 · 约 240mm' },
      { key: '入手时间', placeholder: '例如：2026.05' },
    ],
  },
  {
    id: 'merch',
    code: 'CH_04',
    freq: '101.6 MHz',
    label: { CN: '周边', EN: 'MERCH' },
    subtitle: {
      CN: '谷子与限定收藏 · 徽章 / 立牌 / 设定集 / 原声黑胶',
      EN: 'GOODS ARCHIVE · BADGES / ACRYLICS / ARTBOOKS / OST',
    },
    prefix: 'MRC',
    accent: 'yellow',
    specKeys: [
      { key: '作品 / 主题', placeholder: '例如：Persona 5 Royal / Endfield' },
      { key: '品类', placeholder: '例如：吧唧 / 亚克力立牌 / 设定集 / 黑胶' },
      { key: '材质工艺', placeholder: '例如：双闪马口铁 / 镭射流沙' },
      { key: '入手渠道', placeholder: '例如：官方旗舰店 / 展会限定' },
    ],
  },
];

// ============================================================================
// 详情照片上的状态标签
// statusType 可选：'active' (黄色高亮) | 'display' (青色高亮) | 'template' (虚线示例) | 'archive' (中性灰)
// ============================================================================
export const STATUS_STYLES = {
  active: {
    badgeDark: 'border-end-yellow/70 bg-end-yellow/15 text-end-yellow',
    badgeLight: 'border-amber-600/60 bg-amber-500/15 text-amber-800',
    dot: 'bg-end-yellow',
  },
  display: {
    badgeDark: 'border-end-cyan/60 bg-end-cyan/10 text-end-cyan',
    badgeLight: 'border-cyan-700/50 bg-cyan-500/15 text-cyan-900',
    dot: 'bg-end-cyan',
  },
  template: {
    badgeDark: 'border-gray-500/60 bg-black/50 text-gray-300 border-dashed',
    badgeLight: 'border-gray-500/60 bg-white/80 text-gray-700 border-dashed',
    dot: 'bg-gray-400',
  },
  archive: {
    badgeDark: 'border-gray-600 bg-white/5 text-gray-400',
    badgeLight: 'border-gray-400 bg-gray-100 text-gray-600',
    dot: 'bg-gray-500',
  },
};

// ============================================================================
// 实物数据列表（直接在此增删改即可实时更新页面）
// ============================================================================
export const signalCollections = {
  badminton: {
    // -------------------- 羽毛球 -> 球拍 (5把实拍) --------------------
    rackets: [
      {
        id: 'rkt-astrox-100zz-va',
        code: 'RKT-01',
        name: 'YONEX 天斧 100ZZ VA',
        previewName: '天斧 100ZZ VA',
        enName: 'ASTROX 100ZZ VA // VIKTOR AXELSEN ED.',
        brand: 'YONEX // ASTROX SERIES',
        status: '主力服役',
        statusEn: 'MAIN LOADOUT',
        statusType: 'active',
        image: racket100zzVa,
        imageFit: 'contain',
        rating: 9.6,
        acquired: '2026',
        tags: ['天斧100ZZ', 'VA联名', '实心细中杆', '单打进攻'],
        specs: [
          { label: '系列型号', value: 'ASTROX 100ZZ VA' },
          { label: '涂装配色', value: '白灰 / 荧光绿 / 藏青' },
          { label: '定位特征', value: '精准连续重杀 · 细实心中杆' },
          { label: '当前配线', value: '已拉白线（可改具体磅数）' },
        ],
        summary: '安赛龙联名白绿涂装的天斧 100ZZ VA，超细实心中杆带来极高指向性与干脆下压感。',
        notes:
          'YONEX ASTROX 100ZZ VA 限定配色，白银底色搭配清新绿饰条，颜值与实战性能双在线。你可以在 src/signalData.js 里直接把重量规格（3U/4U）、拉线型号与磅数改成你的实际数据。',
      },
      {
        id: 'rkt-astrox-88d-pro-2nd-cba',
        code: 'RKT-02',
        name: 'YONEX 天斧 88D Pro 二代 · 国羽配色',
        previewName: '天斧 88D Pro · 国羽',
        previewPosition: 'left center',
        enName: 'ASTROX 88D PRO (2ND GEN) // CHINA TEAM ED.',
        brand: 'YONEX // ASTROX SERIES',
        status: '空拍收藏',
        statusEn: 'UNSTRUNG',
        statusType: 'display',
        image: racket88dPro2ndCba,
        imageFit: 'contain',
        rating: 9.6,
        acquired: '2026',
        tags: ['88D Pro二代', '国羽配色', '黑绿紫限定', '后场重炮'],
        specs: [
          { label: '系列型号', value: 'ASTROX 88D PRO (2nd)' },
          { label: '限定配色', value: '国羽配色 · 黑 / 荧光绿 / 暗紫' },
          { label: '定位特征', value: '双打后场重炮 · 扎实持球下压' },
          { label: '当前状态', value: '空拍 / 白色手胶' },
        ],
        summary: '稀缺度拉满的天斧 88D Pro 二代国羽限定配色，暗黑底色搭配荧光绿锥盖与紫绿涂装。',
        notes:
          'YONEX ASTROX 88D Pro 二代国羽配色，与骆驼金同属经典二代 88DP 模具，后场爆发下压与点杀连贯手感口碑极佳。拉上线后可在 src/signalData.js 更新具体拍线与磅数。',
      },
      {
        id: 'rkt-astrox-88d-pro-2nd',
        code: 'RKT-03',
        name: 'YONEX 天斧 88D Pro 二代',
        previewName: '天斧 88D Pro 二代',
        enName: 'ASTROX 88D PRO (2ND GEN) // CAMEL GOLD',
        brand: 'YONEX // ASTROX SERIES',
        status: '主力服役',
        statusEn: 'IN ROTATION',
        statusType: 'active',
        image: racket88dPro2nd,
        imageFit: 'contain',
        rating: 9.5,
        acquired: '2025',
        tags: ['88D Pro二代', '骆驼金', '后场重炮'],
        specs: [
          { label: '系列型号', value: 'ASTROX 88D PRO (2nd)' },
          { label: '涂装配色', value: '骆驼金 / 黑 / 绿松石' },
          { label: '定位特征', value: '双打后场重炮 · 扎实持球' },
          { label: '当前配线', value: '荧光黄绿线' },
        ],
        summary: '经典的骆驼金二代 88D Pro（附带拍面蓝帽猫猫吉祥物），双打后场重杀与点杀利器。',
        notes:
          '骆驼金与绿松石点缀非常有辨识度，后场连续下压与借力手感极为扎实，搭配荧光黄绿拍线视觉拉满。',
      },
      {
        id: 'rkt-astrox-88-pro-3rd',
        code: 'RKT-04',
        name: 'YONEX 天斧 88 Pro 三代',
        previewName: '天斧 88 Pro 三代',
        enName: 'ASTROX 88 PRO (3RD GEN) // BLACK-SILVER',
        brand: 'YONEX // ASTROX SERIES',
        status: '空拍待线',
        statusEn: 'UNSTRUNG',
        statusType: 'display',
        image: racket88Pro3rd,
        imageFit: 'contain',
        rating: 9.2,
        acquired: '2026',
        tags: ['88Pro三代', '黑银蓝', '双打连贯'],
        specs: [
          { label: '系列型号', value: 'ASTROX 88 PRO (3rd)' },
          { label: '涂装配色', value: '黑 / 金属银 / 冰蓝' },
          { label: '定位特征', value: '三代革新 · 攻守连贯提速' },
          { label: '当前状态', value: '空拍 / 白色手胶' },
        ],
        summary: '黑银冰蓝涂装的三代天斧 88 Pro，兼顾现代双打快节奏平抽挡与后场突击表现。',
        notes:
          '冷峻的黑银与青蓝配色极具工业机甲感。如果是 88S Pro 或 88D Pro 具体型号与规格（4U/3U），可在 src/signalData.js 中按需微调名称。',
      },
      {
        id: 'rkt-victor-thruster-f',
        code: 'RKT-05',
        name: 'VICTOR 突击 隼 (黑金隼)',
        previewName: '突击 隼 · 黑金',
        enName: 'VICTOR THRUSTER F // BLACK GOLD FALCON',
        brand: 'VICTOR // THRUSTER SERIES',
        status: '主力服役',
        statusEn: 'IN ROTATION',
        statusType: 'active',
        image: racketThrusterF,
        imageFit: 'contain',
        rating: 9.4,
        acquired: '2025',
        tags: ['黑金隼', 'TK-F', '控球突击'],
        specs: [
          { label: '系列型号', value: 'THRUSTER F 隼' },
          { label: '涂装配色', value: '暗黑 / 鎏金花纹' },
          { label: '定位特征', value: '精准拉吊 · 灵活突击进攻' },
          { label: '当前配线', value: '活力橙线 / 白色手胶' },
        ],
        summary: '口碑常青树威克多「黑金隼」，中杆弹性通透、手感细腻，拉吊突击与单双打皆宜。',
        notes:
          '黑金典雅拍框配橙色拍线非常有辨识度，相比极硬头重拍更易驱动，连续多拍控球与抓推突击都很顺手。',
      },
    ],

    // -------------------- 羽毛球 -> 球鞋 (4双实拍，支持侧面+后跟双视角切换) --------------------
    shoes: [
      {
        id: 'shoe-lining-df01-max-joker',
        code: 'SHOE-01',
        name: '李宁 刀锋 MAX · JOKER',
        previewName: '刀锋 MAX · JOKER',
        enName: 'LI-NING DF-01 MAX // JOKER ROYAL FLUSH',
        brand: 'LI-NING // BLADEX MAX',
        status: '主力战靴',
        statusEn: 'MAIN COURT SHOE',
        statusType: 'active',
        image: shoeDf01MaxJokerSide,
        gallery: [
          { src: shoeDf01MaxJokerSide, label: '侧面视角' },
          { src: shoeDf01MaxJokerHeel, label: '后跟扑克细节' },
        ],
        imageFit: 'cover',
        rating: 9.7,
        acquired: '2026',
        tags: ['刀锋MAX', 'JOKER扑克', '李宁䨻', '碳板抗扭'],
        specs: [
          { label: '系列型号', value: 'DF-01 MAX (刀锋 MAX)' },
          { label: '主题配色', value: '白 / 暗红黑 · JOKER 扑克' },
          { label: '中底科技', value: 'BOOM 䨻 + BOUNSE+ + 碳板' },
          { label: '细节亮点', value: '后跟 JOKER 提带 & 黑桃同花顺' },
        ],
        summary: '与主页 Persona 5 完美契合的刀锋 MAX JOKER 配色，后跟 10-J-Q-K-A 扑克徽标细节拉满。',
        notes:
          '点击预览图左上角的短线或详情图下方的缩略图可切换「侧面视角」与「后跟扑克细节」。刀锋 MAX 搭载前掌 BOUNSE+ 与后跟䨻缓震 + PROBAR LOC 碳纤维抗扭板，兼具顶级包裹保护与启动响应。',
      },
      {
        id: 'shoe-lining-df01-pro-hangzhou',
        code: 'SHOE-02',
        name: '李宁 刀锋 PRO · 杭州城市限定',
        previewName: '刀锋 PRO · 杭州限定',
        enName: 'LI-NING DF-01 PRO // HANG ZHOU CITY ED.',
        brand: 'LI-NING // CITY LIMITED',
        status: '限定轮换',
        statusEn: 'CITY LIMITED',
        statusType: 'display',
        image: shoeDf01ProHzSide,
        gallery: [
          { src: shoeDf01ProHzSide, label: '侧面视角' },
          { src: shoeDf01ProHzHeel, label: '后跟杭州徽章' },
        ],
        imageFit: 'cover',
        rating: 9.5,
        acquired: '2025',
        tags: ['刀锋PRO', '杭州城市限定', '白紫桂花'],
        specs: [
          { label: '系列型号', value: 'DF-01 PRO (杭州限定)' },
          { label: '主题配色', value: '奶白 / 典雅紫 / 淡黄渐变' },
          { label: '中底科技', value: 'BOOM 䨻 + 碳纤维板' },
          { label: '细节亮点', value: '鞋头 HANG ZHOU CITY & 花卉暗纹' },
        ],
        summary: '呼应 HANGZHOU_03 节点的刀锋 PRO 杭州城市限定，白紫桂花花卉纹路与亮紫后跟极具辨识度。',
        notes:
          '鞋身印有 HANG ZHOU CITY 与细腻紫花图腾，后跟提带饰有 HAN 字样及亮面紫 TPU 稳定杯，收藏与实战属性兼备。',
      },
      {
        id: 'shoe-lining-df01-max-gold',
        code: 'SHOE-03',
        name: '李宁 刀锋 MAX · 白金鎏金',
        previewName: '刀锋 MAX · 白金鎏金',
        enName: 'LI-NING DF-01 MAX // WHITE GOLD EDITION',
        brand: 'LI-NING // BLADEX MAX',
        status: '主力轮换',
        statusEn: 'IN ROTATION',
        statusType: 'active',
        image: shoeDf01MaxGoldSide,
        gallery: [
          { src: shoeDf01MaxGoldSide, label: '侧面视角' },
          { src: shoeDf01MaxGoldHeel, label: '后跟鎏金稳定片' },
        ],
        imageFit: 'cover',
        rating: 9.4,
        acquired: '2025',
        tags: ['刀锋MAX', '白金鎏金', '生胶防滑底'],
        specs: [
          { label: '系列型号', value: 'DF-01 MAX (刀锋 MAX)' },
          { label: '主题配色', value: '纯白 / 鎏金星闪 / 琥珀生胶底' },
          { label: '中底科技', value: 'BOOM 䨻 + BOUNSE+ + 碳板' },
          { label: '细节亮点', value: '鎏金星点环绕 TPU & 双后跟 MAX 标' },
        ],
        summary: '干净耀眼的白金配色刀锋 MAX，鞋侧星闪金标搭配琥珀色生胶大底，场上存在感拉满。',
        notes:
          '后跟电镀鎏金泼墨稳定条与白金鞋面质感非常出众，无痕琥珀生胶大底在室内塑胶地胶上抓地极为稳健。',
      },
      {
        id: 'shoe-victor-a970nl-ag',
        code: 'SHOE-04',
        name: 'VICTOR 威克多 A970NL',
        previewName: 'A970NL',
        enName: 'VICTOR A970 NITROLITE // WHITE-BROOK GREEN',
        brand: 'VICTOR // ALL-AROUND',
        status: '主力轮换',
        statusEn: 'IN ROTATION',
        statusType: 'active',
        image: shoeVictorA970Side,
        gallery: [
          { src: shoeVictorA970Side, label: '侧面视角' },
          { src: shoeVictorA970Heel, label: '后跟立体TPU' },
        ],
        imageFit: 'cover',
        rating: 9.3,
        acquired: '2025',
        tags: ['A970NL', '全面型', 'E-TPU缓震', 'LS-S防侧翻'],
        specs: [
          { label: '系列型号', value: 'A970 NitroLite (AG)' },
          { label: '主题配色', value: '白 / 冰川蓝 / 浅水绿' },
          { label: '中底科技', value: '超临界氮气发泡 + E-TPU' },
          { label: '稳定配置', value: 'LS-S 炫彩侧向稳定片 + 后跟 TPU' },
        ],
        summary: '威克多高端全面型旗舰 A970NL，清爽冰蓝薄荷绿配色搭配炫彩 LS-S 侧向稳定片，轻弹且护脚。',
        notes:
          '鞋身标注 ALL-AROUND 与 E-TPU TECHNOLOGY，后跟外置大面积立体稳定 TPU 包裹扎实，急停变向信心十足。',
      },
    ],

    shuttles: [],

    // -------------------- 羽毛球 -> 手胶 (待补实拍) --------------------
    grips: [
      {
        id: 'grp-slot-01',
        code: 'GRP-01',
        name: '常用纯白吸汗手胶 · 待填入型号',
        previewName: '纯白吸汗手胶',
        enName: 'WHITE TACTILE OVERGRIP [SLOT]',
        brand: 'BRAND // YONEX AC102 / VICTOR',
        status: '待补型号',
        statusEn: 'PHOTO SLOT',
        statusType: 'template',
        image: null,
        imageFit: 'cover',
        rating: 9.4,
        acquired: '2026',
        tags: ['纯白手胶', '粘性吸汗', '待上传实物'],
        specs: [
          { label: '类型', value: '平面粘性吸汗手胶' },
          { label: '厚度', value: '0.6 mm' },
          { label: '常用配色', value: '纯白色（五把拍统一风格）' },
          { label: '手感特征', value: '软弹防滑 · 吸汗稳定' },
        ],
        summary: '看到你的 5 把球拍都缠着干净统一的纯白手胶，后续放入手胶照片和具体型号即可替换这里。',
        notes:
          '在 src/signalData.js 的 badminton.grips 中记录你最常用的手胶型号（如 AC102C、GR262 等）、是否去底胶+缓震膜以及更换周期。',
      },
    ],
  },

  // ==================== 咖啡 (11 条实拍豆单与空袋纪念墙) ====================
  coffee: [
    {
      id: 'cof-empty-bags-wall',
      code: 'COF-01',
      name: '卢布朗咖啡豆空袋赏味墙',
      previewName: '卢布朗赏味墙',
      previewNotes: '乔治队长 · 辛鹿 · BROW',
      previewTint: '#ecc58a',
      previewPosition: 'center 47%',
      enName: 'LEBLANC EMPTY BAG ARCHIVE // COLLECTION',
      brand: 'ARCHIVE // MULTI-ROASTER WALL',
      status: '赏味合集',
      statusEn: 'HALL OF FAME',
      statusType: 'display',
      image: coffeeEmptyBagsWall,
      imageFit: 'contain',
      rating: 9.8,
      acquired: '2026',
      tags: ['赏味墙', '乔治队长', '辛鹿臻选'],
      specs: [
        { label: '收录烘焙商', value: '乔治队长 / 辛鹿 / BROW / ADELA' },
        { label: '经典豆款', value: 'Cherry Lee / 黑猫 / 花魁8.0' },
        { label: '高频口粮', value: '橘香茉莉 / 糖心荔枝 / 糖心菠萝' },
        { label: '规模', value: '14+ 袋空袋战绩合集' },
      ],
      summary: '喝空的一整面咖啡豆袋纪念墙：涵盖乔治队长、BROW 危地马拉、ADELA、花魁 8.0 与辛鹿鲜锁 SOE 系列。',
      notes:
        '记录在「卢布朗咖啡店」日常手冲与意式出品中喝完的精选豆袋，从花果茶感浅烘单品到醇厚拼配一应俱全。',
    },
    {
      id: 'cof-george-cherry-lee-soe',
      code: 'COF-02',
      name: '乔治队长 · CHERRY LEE SOE',
      previewName: 'CHERRY LEE SOE',
      previewTint: '#ff9998',
      previewPosition: 'center 53%',
      enName: 'CAPTAIN GEORGE // KOBA ETHIOPIA GEISHA 1931',
      brand: 'CAPTAIN GEORGE // FLAVOR MUSEUM',
      status: '高分回购',
      statusEn: 'FAVORITE SOE',
      statusType: 'active',
      image: coffeeGeorgeCherryLee,
      imageFit: 'contain',
      rating: 9.6,
      acquired: '2026',
      tags: ['乔治队长', '瑰夏SOE'],
      specs: [
        { label: '产区 / 豆种', value: '埃塞俄比亚 科巴 · 瑰夏1931' },
        { label: '处理 / 烘焙', value: '日晒 · 浅烘焙 (Loring S70)' },
        { label: '风味笔记', value: '樱桃 · 草莓 · 红石榴 · 红酒' },
        { label: '规格', value: '454g 装' },
      ],
      summary: '空袋墙连续回购两袋的乔治队长人气王，Loring S70 浅烘出饱满的樱桃草莓与微醺红酒感。',
      notes:
        '产自埃塞俄比亚科巴处理站的 Geisha 1931 日晒批次，红果酸甜层次鲜明，无论手冲还是浅烘 SOE 浓缩都非常惊艳。',
    },
    {
      id: 'cof-george-warthog-blend',
      code: 'COF-03',
      name: '乔治队长 · NO.03 疣猪拼配',
      previewName: 'NO.03 疣猪拼配',
      previewNotes: '黄油 · 坚果 · 黑巧',
      previewTint: '#c8b4ff',
      previewPosition: 'center 49%',
      enName: 'CAPTAIN GEORGE // NO.03 WARTHOG BLEND',
      brand: 'CAPTAIN GEORGE // ESPRESSO',
      status: '意式主力',
      statusEn: 'ESPRESSO MAIN',
      statusType: 'active',
      image: coffeeGeorgeWarthog,
      imageFit: 'contain',
      rating: 9.4,
      acquired: '2026',
      tags: ['乔治队长', '意式拼配'],
      specs: [
        { label: '产区拼配', value: '巴西 / 哥伦比亚 / 埃塞俄比亚' },
        { label: '处理 / 烘焙', value: '水洗+日晒 · 深烘焙 (Probat G120)' },
        { label: '风味笔记', value: '黄油 · 坚果 · 90%黑巧克力' },
        { label: '规格', value: '454g 装' },
      ],
      summary: 'Probat G120 深烘的经典意式拼配，油脂醇厚，带有浓郁黄油坚果与 90% 黑巧尾韵。',
      notes:
        '非常适合做冰拿铁、脏咖或浓郁美式（照片右上角还藏着一张超搭的 Persona 5 教皇塔罗牌杯垫，佐仓惣治郎认可认证）。',
    },
    {
      id: 'cof-lumos-espresso-blend',
      code: 'COF-04',
      name: '如光咖啡 · 光 意式拼配',
      previewName: '光 · 意式拼配',
      previewTint: '#efe1ad',
      previewPosition: 'center 55%',
      enName: 'LUMOS COFFEE ROASTERS // ESPRESSO BLEND',
      brand: 'LUMOS COFFEE // SINCE 2015',
      status: '均衡口粮',
      statusEn: 'DAILY BLEND',
      statusType: 'active',
      image: coffeeLumosEspresso,
      imageFit: 'contain',
      rating: 9.2,
      acquired: '2026',
      tags: ['如光咖啡', '意式拼配'],
      specs: [
        { label: '产区拼配', value: '哥伦比亚 · PNG · 埃塞俄比亚' },
        { label: '烘焙程度', value: '中烘焙 (Best Seller)' },
        { label: '黑咖风味', value: '核果 · 焦糖 · 杏干 · 绿茶' },
        { label: '奶咖风味', value: '烤杏仁 · 焦糖 · 曲奇饼干' },
      ],
      summary: '酸苦甜醇 3/5 全面均衡的招牌中烘拼配，黑咖清爽回甘，融合牛奶后呈烤杏仁曲奇香。',
      notes:
        '如光咖啡（LUMOS）自 2015 年以来的热销拼配，容错率极高，日常做冰美式和热拿铁都很稳定顺口。',
    },
    {
      id: 'cof-sinloy-lychee-geisha-natural',
      code: 'COF-05',
      name: '辛鹿臻选 · 糖心荔枝 瑰夏 SOE (日晒)',
      previewName: '糖心荔枝 · 日晒',
      previewTint: '#f59780',
      previewPosition: 'center 70%',
      enName: 'SINLOY PRO // LYCHEE GEISHA SOE (NATURAL)',
      brand: 'SINLOY PRO // NOVASHIELD',
      status: '鲜盾单条',
      statusEn: 'NATURAL PROCESS',
      statusType: 'active',
      image: coffeeSinloyLycheeNatural,
      imageFit: 'contain',
      rating: 9.3,
      acquired: '2026',
      tags: ['辛鹿臻选', '瑰夏SOE'],
      specs: [
        { label: '产区', value: '埃塞俄比亚' },
        { label: '处理 / 烘焙', value: '日晒处理 · 浅度烘焙' },
        { label: '风味笔记', value: '荔枝 · 杏桃 · 红茶 · 花香 · 红布林' },
        { label: '规格', value: '18g × 14条 (252g 锁鲜540天)' },
      ],
      summary: '鲜盾单条独立锁鲜的日晒糖心荔枝瑰夏，果香奔放甜感足，带有鲜明荔枝杏桃与红茶尾韵。',
      notes:
        '与水洗、蜜处理组成完整的「糖心荔枝瑰夏三处理法」对比体验；日晒版甜感与成熟核果气息最为饱满。',
    },
    {
      id: 'cof-sinloy-lychee-geisha-washed',
      code: 'COF-06',
      name: '辛鹿臻选 · 糖心荔枝 瑰夏 SOE (水洗)',
      previewName: '糖心荔枝 · 水洗',
      previewTint: '#f5d16c',
      previewPosition: 'center 65%',
      enName: 'SINLOY PRO // LYCHEE GEISHA SOE (WASHED)',
      brand: 'SINLOY PRO // NOVASHIELD',
      status: '鲜盾单条',
      statusEn: 'WASHED PROCESS',
      statusType: 'display',
      image: coffeeSinloyLycheeWashed,
      imageFit: 'contain',
      rating: 9.2,
      acquired: '2026',
      tags: ['辛鹿臻选', '瑰夏SOE'],
      specs: [
        { label: '产区', value: '埃塞俄比亚' },
        { label: '处理 / 烘焙', value: '水洗处理 · 浅度烘焙' },
        { label: '风味笔记', value: '荔枝 · 蜜橘 · 花茶' },
        { label: '规格', value: '18g × 14条 (252g 锁鲜540天)' },
      ],
      summary: '水洗版本的糖心荔枝瑰夏，酸质干净明亮，呈现清透的荔枝、蜜橘与淡雅花茶感。',
      notes:
        '相比日晒的浓郁果酱感，水洗版更强调干净度与柑橘调性，冰手冲出品非常解腻清爽。',
    },
    {
      id: 'cof-sinloy-lychee-geisha-honey',
      code: 'COF-07',
      name: '辛鹿臻选 · 糖心荔枝 瑰夏 SOE (蜜处理)',
      previewName: '糖心荔枝 · 蜜处理',
      previewTint: '#d9a0ed',
      previewPosition: 'center 66%',
      enName: 'SINLOY PRO // LYCHEE GEISHA SOE (HONEY)',
      brand: 'SINLOY PRO // NOVASHIELD',
      status: '鲜盾单条',
      statusEn: 'HONEY PROCESS',
      statusType: 'display',
      image: coffeeSinloyLycheeHoney,
      imageFit: 'contain',
      rating: 9.3,
      acquired: '2026',
      tags: ['辛鹿臻选', '瑰夏SOE'],
      specs: [
        { label: '产区', value: '埃塞俄比亚' },
        { label: '处理 / 烘焙', value: '蜜处理 · 浅度烘焙' },
        { label: '风味笔记', value: '荔枝 · 褚橙 · 槐花蜜' },
        { label: '规格', value: '18g × 14条 (252g 锁鲜540天)' },
      ],
      summary: '蜜处理糖心荔枝瑰夏，兼顾水洗的清晰度与日晒的柔甜，突出褚橙甜酸与槐花蜜余韵。',
      notes:
        '糖心荔枝瑰夏三处理法中的甜感担当，入口圆润顺滑，蜂蜜调性与荔枝香气融合得十分平衡。',
    },
    {
      id: 'cof-sinloy-grape-rwanda',
      code: 'COF-08',
      name: '辛鹿臻选 · 糖心葡萄 SOE 卢旺达',
      previewName: '糖心葡萄 · 卢旺达',
      previewTint: '#eba7bf',
      previewPosition: 'center 65%',
      enName: 'SINLOY PRO // GRAPE SOE RWANDA',
      brand: 'SINLOY PRO // NOVASHIELD',
      status: '鲜盾单条',
      statusEn: 'SINGLE ORIGIN',
      statusType: 'active',
      image: coffeeSinloyGrapeRwanda,
      imageFit: 'contain',
      rating: 9.1,
      acquired: '2026',
      tags: ['辛鹿臻选'],
      specs: [
        { label: '产区', value: '卢旺达 (Rwanda)' },
        { label: '处理 / 烘焙', value: '水洗处理 · 浅度烘焙' },
        { label: '风味笔记', value: '红葡萄 · 黄糖 · 黑树莓' },
        { label: '规格', value: '18g × 14条 (252g 锁鲜540天)' },
      ],
      summary: '东非卢旺达水洗浅烘单品，多汁饱满的红葡萄与黑树莓浆果风味，伴随温润黄糖甜感。',
      notes:
        '与埃塞花果调不同，卢旺达波旁系豆款更具饱满浆果酸甜与扎实醇厚度，单条 18g 拿来手冲或冰美式都很方便。',
    },
    {
      id: 'cof-sinloy-2026-hambela-pro',
      code: 'COF-09',
      name: '辛鹿臻选 · 2026 花魁 Pro',
      previewName: '2026 花魁 Pro',
      previewTint: '#ff955f',
      previewPosition: 'center 50%',
      enName: 'SINLOY PRO // 2026 HAMBELA PRO',
      brand: 'SINLOY PRO // 2026 NEW CROP',
      status: '2026新季',
      statusEn: '2026 CROP',
      statusType: 'active',
      image: coffeeSinloyHambelaPro,
      imageFit: 'cover',
      rating: 9.3,
      acquired: '2026',
      tags: ['辛鹿臻选', '花魁/埃塞'],
      specs: [
        { label: '产区', value: '埃塞俄比亚 (2026 产季)' },
        { label: '处理 / 烘焙', value: '日晒处理 · 浅度烘焙' },
        { label: '风味笔记', value: '草莓 · 荔枝 · 月季' },
        { label: '规格', value: '16g × 7条 (112g)' },
      ],
      summary: '2026 产季日晒花魁 Pro，经典的草莓奶油甜香叠合荔枝与月季花韵，手冲香气扑鼻。',
      notes:
        '16g 精准单杯装，开袋即磨即冲，轻松还原埃塞俄比亚日晒花魁标志性的热带果甜与浪漫花香。',
    },
    {
      id: 'cof-sinloy-2026-hambela-max',
      code: 'COF-10',
      name: '辛鹿臻选 · 2026 花魁 Max',
      previewName: '2026 花魁 Max',
      previewTint: '#ff955f',
      previewPosition: 'center 69%',
      enName: 'SINLOY PRO // 2026 HAMBELA MAX',
      brand: 'SINLOY PRO // 2026 NEW CROP',
      status: '2026新季',
      statusEn: '2026 MAX',
      statusType: 'active',
      image: coffeeSinloyHambelaMax,
      imageFit: 'cover',
      rating: 9.5,
      acquired: '2026',
      tags: ['辛鹿臻选', '花魁/埃塞'],
      specs: [
        { label: '产区', value: '埃塞俄比亚 (2026 产季)' },
        { label: '处理 / 烘焙', value: '日晒处理 · 浅度烘焙' },
        { label: '风味笔记', value: '荔枝 · 蓝莓 · 菠萝' },
        { label: '规格', value: '16g 鲜盾单条 (锁鲜540天)' },
      ],
      summary: '进阶版 2026 花魁 Max，热带水果爆汁感更进一步，呈现荔枝、蓝莓与熟菠萝复合香气。',
      notes:
        '与花魁 Pro 对比品鉴，Max 版蓝莓与菠萝酸甜风味更奔放，冷却后的甜感表现尤为出彩。',
    },
    {
      id: 'cof-sinloy-2026-huaye-washed',
      code: 'COF-11',
      name: '辛鹿臻选 · 2026【双冠军】花野',
      previewName: '2026 双冠军 · 花野',
      previewTint: '#ffc2c0',
      previewPosition: 'center 38%',
      enName: 'SINLOY RESERVE // 2026 TOH HUAYE WASHED',
      brand: 'SINLOY RESERVE // AFRICA TOH',
      status: '极浅竞标',
      statusEn: 'TOH RESERVE',
      statusType: 'display',
      image: coffeeSinloyHuayeWashed,
      imageFit: 'cover',
      rating: 9.6,
      acquired: '2026',
      tags: ['辛鹿臻选', '花魁/埃塞'],
      specs: [
        { label: '产区批次', value: '2026 埃塞俄比亚 / 非洲 TOH' },
        { label: '处理 / 烘焙', value: '水洗处理 · 极浅烘焙' },
        { label: '风味笔记', value: '水蜜桃 · 蔓越莓 · 玫瑰花' },
        { label: '规格', value: '16g 粉金鲜盾 (锁鲜18个月)' },
      ],
      summary: '非洲 TOH 双冠军批次水洗极浅烘「花野」，粉金鲜盾封装，绽放清雅水蜜桃、蔓越莓与玫瑰花香。',
      notes:
        '极浅烘焙对水质与冲煮水温更敏感，推荐 92–93℃ 细水流慢萃取，能把高海拔水洗埃塞的玫瑰花茶与白桃甜感拉满。',
    },
  ],

  // ==================== 手办 ====================
  figures: [
    {
      id: 'fig-slot-01',
      code: 'FIG-01',
      name: '主力比例手办 · 待填入藏品',
      previewName: '比例手办',
      enName: 'SCALE FIGURE COLLECTION [SLOT]',
      brand: 'MAKER // GSC / ALTER / APEX',
      status: '柜中展示',
      statusEn: 'DISPLAY SLOT',
      statusType: 'display',
      image: null,
      imageFit: 'cover',
      rating: 9.6,
      acquired: '2026',
      tags: ['比例手办', '涂装细节', '待上传实物'],
      specs: [
        { label: '出处 / IP', value: 'Persona 5 / 明日方舟' },
        { label: '厂商', value: '待填入厂商' },
        { label: '比例 / 高度', value: '1/7 · 约 240mm' },
        { label: '入手时间', value: '2026' },
      ],
      summary: '记录每一尊心爱手办的造型张力、涂装质感、地台设计与桌面打光实拍。',
      notes:
        '在 src/signalData.js 的 figures 数组中添加你的实拍照片与收藏故事，支持横向或竖向展示（竖图可设 imageFit: "contain" 完整展现全身细节）。',
    },
    {
      id: 'fig-slot-02',
      code: 'FIG-02',
      name: '粘土人 / 桌面景品 · 待填入藏品',
      previewName: '粘土人 / 桌面景品',
      enName: 'DESK COLLECTIBLE [SLOT]',
      brand: 'MAKER // MINIATURE SERIES',
      status: '桌面常驻',
      statusEn: 'DESK SLOT',
      statusType: 'template',
      image: null,
      imageFit: 'cover',
      rating: 8.9,
      acquired: '2026',
      tags: ['粘土人', '桌面摆件', '待上传实物'],
      specs: [
        { label: '出处 / IP', value: '待填入作品名' },
        { label: '系列', value: 'Nendoroid / 景品' },
        { label: '配件可动', value: '多表情替换件' },
        { label: '摆放位置', value: '显示器下方 / 展示盒' },
      ],
      summary: '适合放小巧可爱的桌面粘土人、可动素体或盲盒隐藏款记录。',
      notes:
        '可以记录入手契机、表情配件搭配以及摆拍小剧场心得。',
    },
  ],

  // ==================== 周边 ====================
  merch: [
    {
      id: 'mrc-slot-01',
      code: 'MRC-01',
      name: '徽章与亚克力立牌 · 待填入谷子',
      previewName: '徽章与亚克力立牌',
      enName: 'BADGE & ACRYLIC ARCHIVE [SLOT]',
      brand: 'SERIES // OFFICIAL GOODS',
      status: '谷子收藏',
      statusEn: 'COLLECTION SLOT',
      statusType: 'display',
      image: null,
      imageFit: 'cover',
      rating: 9.1,
      acquired: '2026',
      tags: ['吧唧徽章', '亚克力立牌', '待上传实物'],
      specs: [
        { label: '作品 / 主题', value: '待填入系列主题' },
        { label: '品类', value: '双闪吧唧 / 镭射立牌' },
        { label: '材质工艺', value: '马口铁 / 高透亚克力' },
        { label: '入手渠道', value: '官方旗舰店 / 展会限定' },
      ],
      summary: '收录喜欢的柄图吧唧、亚克力立牌、痛包挂件、联名限定小周边。',
      notes:
        '在 src/signalData.js 的 merch 数组中替换或追加你的周边实拍，记录柄图画师、工艺亮点与收藏故事。',
    },
    {
      id: 'mrc-slot-02',
      code: 'MRC-02',
      name: '设定集 / 原声黑胶唱片 · 待填入藏品',
      previewName: '设定集 / 原声黑胶',
      enName: 'ARTBOOK & OST VINYL [SLOT]',
      brand: 'EDITION // COLLECTOR PRINT',
      status: '珍藏槽位',
      statusEn: 'ARCHIVE SLOT',
      statusType: 'template',
      image: null,
      imageFit: 'cover',
      rating: 9.5,
      acquired: '2026',
      tags: ['设定画集', '原声OST', '待上传实物'],
      specs: [
        { label: '作品 / 主题', value: 'Persona / Arknights' },
        { label: '品类', value: '精装画集 / OST 黑胶' },
        { label: '装帧亮点', value: '烫金封套 · 彩胶盘面' },
        { label: '状态', value: '防尘塑封珍藏' },
      ],
      summary: '记录美术设定集、游戏原声 CD / 黑胶、联名键帽鼠标垫等大件心头好。',
      notes:
        '配合主页正在播放的 Persona 原声音乐，把实体唱片与画集也归档进个人频段吧。',
    },
  ],
};

// 辅助工具：统一解析图片路径（同时支持 ES import、外链、以及 public/ 下的相对路径）
export function resolveSignalImage(src) {
  if (!src) return null;
  if (
    src.startsWith('http://') ||
    src.startsWith('https://') ||
    src.startsWith('data:') ||
    src.startsWith('blob:') ||
    src.startsWith('/')
  ) {
    return src;
  }
  const base = import.meta.env.BASE_URL || '/';
  return `${base.endsWith('/') ? base : `${base}/`}${src}`;
}
