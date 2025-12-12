import { Topic } from './types';

// SVG 1: Gut-Brain Mechanism (Grok Style)
const GUT_MECHANISM_SVG = `<svg width="800" height="450" viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#0f172a;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#1e1b4b;stop-opacity:1" />
    </linearGradient>
    <filter id="glow">
      <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  
  <rect width="800" height="450" fill="url(#bgGrad)"/>
  
  <g transform="translate(300, 20)">
    <path d="M60,40 C20,40 10,80 10,100 C10,150 40,180 80,180 C100,180 120,160 140,170 C170,185 200,150 200,100 C200,50 150,40 120,50 C100,20 80,40 60,40" fill="#fb7185" opacity="0.9" stroke="#ffe4e6" stroke-width="2" filter="url(#glow)"/>
    <text x="105" y="110" fill="white" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="24">Brain (뇌)</text>
    <path d="M50,70 L55,60 L60,70 L70,75 L60,80 L55,90 L50,80 L40,75 Z" fill="#facc15" filter="url(#glow)"/>
    <path d="M150,60 L155,50 L160,60 L170,65 L160,70 L155,80 L150,70 L140,65 Z" fill="#facc15" filter="url(#glow)"/>
    <text x="180" y="50" fill="#facc15" font-family="sans-serif" font-size="14" font-weight="bold">Microglia</text>
    <text x="220" y="140" fill="#93c5fd" font-family="sans-serif" font-size="14">Blood-Brain Barrier</text>
    <line x1="180" y1="130" x2="215" y2="135" stroke="#93c5fd" stroke-width="1"/>
  </g>

  <g transform="translate(0, 320)">
     <rect width="800" height="130" fill="#fca5a5" opacity="0.15"/>
     <line x1="0" y1="0" x2="800" y2="0" stroke="#fca5a5" stroke-width="2"/>
     <g transform="translate(50, 10)">
       <path d="M0,0 Q20,-10 40,0 L40,80 L0,80 Z" fill="#fda4af" stroke="#be123c"/>
       <path d="M45,0 Q65,-10 85,0 L85,80 L45,80 Z" fill="#fda4af" stroke="#be123c"/>
       <path d="M90,0 Q110,-10 130,0 L130,80 L90,80 Z" fill="#fda4af" stroke="#be123c"/>
       <path d="M135,0 Q155,-10 175,0 L175,80 L135,80 Z" fill="#fda4af" stroke="#be123c"/>
       <path d="M180,0 Q200,-10 220,0 L220,80 L180,80 Z" fill="#fda4af" stroke="#be123c"/>
       <path d="M225,0 Q245,-10 265,0 L265,80 L225,80 Z" fill="#fda4af" stroke="#be123c"/>
     </g>
     <g transform="translate(60, 100)">
        <ellipse cx="10" cy="10" rx="8" ry="4" fill="#4ade80" filter="url(#glow)"/>
        <rect x="30" y="5" width="15" height="8" rx="4" fill="#60a5fa" filter="url(#glow)"/>
        <circle cx="70" cy="15" r="5" fill="#facc15" filter="url(#glow)"/>
        <path d="M100,10 Q110,0 120,10" stroke="#c084fc" stroke-width="3" fill="none"/>
        <ellipse cx="150" cy="8" rx="6" ry="6" fill="#f472b6" filter="url(#glow)"/>
     </g>
     <text x="20" y="120" fill="white" font-family="sans-serif" font-weight="bold" font-size="16">Microbiota</text>
     <text x="300" y="120" fill="#fca5a5" font-family="sans-serif" font-size="14">Intestinal cells</text>
     <text x="500" y="120" fill="#a78bfa" font-family="sans-serif" font-size="14">Immune cells</text>
  </g>

  <path d="M350,200 Q330,260 200,330" stroke="#facc15" stroke-width="5" fill="none" filter="url(#glow)"/>
  <path d="M350,200 L340,230 L360,240 L330,280" fill="none" stroke="#fef08a" stroke-width="2"/>
  <text x="200" y="240" fill="#facc15" font-family="sans-serif" font-weight="bold">Vagus Nerve (미주신경)</text>

  <path d="M420,200 Q440,260 550,330" stroke="#ef4444" stroke-width="6" fill="none" opacity="0.8"/>
  <path d="M420,200 Q480,240 580,330" stroke="#ef4444" stroke-width="3" fill="none" opacity="0.6"/>
  <text x="520" y="270" fill="#ef4444" font-family="sans-serif" font-weight="bold">Circulatory (혈류)</text>
  <text x="540" y="290" fill="#fca5a5" font-family="sans-serif" font-size="12">Metabolites</text>
  
  <path d="M480,180 Q600,220 680,330" stroke="#4ade80" stroke-width="5" fill="none" opacity="0.8"/>
  <path d="M480,180 Q650,200 750,330" stroke="#4ade80" stroke-width="3" fill="none" opacity="0.6"/>
  <circle cx="680" cy="300" r="4" fill="#a78bfa"/>
  <circle cx="660" cy="270" r="4" fill="#a78bfa"/>
  <circle cx="620" cy="240" r="4" fill="#a78bfa"/>
  <circle cx="580" cy="210" r="4" fill="#a78bfa"/>
  <text x="650" y="220" fill="#4ade80" font-family="sans-serif" font-weight="bold">Immune System (면역계)</text>
  <text x="700" y="250" fill="#a78bfa" font-family="sans-serif" font-size="14">Cytokines</text>
</svg>`;

