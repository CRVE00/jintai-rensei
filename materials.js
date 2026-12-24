/**
 * materials.js
 * 周期表の全118元素 + 一般的な液体・生体物質・特殊素材のカタログデータ
 */

export const MATERIAL_CATEGORIES = [
  { id: 'all', label: 'すべて' },
  { id: 'basic', label: '生体・基礎' },
  { id: 'liquid', label: '液体・溶液' },
  { id: 'nonmetal', label: '非金属・気体' },
  { id: 'metal', label: '金属・遷移金属' },
  { id: 'radioactive', label: '放射性・超重元素' },
  { id: 'special', label: '特殊・錬金素材' }
];

// 初期表示用の基礎素材ID
export const DEFAULT_BASE_MATERIAL_IDS = [
  'water',
  'el_6',   // 炭素 C
  'el_20',  // カルシウム Ca
  'el_26',  // 鉄 Fe
  'salt',   // 塩分
  'el_15',  // リン P
  'el_7',   // 窒素 N
  'el_16'   // 硫黄 S
];

// 標準成人（約60kg）の黄金比プリセット
export const ADULT_GOLDEN_RATIO_PRESET = [
  { id: 'water', grams: 39000 },   // 水 39.0kg (65%)
  { id: 'el_6', grams: 11100 },    // 炭素 11.1kg (18.5%)
  { id: 'el_8', grams: 3000 },     // 酸素(結合分) 3.0kg
  { id: 'el_7', grams: 1920 },     // 窒素 1.92kg (3.2%)
  { id: 'el_20', grams: 900 },     // カルシウム 0.9kg (1.5%)
  { id: 'el_15', grams: 600 },     // リン 0.6kg (1.0%)
  { id: 'el_19', grams: 240 },     // カリウム 0.24kg (0.4%)
  { id: 'el_16', grams: 180 },     // 硫黄 0.18kg (0.3%)
  { id: 'salt', grams: 150 },      // 塩分 0.15kg (0.25%)
  { id: 'el_12', grams: 30 },      // マグネシウム 30g
  { id: 'el_26', grams: 4 },       // 鉄 4g
  { id: 'protein_mix', grams: 2876 } // タンパク質・脂質・微量元素バインダー 2.876kg -> 合計 60.0kg
];

