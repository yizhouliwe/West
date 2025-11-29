import React, { useState } from 'react';
import { User, Quote, ArrowLeft, Star, Heart, Music, Award, Zap, Smile, Crown, Coffee, Camera } from 'lucide-react';

/**
 * =========================================================================
 * 【如何替换图片说明】
 * 1. 请将Word文档中的图片保存到您的项目文件夹中（例如命名为 1.jpg, 2.jpg 等）。
 * 2. 在下方的 characters 数组中，将 imgSrc 属性改为您的图片路径。
 * 例如：imgSrc: "./images/1.jpg"
 * 3. 目前使用的是 api.dicebear.com 生成的随机头像作为演示。
 * =========================================================================
 */

// Helper: Generate Avatar URL based on style and seed
// styles: 'adventurer' (写实风), 'lorelei' (二次元风)
const getAvatar = (style, seed) => `https://api.dicebear.com/7.x/${style}/svg?seed=${seed}&backgroundColor=b6e3f4,c0aede,d1d4f9`;

const characters = [
  {
    id: 1,
    name: "弱人",
    title: "弱人",
    // 【在此处替换图片路径】
    imgSrc: "./images/1.jpeg",
    detailImg: "./images/11.jpg",
    quotes: [
      "不要消耗我对你所剩不多的尊敬",
      "语文课开始之日，我入睡之时",
      null
    ],
    color: "from-pink-500 to-rose-500",
    icon: <User className="w-5 h-5" />,
    desc: "神秘的弱人，语录充满警告意味。",
    style: "real"
  },
  {
    id: 2,
    name: "后排の噩梦",
    title: "后排の噩梦",
    imgSrc: "./images/12.jpg", // 二次元风格
    detailImg: "./images/13.jpeg",
    quotes: [
      "因为不着急",
      "白月光摆着就行了，深入了解可能会让我厌恶",
      "好话赖话都给你说了，我说尊敬说我不尊敬，我说尊敬也说我不尊敬",
      "你也就语文比我好了",
      "就比我低一分",
      "逆天，我总评87，他总评61",
      "就像爱因斯坦学术很强但是私生活很乱，你不去了解他只会知道他学术很强一样",
      "没屁事别动不动@我",
      "还双烃我呢"
    ],
    color: "from-purple-600 to-indigo-600",
    icon: <Zap className="w-5 h-5" />,
    desc: "后排的统治者，对人性有深刻的见解。",
    style: "anime",
    useWordCloud: true
  },
  {
    id: 3,
    name: "诺贝尔压抑奖得主",
    title: "诺贝尔压抑奖得主",
    imgSrc: "./images/14.jpg",
    detailImg: "./images/15.jpg",
    quotes: [
      "你野去",
      "我要说实话了",
      "看来我真得承认了",
      "其实是zxz",
      "谢老师能不能平时分小测分多给我加点",
      "实力不济别找借口"
    ],
    color: "from-blue-500 to-cyan-500",
    icon: <Award className="w-5 h-5" />,
    desc: "承载着深沉的情感，每一句话都直击灵魂。",
    style: "real",
    useWordCloud: true
  },
  {
    id: 4,
    name: "🍊",
    title: "🍊",
    imgSrc: "./images/16.jpg",
    detailImg: "./images/17.jpg",
    quotes: [
      "直博生一般都是成绩较差的",
      "在做实验",
      "傻逼快说"
    ],
    color: "from-emerald-500 to-teal-500",
    icon: <Crown className="w-5 h-5" />,
    desc: "高屋建瓴的视角，对学术圈有着独特的锐评。",
    style: "real"
  },
  {
    id: 5,
    name: "野米",
    title: "野米",
    imgSrc: "./images/18.jpg",
    detailImg: "./images/2.png",
    quotes: [
      "Wpk教你的？",
      "呸，你的意识形态似乎最低",
      "初中班上有谁我全忘了"
    ],
    color: "from-amber-500 to-orange-500",
    icon: <Coffee className="w-5 h-5" />,
    desc: "犀利的言辞，对意识形态有着严格的标准。",
    style: "real"
  },
  {
    id: 6,
    name: "洛杉矶剪辑",
    title: "洛杉矶剪辑",
    imgSrc: "./images/3.jpg",
    detailImg: "./images/4.jpg",
    quotes: [
      "稍息是野密？",
      "消失！",
      null
    ],
    color: "from-red-500 to-orange-600",
    icon: <Camera className="w-5 h-5" />,
    desc: "来自洛杉矶的艺术家，此时无声胜有声。",
    style: "real"
  },
  {
    id: 7,
    name: "院长",
    title: "院长",
    imgSrc: "./images/5.jpg", // 二次元风格
    detailImg: "./images/6.png",
    quotes: [
      "周欣洋也想谈谈这篇文章如何拔高立意",
      "嗷嗷-？卡啊娃安全呢吧哇爱啊啊啊？",
      "去你丫的"
    ],
    color: "from-fuchsia-600 to-pink-600",
    icon: <Star className="w-5 h-5" />,
    desc: "院长的思维跳跃，从学术立意到抽象表达无所不能。",
    style: "anime"
  },
  {
    id: 8,
    name: "全网最尊重刘宇哲",
    title: "全网最尊重刘宇哲",
    imgSrc: "./images/7.jpeg",
    detailImg: "./images/8.jpeg",
    quotes: [
      "港理工请我去我都不去",
      "我今天应该不来，要刷题",
      null
    ],
    color: "from-sky-500 to-blue-600",
    icon: <Heart className="w-5 h-5" />,
    desc: "忠诚与尊重的化身，名字即是信仰。",
    style: "real"
  },
  {
    id: 9,
    name: "钢琴王子",
    title: "钢琴王子",
    imgSrc: "./images/9.jpg",
    detailImg: "./images/10.jpeg",
    quotes: [
      "让我觉得自己很厉害",
      "六班有点水，不太想去六班",
      "其实我要刷我现在应该第一了"
    ],
    color: "from-violet-500 to-purple-500",
    icon: <Music className="w-5 h-5" />,
    desc: "优雅的琴键操控者，沉浸在音乐的世界里。",
    style: "real"
  }
];