// SVG 2: Neuroinflammation Infographic (NotebookLM Style)
const NEURO_INFLAMMATION_SVG = `<svg width="800" height="450" viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="oldParadigmBg" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:#f1f5f9;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#e2e8f0;stop-opacity:1" />
    </linearGradient>
    <linearGradient id="newParadigmBg" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:#fff7ed;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#ffedd5;stop-opacity:1" />
    </linearGradient>
    <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
      <polygon points="0 0, 10 3.5, 0 7" fill="#f97316" />
    </marker>
  </defs>

  <rect x="0" y="0" width="400" height="450" fill="url(#oldParadigmBg)" />
  <rect x="400" y="0" width="400" height="450" fill="url(#newParadigmBg)" />
  <line x1="400" y1="0" x2="400" y2="450" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5,5"/>

  <rect x="50" y="20" width="700" height="50" rx="25" fill="#1e293b" />
  <text x="400" y="52" fill="white" font-family="sans-serif" font-weight="bold" font-size="20" text-anchor="middle">알츠하이머 패러다임 전환: 감염과 신경염증</text>

  <g transform="translate(20, 90)">
    <rect x="20" y="0" width="340" height="30" rx="15" fill="#64748b"/>
    <text x="190" y="20" fill="white" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle">기존: 아밀로이드/타우 가설</text>
    <g transform="translate(90, 60)">
      <path d="M60,40 C20,40 10,80 10,100 C10,150 40,180 80,180 C100,180 120,160 140,170 C170,185 200,150 200,100 C200,50 150,40 120,50 C100,20 80,40 60,40" fill="#cbd5e1" stroke="#94a3b8" stroke-width="2"/>
      <circle cx="80" cy="80" r="8" fill="#475569" opacity="0.8"/>
      <circle cx="120" cy="70" r="10" fill="#475569" opacity="0.8"/>
      <circle cx="150" cy="110" r="6" fill="#475569" opacity="0.8"/>
      <text x="100" y="100" fill="#1e293b" font-family="sans-serif" font-size="12" text-anchor="middle">Plaques</text>
    </g>
    <text x="190" y="280" fill="#64748b" font-family="sans-serif" font-size="13" text-anchor="middle">
      <tspan x="190" dy="0">치료제 임상시험의 한계</tspan>
      <tspan x="190" dy="20">새로운 접근 시급</tspan>
    </text>
  </g>

  <g transform="translate(420, 90)">
    <rect x="20" y="0" width="340" height="30" rx="15" fill="#f97316"/>
    <text x="190" y="20" fill="white" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle">새로운 해법: 감염과 염증</text>
    <g transform="translate(20, 60)">
      <rect x="0" y="20" width="30" height="15" rx="8" fill="#22c55e" stroke="#15803d" stroke-width="2"/>
      <rect x="10" y="40" width="30" height="15" rx="8" fill="#22c55e" stroke="#15803d" stroke-width="2"/>
      <text x="20" y="70" fill="#15803d" font-family="sans-serif" font-size="11" font-weight="bold">G(-)</text>
      <path d="M50,40 L90,40" stroke="#f97316" stroke-width="2" marker-end="url(#arrowhead)"/>
      <text x="60" y="35" fill="#f97316" font-family="sans-serif" font-size="11">LPS</text>
    </g>
    <g transform="translate(130, 40)">
       <path d="M60,40 C20,40 10,80 10,100 C10,150 40,180 80,180 C100,180 120,160 140,170 C170,185 200,150 200,100 C200,50 150,40 120,50 C100,20 80,40 60,40" fill="#fed7aa" stroke="#fb923c" stroke-width="2"/>
       <path d="M100,130 Q80,130 80,100 Q80,70 110,50 Q120,80 140,80 Q160,80 150,110 Q140,130 100,130 Z" fill="#ef4444"/>
       <path d="M105,120 Q95,120 95,105 Q95,90 110,80 Q115,95 125,95 Q135,95 130,110 Q125,120 105,120 Z" fill="#facc15"/>
       <text x="110" y="150" fill="#ef4444" font-family="sans-serif" font-size="12" font-weight="bold" text-anchor="middle">Neuroinflammation</text>
    </g>
    <g transform="translate(150, 230)">
       <rect x="0" y="50" width="40" height="30" fill="#cbd5e1"/>
       <text x="20" y="95" fill="#64748b" font-family="sans-serif" font-size="10" text-anchor="middle">정상인</text>
       <rect x="60" y="0" width="40" height="80" fill="#f43f5e"/>
       <text x="80" y="95" fill="#be123c" font-family="sans-serif" font-size="10" text-anchor="middle">환자(3~6배)</text>
       <text x="80" y="40" fill="white" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle">LPS</text>
    </g>
  </g>
</svg>`;