// 周期表 全118元素 [番号, 記号, 日本語名, カテゴリ, 補足]
const PERIODIC_ELEMENTS_RAW = [
  [1, 'H', '水素', 'nonmetal', '宇宙で最も軽い気体元素'],
  [2, 'He', 'ヘリウム', 'nonmetal', '不活性の希ガス'],
  [3, 'Li', 'リチウム', 'metal', '最軽量のアルカリ金属'],
  [4, 'Be', 'ベリリウム', 'metal', '軽量で高剛性の金属（毒性あり）'],
  [5, 'B', 'ホウ素', 'nonmetal', '半金属・耐熱ガラス成分'],
  [6, 'C', '炭素', 'basic', '有機生命の骨格をなす元素'],
  [7, 'N', '窒素', 'basic', 'アミノ酸・タンパク質の必須元素'],
  [8, 'O', '酸素', 'basic', '呼吸と酸化反応の要'],
  [9, 'F', 'フッ素', 'nonmetal', '極めて反応性の高いハロゲン'],
  [10, 'Ne', 'ネオン', 'nonmetal', '放電で橙赤色に輝く希ガス'],
  [11, 'Na', 'ナトリウム', 'metal', '神経伝達や体液バランスに関与'],
  [12, 'Mg', 'マグネシウム', 'metal', '酵素活性に不可欠な軽金属'],
  [13, 'Al', 'アルミニウム', 'metal', '軽量な両性金属'],
  [14, 'Si', 'ケイ素', 'nonmetal', '半導体や鉱物の主成分'],
  [15, 'P', 'リン', 'basic', '骨・歯・DNA・ATPの構成元素'],
  [16, 'S', '硫黄', 'basic', 'アミノ酸や錬金術の三原質の一つ'],
  [17, 'Cl', '塩素', 'nonmetal', '胃酸や殺菌に関わるハロゲン'],
  [18, 'Ar', 'アルゴン', 'nonmetal', '空気中に約0.9%含まれる希ガス'],
  [19, 'K', 'カリウム', 'metal', '細胞内液の主要な陽イオン'],
  [20, 'Ca', 'カルシウム', 'basic', '骨格と歯を形成する必須元素'],
  [21, 'Sc', 'スカンジウム', 'metal', '軽量合金に使われるレアアース'],
  [22, 'Ti', 'チタン', 'metal', '生体適合性の高い強靭な金属'],
  [23, 'V', 'バナジウム', 'metal', '高強度鋼に添加される遷移金属'],
  [24, 'Cr', 'クロム', 'metal', '光沢のある硬質金属'],
  [25, 'Mn', 'マンガン', 'metal', '酵素の補因子となる金属'],
  [26, 'Fe', '鉄', 'basic', 'ヘモグロビンで酸素を運ぶ必須金属'],
  [27, 'Co', 'コバルト', 'metal', 'ビタミンB12の中心金属'],
  [28, 'Ni', 'ニッケル', 'metal', '耐食性に優れた磁性金属'],
  [29, 'Cu', '銅', 'metal', '高い導電性と殺菌性を持つ金属'],
  [30, 'Zn', '亜鉛', 'metal', '味覚や細胞分裂に必須の微量元素'],
  [31, 'Ga', 'ガリウム', 'metal', '手のひらで溶ける低融点金属'],
  [32, 'Ge', 'ゲルマニウム', 'nonmetal', '半導体特性を持つ亜金属'],
  [33, 'As', 'ヒ素', 'nonmetal', '猛毒として知られる半金属'],
  [34, 'Se', 'セレン', 'nonmetal', '抗酸化酵素に必要な微量元素'],
  [35, 'Br', '臭素', 'nonmetal', '常温で液体の赤褐色ハロゲン'],
  [36, 'Kr', 'クリプトン', 'nonmetal', '白色光を出す希ガス'],
  [37, 'Rb', 'ルビジウム', 'metal', '水と激しく反応するアルカリ金属'],
  [38, 'Sr', 'ストロンチウム', 'metal', '炎色反応で深紅を呈する金属'],
  [39, 'Y', 'イットリウム', 'metal', '超伝導体やレーザーに使われる希土類'],
  [40, 'Zr', 'ジルコニウム', 'metal', '高い耐熱性と耐食性を持つ金属'],
  [41, 'Nb', 'ニオブ', 'metal', '超伝導磁石に使われる高融点金属'],
  [42, 'Mo', 'モリブデン', 'metal', '生体酵素にも含まれる希少金属'],
  [43, 'Tc', 'テクネチウム', 'radioactive', '自然界にほぼ存在しない人工放射性元素'],
  [44, 'Ru', 'ルテニウム', 'metal', '白金族の触媒金属'],
  [45, 'Rh', 'ロジウム', 'metal', '非常に高価な白金族の貴金属'],
  [46, 'Pd', 'パラジウム', 'metal', '水素を大量に吸蔵する白金族金属'],
  [47, 'Ag', '銀', 'metal', '最高の電気伝導率と抗菌力を持つ貴金属'],
  [48, 'Cd', 'カドミウム', 'metal', 'イタイイタイ病の原因となる重金属'],
  [49, 'In', 'インジウム', 'metal', '透明電極に使われる柔らかい金属'],
  [50, 'Sn', 'スズ', 'metal', '青銅の原料となる金属'],
  [51, 'Sb', 'アンチモン', 'nonmetal', '古くから錬金術で用いられた半金属'],
  [52, 'Te', 'テルル', 'nonmetal', '太陽電池などに使われる半金属'],
  [53, 'I', 'ヨウ素', 'nonmetal', '甲状腺ホルモンの材料となるハロゲン'],
  [54, 'Xe', 'キセノン', 'nonmetal', '麻酔作用もある重い希ガス'],
  [55, 'Cs', 'セシウム', 'metal', '原子時計の基準に使われる金属'],
  [56, 'Ba', 'バリウム', 'metal', 'X線造影剤（硫酸塩）に使われる金属'],
  [57, 'La', 'ランタン', 'metal', '光学レンズに使われるランタノイド'],
  [58, 'Ce', 'セリウム', 'metal', '発火石などに使われる希土類'],
  [59, 'Pr', 'プラセオジム', 'metal', '緑色のガラス着色に使われる希土類'],
  [60, 'Nd', 'ネオジム', 'metal', '最強の永久磁石の主成分'],
  [61, 'Pm', 'プロメチウム', 'radioactive', '放射性を持つ希土類元素'],
  [62, 'Sm', 'サマリウム', 'metal', '耐熱磁石に使われる希土類'],
  [63, 'Eu', 'ユウロピウム', 'metal', '赤色・青色蛍光体に使われる希土類'],
  [64, 'Gd', 'ガドリニウム', 'metal', 'MRI造影剤や中性子吸収に使われる'],
  [65, 'Tb', 'テルビウム', 'metal', '緑色蛍光体に使われる希土類'],
  [66, 'Dy', 'ジスプロシウム', 'metal', '耐熱ネオジム磁石の添加剤'],
  [67, 'Ho', 'ホルミウム', 'metal', '極めて強い磁気モーメントを持つ'],
  [68, 'Er', 'エルビウム', 'metal', '光ファイバー増幅器に使われる'],
  [69, 'Tm', 'ツリウム', 'metal', '医療用レーザーに使われる希少希土類'],
  [70, 'Yb', 'イッテルビウム', 'metal', '光格子時計などに使われる希土類'],
  [71, 'Lu', 'ルテチウム', 'metal', 'ランタノイド最後の高密度元素'],
  [72, 'Hf', 'ハフニウム', 'metal', '高融点で原子炉制御棒に使われる'],
  [73, 'Ta', 'タンタル', 'metal', '生体適合性と耐酸性が極めて高い金属'],
  [74, 'W', 'タングステン', 'metal', '全金属中最高の融点を持つ重金属'],
  [75, 'Re', 'レニウム', 'metal', 'ジェットエンジン用超合金に使われる'],
  [76, 'Os', 'オスミウム', 'metal', '全元素中最大の密度を持つ金属'],
  [77, 'Ir', 'イリジウム', 'metal', '極めて高い耐食性を持つ白金族金属'],
  [78, 'Pt', '白金（プラチナ）', 'metal', '触媒作用に優れた貴金属'],
  [79, 'Au', '金', 'metal', '錬金術の究極目標とされた不変の貴金属'],
  [80, 'Hg', '水銀', 'liquid', '常温で唯一の液体金属（猛毒）'],
  [81, 'Tl', 'タリウム', 'metal', '極めて毒性の高い重金属'],
  [82, 'Pb', '鉛', 'metal', '放射線を遮蔽する重い金属'],
  [83, 'Bi', 'ビスマス', 'metal', '美しい虹色の階段状結晶を作る重金属'],
  [84, 'Po', 'ポロニウム', 'radioactive', 'キュリー夫妻が発見した強い放射性元素'],
  [85, 'At', 'アスタチン', 'radioactive', '地球上に極めて微量しか存在しない放射性ハロゲン'],
  [86, 'Rn', 'ラドン', 'radioactive', '放射性の重い希ガス'],
  [87, 'Fr', 'フランシウム', 'radioactive', '極めて不安定な放射性アルカリ金属'],
  [88, 'Ra', 'ラジウム', 'radioactive', '暗闇で青白く発光する放射性元素'],
  [89, 'Ac', 'アクチニウム', 'radioactive', 'アクチノイド系列の最初の放射性元素'],
  [90, 'Th', 'トリウム', 'radioactive', '核燃料候補にもなる放射性金属'],
  [91, 'Pa', 'プロトアクチニウム', 'radioactive', '希少で毒性の高い放射性元素'],
  [92, 'U', 'ウラン', 'radioactive', '原子力発電や核分裂反応の燃料'],
  [93, 'Np', 'ネプツニウム', 'radioactive', '最初の超ウラン元素'],
  [94, 'Pu', 'プルトニウム', 'radioactive', '極めて強い毒性と核分裂性を持つ元素'],
  [95, 'Am', 'アメリシウム', 'radioactive', '煙感知器にも使われる人工放射性元素'],
  [96, 'Cm', 'キュリウム', 'radioactive', '宇宙探査機の熱源にも使われる放射性元素'],
  [97, 'Bk', 'バークリウム', 'radioactive', '人工的に合成された超ウラン元素'],
  [98, 'Cf', 'カリホルニウム', 'radioactive', '強力な中性子源となる超ウラン元素'],
  [99, 'Es', 'アインスタイニウム', 'radioactive', '水爆実験の灰から発見された元素'],
  [100, 'Fm', 'フェルミウム', 'radioactive', '極めて短命な超ウラン元素'],
  [101, 'Md', 'メンデレビウム', 'radioactive', 'メンデレーエフに因む人工元素'],
  [102, 'No', 'ノーベリウム', 'radioactive', 'アルフレッド・ノーベルに因む人工元素'],
  [103, 'Lr', 'ローレンシウム', 'radioactive', 'アクチノイド最後の人工元素'],
  [104, 'Rf', 'ラザホージウム', 'radioactive', '超重元素の最初の人工元素'],
  [105, 'Db', 'ドブニウム', 'radioactive', '半減期が極めて短い人工元素'],
  [106, 'Sg', 'シーボーギウム', 'radioactive', '超重元素の一種'],
  [107, 'Bh', 'ボーリウム', 'radioactive', 'ニールス・ボーアに因む超重元素'],
  [108, 'Hs', 'ハッシウム', 'radioactive', '極めて高密度と予測される超重元素'],
  [109, 'Mt', 'マイトネリウム', 'radioactive', 'リーゼ・マイトナーに因む超重元素'],
  [110, 'Ds', 'ダームスタチウム', 'radioactive', '数ミリ秒で崩壊する超重元素'],
  [111, 'Rg', 'レントゲニウム', 'radioactive', 'X線発見者レントゲンに因む超重元素'],
  [112, 'Cn', 'コペルニシウム', 'radioactive', '揮発性が高いと予測される超重元素'],
  [113, 'Nh', 'ニホニウム', 'radioactive', '理化学研究所が発見した日本発の元素'],
  [114, 'Fl', 'フレロビウム', 'radioactive', '超重元素の安定の島に近いとされる元素'],
  [115, 'Mc', 'モスコビウム', 'radioactive', '極めて短寿命な人工超重元素'],
  [116, 'Lv', 'リバモリウム', 'radioactive', '人工的に合成された第116番元素'],
  [117, 'Ts', 'テネシン', 'radioactive', '既知で最も重いハロゲン族超重元素'],
  [118, 'Og', 'オガネソン', 'radioactive', '周期表最後の第118番超重元素']
];