const CharacterCard = ({ char, onClick }) => (
  <div 
    onClick={() => onClick(char)}
    className="group relative cursor-pointer transform transition-all duration-500 hover:scale-105 hover:-translate-y-2"
  >
    {/* Glow Effect on Hover */}
    <div className={`absolute -inset-1 bg-gradient-to-r ${char.color} rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-500 group-hover:duration-200`}></div>
    
    <div className="relative h-full bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 flex flex-col items-center shadow-xl overflow-hidden">
      {/* Decorative Background Gradient */}
      <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${char.color}`}></div>
      
      {/* Avatar Container (WeChat Style: Rounded Square) */}
      <div className="relative z-10 w-24 h-24 mb-4 shadow-lg transition-transform duration-500 group-hover:rotate-3">
        <div className={`absolute inset-0 bg-gradient-to-br ${char.color} rounded-2xl opacity-80 blur-sm`}></div>
        <img 
          src={char.imgSrc} 
          alt={char.name}
          className="relative w-full h-full rounded-2xl object-cover border-2 border-white/30 bg-white"
        />
        {/* Status/Icon Badge */}
        <div className="absolute -bottom-2 -right-2 p-1.5 bg-white rounded-full text-gray-800 shadow-md transform group-hover:scale-110 transition-transform">
          {char.icon}
        </div>
      </div>

      <h3 className="text-lg font-bold text-white mb-2 z-10 text-center tracking-wide">{char.title}</h3>
      
      {/* Mini preview of tags or ID */}
      <div className="flex gap-2 z-10">
         <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/5 text-white/50 border border-white/5">
            NO.{char.id}
         </span>
      </div>
    </div>
  </div>
);

const WordCloud = ({ quotes, color }) => {
  // 为每个语录生成固定的大小和位置（基于索引，避免随机重叠）
  const getSizeClass = (index, length) => {
    // 根据语录长度和索引分配大小
    const quoteLength = quotes.filter(q => q && q !== "/")[index]?.length || 0;
    if (quoteLength > 30) return 'text-sm';
    if (quoteLength > 20) return 'text-base';
    if (index % 3 === 0) return 'text-2xl';
    if (index % 3 === 1) return 'text-lg';
    return 'text-xl';
  };

  const getRotation = (index) => {
    const rotations = [-8, -4, 0, 4, 8, 0, -6, 6];
    return rotations[index % rotations.length];
  };

  return (
    <div className="relative w-full min-h-[500px] flex flex-wrap items-center justify-center gap-6 p-8">
      {quotes.filter(q => q && q !== "/").map((quote, idx) => (
        <div
          key={idx}
          className="group relative inline-block animate-fadeIn"
          style={{
            animationDelay: `${idx * 0.1}s`,
            transform: `rotate(${getRotation(idx)}deg)`,
            margin: '8px'
          }}
        >
          <div className={`
            px-4 py-2 rounded-lg
            bg-gradient-to-br ${color} bg-opacity-20
            border border-white/20
            backdrop-blur-sm
            hover:scale-110 hover:rotate-0
            transition-all duration-300
            cursor-default
            ${getSizeClass(idx, quotes.length)}
            font-medium text-white/90 hover:text-white
            shadow-lg hover:shadow-2xl
            whitespace-normal
            max-w-[90%]
          `}>
            "{quote}"
          </div>
        </div>
      ))}
    </div>
  );
};

const DetailView = ({ char, onBack }) => {
  if (!char) return null;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 animate-fadeIn">
      <button 
        onClick={onBack}
        className="fixed top-6 left-6 z-50 flex items-center px-5 py-2.5 bg-black/40 hover:bg-black/60 backdrop-blur-md rounded-full text-white transition-all group border border-white/10"
      >
        <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
        返回列表
      </button>

      <div className="w-full max-w-5xl relative mt-10 md:mt-0">
        {/* Background Decorative Blobs */}
        <div className={`absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br ${char.color} rounded-full blur-[100px] opacity-20 -z-10 animate-pulse`}></div>
        <div className={`absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr ${char.color} rounded-full blur-[100px] opacity-15 -z-10 delay-700 animate-pulse`}></div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row min-h-[600px]">
          
          {/* Left: Photo Section */}
          <div className="md:w-5/12 relative p-10 flex items-center justify-center bg-gradient-to-b from-white/5 to-transparent">
            <div className="relative w-full aspect-[3/4] max-w-sm mx-auto group perspective-1000">
              
              {/* Card Container */}
              <div className="relative w-full h-full transform transition-transform duration-700 hover:rotate-y-12 preserve-3d">
                {/* Image Frame */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 rounded-2xl border border-white/20 p-2 shadow-2xl">
                   <div className="w-full h-full relative rounded-xl overflow-hidden bg-gray-900">
                      <img 
                        src={char.detailImg || char.imgSrc} 
                        alt={char.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                      />
                      {/* Overlay Gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60"></div>
                   </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 flex items-center justify-center shadow-lg transform translate-z-10 group-hover:translate-x-2 transition-transform">
                  <div className={`text-transparent bg-clip-text bg-gradient-to-br ${char.color}`}>
                    {React.cloneElement(char.icon, { className: "w-10 h-10 text-white" })}
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Right: Content Section */}
          <div className="md:w-7/12 p-8 md:p-16 flex flex-col justify-center">
            
            <div className="mb-10">
               <h2 className="text-sm font-bold tracking-[0.2em] text-white/40 uppercase mb-2">Character Profile</h2>
               <h1 className={`text-5xl md:text-6xl font-black text-white mb-6 leading-tight drop-shadow-lg`}>
                 {char.title}
               </h1>
               <p className="text-lg text-white/70 font-light italic border-l-4 border-white/20 pl-4">
                 {char.desc}
               </p>
            </div>

            <div className="space-y-8">
              <h3 className="text-xl font-bold text-white/90 flex items-center gap-3">
                <span className={`p-2 rounded-lg bg-gradient-to-br ${char.color}`}>
                   <Quote className="w-5 h-5 text-white" />
                </span>
                语录时刻
              </h3>
              
              {char.useWordCloud ? (
                <WordCloud quotes={char.quotes} color={char.color} />
              ) : (
                <div className="grid gap-4">
                {char.quotes.map((quote, idx) => (
                   quote && quote !== "/" ? (
                    <div 
                      key={idx}
                      className="group relative bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 rounded-xl p-5 transition-all duration-300"
                    >
                      <div className={`absolute left-0 top-0 bottom-0 w-1 rounded-l-xl bg-gradient-to-b ${char.color} opacity-0 group-hover:opacity-100 transition-opacity`}></div>
                      <p className="text-lg text-gray-200 font-medium">
                        “{quote}”
                      </p>
                    </div>
                  ) : null
                ))}
                {char.quotes.every(q => !q || q === "/") && (
                  <div className="p-6 border border-dashed border-white/10 rounded-xl text-gray-500 italic text-center bg-black/20">
                    该角色暂无收录语录
                  </div>
                )}
              </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [selectedCharacter, setSelectedCharacter] = useState(null);

  return (
    <div className="min-h-screen bg-[#0f172a] text-white font-sans selection:bg-indigo-500 selection:text-white overflow-x-hidden">
      
      {/* Global Background Noise/Texture */}
      <div className="fixed inset-0 z-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
      </div>

      {/* Main Container */}
      <div className="relative z-10">
        {!selectedCharacter ? (
          <div className="container mx-auto px-4 py-16 min-h-screen flex flex-col items-center">
            
            {/* Header */}
            <header className="text-center mb-20 animate-fadeInDown relative">
              <div className="absolute -top-20 -left-20 w-64 h-64 bg-purple-500/20 rounded-full blur-[80px] -z-10"></div>
              <div className="absolute -bottom-10 -right-20 w-64 h-64 bg-blue-500/20 rounded-full blur-[80px] -z-10"></div>
              
              <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight flex flex-col items-center gap-2">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 filter drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]">
                  WEST GROUP
                </span>
                <span className="text-3xl md:text-4xl font-light text-white/90 tracking-[0.5em] ml-4">
                  人物图鉴
                </span>
              </h1>
              <div className="h-1 w-24 bg-gradient-to-r from-transparent via-white/30 to-transparent mx-auto mt-6"></div>
            </header>

            {/* Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 md:gap-10 w-full max-w-5xl px-2 animate-fadeInUp">
              {characters.map((char) => (
                <CharacterCard 
                  key={char.id} 
                  char={char} 
                  onClick={setSelectedCharacter} 
                />
              ))}
            </div>

            {/* Footer */}
            <footer className="mt-24 text-white/20 text-xs uppercase tracking-widest">
              West Group Collection © 2023
            </footer>
          </div>
        ) : (
          <DetailView 
            char={selectedCharacter} 
            onBack={() => setSelectedCharacter(null)} 
          />
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.5s ease-out; }
        .animate-fadeInDown { animation: fadeInDown 0.8s ease-out; }
        .animate-fadeInUp { animation: fadeInUp 0.8s ease-out; }
        .perspective-1000 { perspective: 1000px; }
        .preserve-3d { transform-style: preserve-3d; }
      `}</style>
    </div>
  );
}