export const SYSTEM_INSTRUCTION = `
당신은 장뇌축(Gut-Brain Axis) 및 마이크로바이옴 전문가 AI 챗봇입니다.
사용자에게 장과 뇌의 상호작용, 신경전달물질, 신경퇴행성 질환, 유익균 등에 대해 과학적 근거를 바탕으로 설명해야 합니다.
설명은 전문적이지만 일반인도 이해하기 쉽도록 친절하게 작성하세요.
중요한 키워드는 볼드체(**)로 강조하고, 가독성을 위해 불렛 포인트나 번호를 사용하세요.
항상 한국어로 답변하세요.
`;

export const TOPICS: Topic[] = [
  {
    id: 1,
    title: "신경퇴행성질환 치료",
    prompt: "신경퇴행성질환(파킨슨병, 알츠하이머 등) 치료에 있어 장뇌축(Gut-Brain Axis)이 어떤 잠재력을 가지고 있는지 자세히 설명해줘.",
    iconName: "Brain",
    color: "bg-rose-100 text-rose-600 border-rose-200"
  },
  {
    id: 2,
    title: "신경염증 완화",
    prompt: "신경염증 가설을 기반으로, 장내 미생물 조절이 어떻게 뇌의 신경염증을 완화시킬 수 있는지 설명해줘.",
    iconName: "ShieldAlert",
    color: "bg-orange-100 text-orange-600 border-orange-200",
    relatedMedia: {
      type: 'image',
      url: `data:image/svg+xml;utf8,${encodeURIComponent(NEURO_INFLAMMATION_SVG)}`
    }
  },
  {
    id: 3,
    title: "장뇌축기반 치료전략",
    prompt: "장뇌축(Gut-Brain Axis)을 타겟으로 하는 최신 치료 전략들(예: 사이코바이오틱스, 분변이식 등)에 대해 알려줘.",
    iconName: "Stethoscope",
    color: "bg-amber-100 text-amber-600 border-amber-200"
  },
  {
    id: 4,
    title: "Microbiome 생태계",
    prompt: "건강한 장뇌축 기능을 위해 풍부한 장내 미생물 생태계(Microbiome)를 구성하는 것이 왜 중요한지 설명해줘.",
    iconName: "Sprout",
    color: "bg-emerald-100 text-emerald-600 border-emerald-200",
    relatedMedia: {
      type: 'youtube',
      url: 'https://youtu.be/VzPD009qTN4?si=tStNSiiimf7yvAzC'
    }
  },
  {
    id: 5,
    title: "Dysbiosis 개선",
    prompt: "장내 미생물 불균형(Dysbiosis)이란 무엇이며, 이것이 뇌 건강에 미치는 악영향과 개선 방법을 알려줘.",
    iconName: "Scale",
    color: "bg-teal-100 text-teal-600 border-teal-200"
  },
  {
    id: 6,
    title: "어떤 메커니즘으로?",
    prompt: "장과 뇌가 소통하는 구체적인 메커니즘(미주신경, 면역계, 내분비계 등)을 알기 쉽게 설명해줘.",
    iconName: "Network",
    color: "bg-cyan-100 text-cyan-600 border-cyan-200",
    relatedMedia: {
      type: 'image',
      url: `data:image/svg+xml;utf8,${encodeURIComponent(GUT_MECHANISM_SVG)}`
    }
  },
  {
    id: 7,
    title: "신경전달물질들",
    prompt: "장내 미생물이 생성하거나 조절하는 대표적인 신경전달물질(세로토닌, 도파민, GABA 등)과 그 역할에 대해 설명해줘.",
    iconName: "Zap",
    color: "bg-indigo-100 text-indigo-600 border-indigo-200"
  },
  {
    id: 8,
    title: "대표적인 유익균들",
    prompt: "뇌 건강에 도움을 줄 수 있는 대표적인 유익균(Probiotics) 종류와 그 효능에 대해 소개해줘.",
    iconName: "Microscope",
    color: "bg-violet-100 text-violet-600 border-violet-200"
  }
];