// 一般的な液体・生体物質・特殊素材
const EXTRA_MATERIALS = [
  {
    id: 'water',
    name: '水（H₂O）',
    symbol: 'H₂O',
    category: 'basic',
    description: '人体の約60〜65%を占める生命の溶媒',
    searchKeys: 'みず water h2o 液体'
  },
  {
    id: 'salt',
    name: '塩分（NaCl）',
    symbol: 'NaCl',
    category: 'basic',
    description: '体液の浸透圧と神経伝達を保つ電解質',
    searchKeys: 'えんぶん しお 塩化ナトリウム salt nacl'
  },
  {
    id: 'protein_mix',
    name: 'アミノ酸・脂質複合体',
    symbol: 'Bio',
    category: 'basic',
    description: '筋肉・細胞膜・結合組織を構成する有機化合物群',
    searchKeys: 'たんぱく質 タンパク質 アミノ酸 脂質 protein lipid'
  },
  {
    id: 'blood',
    name: '血液（人工血漿）',
    symbol: 'Bld',
    category: 'liquid',
    description: '酸素と栄養を全身に循環させる生体液体',
    searchKeys: 'けつえき ち blood'
  },
  {
    id: 'dna',
    name: 'DNA二重らせん鎖',
    symbol: 'DNA',
    category: 'basic',
    description: '生命の設計図となる遺伝情報高分子',
    searchKeys: 'いでんし 遺伝子 dna rna'
  },
  {
    id: 'adrenaline',
    name: 'アドレナリン溶液',
    symbol: 'Adr',
    category: 'liquid',
    description: '闘争・逃走反応を引き起こす神経伝達ホルモン',
    searchKeys: 'あどれなりん ホルモン adrenaline'
  },
  {
    id: 'ethanol',
    name: 'エタノール（アルコール）',
    symbol: 'EtOH',
    category: 'liquid',
    description: '揮発性と可燃性を持つ有機溶媒',
    searchKeys: 'えたのーる あるこーる 酒 ethanol'
  },
  {
    id: 'sulfuric_acid',
    name: '濃硫酸',
    symbol: 'H₂SO₄',
    category: 'liquid',
    description: '強力な脱水作用と腐食性を持つ強酸',
    searchKeys: 'りゅうさん 酸 sulfuric acid'
  },
  {
    id: 'liquid_nitrogen',
    name: '液体窒素',
    symbol: 'LN₂',
    category: 'liquid',
    description: '-196℃の極低温冷却流体',
    searchKeys: 'えきたいちっそ 氷 冷却 liquid nitrogen'
  },
  {
    id: 'magma',
    name: '高熱マグマサンプル',
    symbol: 'Mgm',
    category: 'special',
    description: '超高温のケイ酸塩融体。生体組織を瞬時に焼却する',
    searchKeys: 'まぐま 溶岩 炎 magma'
  },
  {
    id: 'philosopher_shard',
    name: '賢者の石の欠片',
    symbol: 'PhS',
    category: 'special',
    description: '等価交換の理を歪める紅蓮の錬金触媒',
    searchKeys: 'けんじゃのいし 賢者の石 philosopher stone'
  },
  {
    id: 'ether',
    name: '高濃度エーテル',
    symbol: 'Eth',
    category: 'special',
    description: '魔力・精神エネルギーを媒介する仮想流体',
    searchKeys: 'えーてる 魔力 ether'
  },
  {
    id: 'soul_residue',
    name: '魂の残滓データ',
    symbol: 'Soul',
    category: 'special',
    description: '計測不能な記憶と意識の残留パターン',
    searchKeys: 'たましい 霊魂 意識 soul'
  },
  {
    id: 'dark_matter',
    name: '暗黒物質（ダークマター）',
    symbol: 'DM',
    category: 'special',
    description: '重力のみで干渉する未知の宇宙構成物質',
    searchKeys: 'あんこくぶっしつ ダークマター dark matter'
  },
  {
    id: 'titanium_bone',
    name: '生体チタン骨格フレーム',
    symbol: 'Ti-F',
    category: 'special',
    description: '人工義体用の高強度・軽量金属骨格',
    searchKeys: 'ちたん 骨格 サイボーグ titanium'
  }
];

const ELEMENT_MATERIALS = PERIODIC_ELEMENTS_RAW.map(([number, symbol, name, category, description]) => ({
  id: `el_${number}`,
  number,
  symbol,
  name: `${name} (${symbol})`,
  shortName: name,
  category,
  description: `原子番号 ${number}｜${description}`,
  searchKeys: `${number} ${symbol.toLowerCase()} ${name}`
}));

export const MATERIALS_CATALOG = [
  ...EXTRA_MATERIALS,
  ...ELEMENT_MATERIALS
];

export function getMaterialById(id) {
  return MATERIALS_CATALOG.find((m) => m.id === id) || null;
}
