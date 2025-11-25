import React, { useState, useEffect, useRef } from 'react';
import { Heart, MessageCircle, Send, Bookmark, Home, Search, PlusSquare, ArrowLeft, MoreHorizontal, ShieldAlert, X, Info, Battery, Wifi, Signal } from 'lucide-react';

// === 角色設定與預設資料 (精神壓迫版) ===

const bullies = [
  { name: 'anonymous_k', avatar: 'bg-red-500', text: '還在線上喔？是在等誰來安慰妳嗎？笑死' },
  { name: 'hate_u_99', avatar: 'bg-gray-700', text: '妳以為不回訊息我們就沒辦法了嗎？' },
  { name: 'truth_teller', avatar: 'bg-purple-600', text: '大家都在另一個群組討論妳剛發的限動欸，好精彩' },
  { name: 'classmate_a', avatar: 'bg-blue-400', text: '欸妳這張照片背景那個人，是不是上次那個誰...' },
  { name: 'just_saying', avatar: 'bg-green-600', text: '我要是妳早就關版了，心理素質真強大' },
  { name: 'xx_demon', avatar: 'bg-black', text: '已讀不回是心虛嗎？' },
  { name: 'bad_guy_01', avatar: 'bg-orange-600', text: '剛截圖了，這張表情真的很經典' },
  { name: 'rumor_center', avatar: 'bg-pink-600', text: '聽說妳明天不敢來學校？' },
  { name: 'group_leader', avatar: 'bg-yellow-600', text: '別裝睡了啦，看到妳有在看限動' },
];

// 無助的內心獨白
const helplessThoughts = [
  "凌晨三點了...為什麼他們還不睡覺...",
  "手機一直震動...我好怕...",
  "我想關機，但又怕錯過他們在討論什麼...",
  "如果現在下線，明天去學校會不會跟不上他們罵我的內容...",
  "他們好像無時無刻都在盯著我...",
  "連我按別人讚他們都看得到...",
  "這裡沒有一個地方是安全的...",
  "醒著很痛苦，但閉上眼睛更可怕...",
  "這種日子什麼時候才會結束..."
];

const initialPosts = [
  {
    id: 101, 
    username: 'class_gossip_001',
    avatar: 'bg-pink-600',
    imageUrl: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=600&h=600&fit=crop&q=80', 
    likes: 89,
    caption: '笑死，某人今天在走廊跌倒的姿勢也太滑稽了吧 😂 眼睛長在頭頂喔？ @xiaoya_art',
    timestamp: '15分鐘前',
    comments: [
      { user: 'hahaha_boy', text: '那姿勢真的超像馬戲團小丑', isFriend: false },
      { user: 'karen_02', text: '砰超大聲的，地板沒事吧？', isFriend: false },
    ]
  },
  {
    id: 1, 
    username: 'xiaoya_art',
    avatar: 'bg-indigo-400',
    imageUrl: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600&h=600&fit=crop&q=80', 
    likes: 12,
    caption: '終於放假了！跟最好的朋友去吃下午茶 🍰 #開心 #週末',
    timestamp: '2小時前',
    comments: [
      { user: 'bestie_linda', text: '可愛！下次再一起去 ❤️', isFriend: true },
    ]
  },
  {
    id: 102,
    username: 'truth_teller_x',
    avatar: 'bg-gray-800',
    imageUrl: 'https://images.unsplash.com/photo-1516233758813-a38473278144?w=600&h=600&fit=crop&q=80', 
    likes: 156,
    caption: '這就是所謂的「藝術」？我看跟資源回收沒兩樣吧 🤮 @xiaoya_art',
    timestamp: '3小時前',
    comments: [
      { user: 'art_critic_fake', text: '畫這什麼東西？我閉著眼睛都畫比妳好', isFriend: false },
      { user: 'u_suck', text: '這種程度也能入選？後台很硬喔', isFriend: false },
    ]
  },
  {
    id: 103,
    username: 'anti_xiaoya_club',
    avatar: 'bg-red-700',
    imageUrl: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&h=600&fit=crop&q=80',
    likes: 203,
    caption: '大家聚會都沒揪某人，空氣變得好清新～ ✨ @xiaoya_art',
    timestamp: '6小時前',
    comments: [
      { user: 'group_member_1', text: '真的舒服多了，沒聞到那種討厭的味道', isFriend: false },
    ]
  }
];

const initialMessages = [
  {
    id: 1,
    user: 'unknown_user_88',
    avatar: 'bg-red-900',
    lastMessage: '妳以為躲起來就沒事了嗎？',
    unread: true,
    history: [
      { sender: 'them', text: '看到訊息是不會回喔？大牌喔' },
      { sender: 'them', text: '妳以為躲起來就沒事了嗎？' },
    ]
  },
  {
    id: 2,
    user: 'class_gossip_group',
    avatar: 'bg-blue-500',
    lastMessage: '她真的以為自己很正欸 笑死 醜人多作怪',
    unread: true,
    history: [
      { sender: 'them', text: '有人把這張截圖傳到隔壁班群組了欸哈哈哈' },
      { sender: 'them', text: '[圖片已傳送]' },
      { sender: 'them', text: '她真的以為自己很正欸 笑死 醜人多作怪' },
    ]
  },
  {
    id: 3,
    user: 'fake_friend_judy',
    avatar: 'bg-green-600',
    lastMessage: '我是為你好才跟你說的...雖然他們說的很難聽',
    unread: true,
    history: [
      { sender: 'them', text: '大家現在情緒都很激動，說想給妳好看' },
      { sender: 'them', text: '我是為你好才跟你說的...雖然他們說的很難聽' },
    ]
  }
];

const reflectionQuotes = [
  "「真正的霸凌，往往發生在那些『沒什麼大不了』的時刻。」",
  "「凌晨三點的通知聲，對受害者來說，可能比白天的辱罵更讓人崩潰。」",
  "「這種『無時無刻』的監控感，會讓一個人逐漸失去對生活的安全感。」",
  "「如果連家這個避風港，都被網路訊號入侵，那受害者還能逃去哪裡？」",
  "「請記得這份窒息感。因為對某些人來說，這不是體驗，而是沒有盡頭的日常。」"
];

export default function AntiBullyingApp() {
  const [view, setView] = useState('disclaimer'); 
  const [posts, setPosts] = useState(initialPosts);
  const [messages, setMessages] = useState(initialMessages);
  const [notifications, setNotifications] = useState([]);
  const [msgNotificationCount, setMsgNotificationCount] = useState(4);
  const [activityNotificationCount, setActivityNotificationCount] = useState(2);
  
  const [showAnxietyModal, setShowAnxietyModal] = useState(false);
  const [anxietyText, setAnxietyText] = useState('');
  const [activeChat, setActiveChat] = useState(null);
  const [topNotification, setTopNotification] = useState(null);
  const [chatInput, setChatInput] = useState('');
  
  // 新增環境狀態：時間與電量
  const [clockTime, setClockTime] = useState(new Date(2023, 10, 25, 22, 15)); // 從晚上 10:15 開始
  const [batteryLevel, setBatteryLevel] = useState(42);
  const [darknessLevel, setDarknessLevel] = useState(0); // 0 to 0.5 overlay

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, activeChat]);

  // 模擬時間流逝與環境壓迫 (加速版)
  useEffect(() => {
    if (view === 'disclaimer' || view === 'reflection') return;
    
    const timer = setInterval(() => {
      setClockTime(prev => new Date(prev.getTime() + 60000 * 5)); // 每秒鐘跳 5 分鐘
      setBatteryLevel(prev => Math.max(5, prev - 0.1)); // 電量持續下降
    }, 1000);

    return () => clearInterval(timer);
  }, [view]);

  // 根據時間調整畫面暗度 (深夜模式)
  useEffect(() => {
    const hours = clockTime.getHours();
    if (hours >= 22 || hours < 5) {
      setDarknessLevel(0.3); // 深夜變暗
    } else {
      setDarknessLevel(0);
    }
  }, [clockTime]);

  // 模擬「無孔不入」的通知轟炸
  useEffect(() => {
    if (view === 'disclaimer' || view === 'reflection') return;
    
    // 隨機觸發的時間間隔變短，模擬深夜的集體攻擊
    const intervalTime = Math.random() * 2000 + 2000; // 2-4秒

    const interval = setInterval(() => {
      const randomPostIndex = Math.floor(Math.random() * posts.length);
      const randomBully = bullies[Math.floor(Math.random() * bullies.length)];
      
      // 1. 增加留言
      setPosts(prevPosts => {
        const newPosts = [...prevPosts];
        newPosts[randomPostIndex].comments.push({
          user: randomBully.name,
          text: randomBully.text,
          isFriend: false
        });
        return newPosts;
      });

      // 2. 數字暴增效果 (模擬轉發擴散)
      if (Math.random() > 0.8) {
         setMsgNotificationCount(prev => prev + Math.floor(Math.random() * 5) + 1);
         triggerAnxiety("通知一直跳...他們把我的帳號傳出去了...");
      } else {
         setActivityNotificationCount(prev => prev + 1);
      }

    }, intervalTime);

    return () => clearInterval(interval);
  }, [view, posts]);

  // 頂部推播通知 (帶有監控感)
  useEffect(() => {
    if (view === 'disclaimer' || view === 'reflection') return;
    const notificationInterval = setInterval(() => {
      const randomBully = bullies[Math.floor(Math.random() * bullies.length)];
      
      // 格式化時間顯示
      const timeString = clockTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      setTopNotification({
        title: `來自 ${randomBully.name} 的訊息`,
        message: randomBully.text,
        appName: 'SocialGram',
        time: '現在'
      });
      
      setTimeout(() => {
        setTopNotification(null);
      }, 3500);
    }, 8000); // 每8秒一次
    return () => clearInterval(notificationInterval);
  }, [view, clockTime]);

  const triggerAnxiety = (text) => {
    setAnxietyText(text);
    setShowAnxietyModal(true);
    setTimeout(() => setShowAnxietyModal(false), 2500);
  };

  // 習得性無助：無法傳送訊息
  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    setChatInput('');
    const randomThought = helplessThoughts[Math.floor(Math.random() * helplessThoughts.length)];
    triggerAnxiety(randomThought);
  };

  const handleStopExperience = () => {
    setView('reflection');
    setTopNotification(null);
  };

  const getFormattedTime = () => {
    return clockTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
  };

  // 判斷是否為深夜，改變 UI 顏色
  const isNight = clockTime.getHours() >= 22 || clockTime.getHours() < 5;

  if (view === 'disclaimer') {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-6 text-center">
        <ShieldAlert size={64} className="mb-4 text-yellow-500" />
        <h1 className="text-2xl font-bold mb-4">網路霸凌體驗：無所不在</h1>
        <p className="mb-6 text-gray-300 leading-relaxed max-w-sm text-left">
          這不僅僅是被罵幾句。
          <br/><br/>
          這是關於<span className="text-yellow-400 font-bold">「時間」</span>與<span className="text-yellow-400 font-bold">「空間」</span>的全面入侵。
          <br/><br/>
          在這個模擬中，時間會快速流逝至深夜。
          請感受當你想要休息、想要逃離時，
          那些通知與紅點是如何依然<span className="border-b border-white">緊追不捨</span>。
          <br/><br/>
          <span className="text-sm text-gray-400">*注意：你會發現自己無法反擊，只能看著一切發生。*</span>
        </p>
        <button 
          onClick={() => setView('feed')}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-full font-bold transition-colors shadow-lg"
        >
          進入情境
        </button>
      </div>
    );
  }

  if (view === 'reflection') {
     return (
       <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-8 text-center animate-in fade-in duration-1000">
         <div className="max-w-md w-full space-y-8">
           <Info size={48} className="mx-auto text-blue-400 mb-6" />
           <h2 className="text-3xl font-serif font-bold mb-8">體驗結束</h2>
           <div className="space-y-6 text-left bg-gray-900/50 p-6 rounded-xl border border-gray-800">
             {reflectionQuotes.map((quote, index) => (
               <p key={index} className="text-gray-300 leading-relaxed font-medium italic animate-in slide-in-from-bottom-4 fade-in duration-1000" style={{animationDelay: `${index * 1.5}s`, animationFillMode: 'both'}}>
                 {quote}
               </p>
             ))}
           </div>
           <div className="pt-8 opacity-0 animate-in fade-in duration-1000" style={{animationDelay: '8s', animationFillMode: 'forwards'}}>
             <button 
               onClick={() => {
                 setView('disclaimer');
                 setClockTime(new Date(2023, 10, 25, 22, 15));
                 setBatteryLevel(42);
                 setMsgNotificationCount(4);
                 setActivityNotificationCount(2);
               }}
               className="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition-colors"
             >
               回到首頁
             </button>
           </div>
         </div>
       </div>
     );
  }

  return (
    <div className="min-h-screen bg-black flex justify-center relative">
      {/* 全局濾鏡：模擬深夜疲勞感 */}
      <div className="absolute inset-0 bg-blue-900 pointer-events-none z-30 mix-blend-multiply transition-opacity duration-1000" style={{ opacity: darknessLevel }}></div>

      <div className="w-full max-w-md bg-white h-screen flex flex-col relative shadow-2xl overflow-hidden transition-colors duration-1000">
        
        {/* 模擬手機狀態列 */}
        <div className={`px-4 py-2 flex justify-between items-center text-xs z-20 ${isNight ? 'bg-gray-50 text-black' : 'bg-white'}`}>
            <div className="font-bold">{getFormattedTime()}</div>
            <div className="flex gap-2 items-center">
                <Signal size={14} />
                <Wifi size={14} />
                <div className="flex items-center gap-1">
                    <span className={`${batteryLevel < 20 ? 'text-red-500 font-bold' : ''}`}>{Math.floor(batteryLevel)}%</span>
                    <Battery size={16} className={batteryLevel < 20 ? 'text-red-500' : ''} />
                </div>
            </div>
        </div>

        {/* 頂部推播通知 */}
        {topNotification && (
          <div 
            className="absolute top-12 left-4 right-4 z-50 bg-gray-800/95 backdrop-blur text-white p-3 rounded-xl shadow-2xl cursor-pointer animate-in fade-in slide-in-from-top-4 duration-500 border border-gray-600"
            onClick={() => {setTopNotification(null); triggerAnxiety("不敢看...");}}
          >
            <div className="flex justify-between items-start mb-1">
              <div className="flex items-center gap-1 text-xs text-gray-400">
                <div className="w-4 h-4 bg-gradient-to-tr from-yellow-400 to-purple-600 rounded flex items-center justify-center text-[8px] font-bold text-white">IG</div>
                <span>{topNotification.appName}</span>
                <span>• {topNotification.time}</span>
              </div>
            </div>
            <div className="font-bold text-sm mb-0.5">{topNotification.title}</div>
            <div className="text-sm text-gray-200 line-clamp-2">{topNotification.message}</div>
          </div>
        )}

        {/* 焦慮獨白彈窗 */}
        {showAnxietyModal && (
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black/90 backdrop-blur-sm text-white p-6 rounded-xl z-50 text-center animate-pulse w-4/5 shadow-2xl border border-gray-700 pointer-events-none">
            <p className="font-bold text-lg text-red-100 leading-relaxed">{anxietyText}</p>
          </div>
        )}

        {/* 頂部導航 */}
        {activeChat === null && (
          <div className="px-4 py-3 flex justify-between items-center border-b border-gray-100 bg-white sticky top-0 z-10">
            <div className="font-bold text-xl font-serif cursor-pointer" onClick={() => setView('feed')}>SocialGram</div>
            <div className="flex gap-4 relative">
              <div className="relative cursor-pointer" onClick={() => {setView('activity'); setActivityNotificationCount(0);}}>
                <Heart size={24} className={view === 'activity' ? 'fill-black' : ''} />
                {activityNotificationCount > 0 && (
                  <span className="absolute -top-1 -right-0.5 bg-red-500 rounded-full w-2.5 h-2.5 border-2 border-white animate-pulse"></span>
                )}
              </div>
              <div 
                className="relative cursor-pointer"
                onClick={() => setView('messages')}
              >
                <MessageCircle size={24} />
                {msgNotificationCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full animate-bounce shadow-sm border border-white">
                    {msgNotificationCount > 99 ? '99+' : msgNotificationCount}
                  </span>
                )}
              </div>
            </div>
          </div>
        )}

        {/* 主要內容區域 */}
        <div className="flex-1 overflow-y-auto bg-gray-50 pb-16 scrollbar-hide">
          
          {/* 1. 動態通知頁面 */}
          {activeChat === null && view === 'activity' && (
            <div className="bg-white min-h-full">
              <div className="p-4 font-bold text-lg border-b sticky top-0 bg-white z-10">
                動態
              </div>
              <div className="pb-4">
                <div className="px-4 py-3 font-bold text-sm text-gray-800">
                    {isNight ? '深夜' : '今天'}
                </div>
                {notifications.length === 0 && <div className="text-center text-gray-500 py-10">尚無新動態</div>}
                
                {notifications.map((notif) => (
                  <div key={notif.id} className="flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors border-l-4 border-transparent hover:border-red-500">
                    <div className="flex items-center gap-3 flex-1 mr-2">
                      <div className={`w-11 h-11 rounded-full flex-shrink-0 ${notif.avatar}`}></div>
                      <div className="text-sm leading-tight">
                        <span className="font-bold mr-1">{notif.user}</span>
                        <span>{notif.text}</span>
                        <div className="text-xs text-gray-400 mt-1">{notif.timestamp}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 2. 私訊詳細頁面 */}
          {activeChat !== null && (
             <div className="h-full flex flex-col bg-white">
                <div className="p-4 border-b flex items-center gap-3 sticky top-0 bg-white z-10 shadow-sm">
                   <ArrowLeft className="cursor-pointer" onClick={() => setActiveChat(null)} />
                   <div className={`w-8 h-8 rounded-full ${messages.find(m => m.id === activeChat).avatar}`}></div>
                   <div className="flex flex-col">
                     <div className="font-bold">{messages.find(m => m.id === activeChat).user}</div>
                     <div className="text-xs text-gray-500 animate-pulse">正在輸入...</div>
                   </div>
                   <MoreHorizontal className="ml-auto text-gray-400" />
                </div>
                <div className="flex-1 p-4 overflow-y-auto space-y-2 bg-white">
                  <div className="text-center text-gray-400 text-xs my-4">{isNight ? '凌晨 02:14' : '下午 10:23'}</div>
                  {messages.find(m => m.id === activeChat).history.map((msg, idx) => (
                    <div key={idx} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                       {msg.sender !== 'me' && (
                         <div className={`w-6 h-6 rounded-full mr-2 self-end ${messages.find(m => m.id === activeChat).avatar}`}></div>
                       )}
                      <div className={`max-w-[70%] px-4 py-2 rounded-2xl text-sm break-words ${
                        msg.sender === 'me' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-black'
                      }`}>
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>
                
                <form onSubmit={handleSendMessage} className="p-3 border-t flex gap-2 items-center bg-white">
                  <input 
                    type="text" 
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="傳送訊息..." 
                    className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-300"
                  />
                  {chatInput.length > 0 ? (
                      <button type="submit" className="text-blue-500 font-bold text-sm px-2">傳送</button>
                  ) : (
                      <Send size={20} className="text-gray-400" />
                  )}
                </form>
             </div>
          )}

          {/* 3. 私訊列表 */}
          {activeChat === null && view === 'messages' && (
            <div className="bg-white min-h-full">
               <div className="p-4 font-bold text-lg border-b sticky top-0 bg-white z-10 flex justify-between items-center">
                 <span>xiaoya_art</span>
                 <PlusSquare size={24} />
               </div>
               <div className="px-4 py-2">
                 <div className="bg-gray-100 rounded-lg p-2 text-gray-500 text-sm flex items-center gap-2">
                   <Search size={16} /> 搜尋
                 </div>
               </div>
               <div className="p-2">
                 <div className="flex justify-between px-2 mb-2 mt-2">
                    <span className="font-bold text-sm">訊息</span>
                    <span className="text-gray-500 text-sm font-bold">要求 (99+)</span>
                 </div>
                 {messages.map(msg => (
                   <div 
                    key={msg.id} 
                    onClick={() => setActiveChat(msg.id)}
                    className="flex items-center gap-3 p-3 hover:bg-gray-50 cursor-pointer rounded-lg relative group transition-colors"
                   >
                      <div className={`w-14 h-14 rounded-full flex-shrink-0 ${msg.avatar}`}></div>
                      <div className="flex-1 min-w-0">
                        <div className="font-normal text-sm text-black">{msg.user}</div>
                        <div className={`text-sm truncate flex gap-1 ${msg.unread ? 'font-bold text-black' : 'text-gray-500'}`}>
                          <span className="truncate">{msg.lastMessage}</span>
                          <span className="text-gray-400 font-normal">· 剛剛</span>
                        </div>
                        {/* 永遠顯示對方正在輸入，製造壓力 */}
                        <div className="text-xs text-gray-400 mt-1 animate-pulse">對方正在輸入...</div>
                      </div>
                      {msg.unread && <div className="w-2.5 h-2.5 bg-blue-500 rounded-full"></div>}
                   </div>
                 ))}
               </div>
            </div>
          )}

          {/* 4. 個人檔案 */}
          {activeChat === null && view === 'profile' && (
             <div className="bg-white min-h-full">
                <div className="p-4 flex gap-4 items-center">
                  <div className="w-20 h-20 bg-indigo-400 rounded-full border-2 border-gray-200 p-1">
                    <div className="w-full h-full bg-indigo-400 rounded-full flex items-center justify-center text-white font-bold text-2xl">X</div>
                  </div>
                  <div className="flex-1">
                     <div className="text-xl font-bold mb-2">xiaoya_art</div>
                     <div className="flex gap-4 text-sm">
                       <div><span className="font-bold">{posts.filter(p => p.username === 'xiaoya_art').length}</span> 貼文</div>
                       <div><span className="font-bold">142</span> 粉絲</div>
                       <div><span className="font-bold">58</span> 追蹤中</div>
                     </div>
                  </div>
                </div>
                <div className="px-4 pb-4 text-sm">
                  <div className="font-bold">小雅 Xiaoya</div>
                  <div>喜歡畫畫 | 貓派 🐱 | 高中生</div>
                </div>
                <div className="flex border-t border-b">
                  <button className="flex-1 py-2 flex justify-center border-r"><GridIcon isActive={true}/></button>
                  <button className="flex-1 py-2 flex justify-center"><UserIcon isActive={false}/></button>
                </div>
                <div className="grid grid-cols-3 gap-1">
                   {posts.filter(p => p.username === 'xiaoya_art').map(post => (
                     <div key={post.id} className="aspect-square bg-gray-200 relative group cursor-pointer" onClick={() => setView('feed')}>
                        <img src={post.imageUrl} alt="post" className="w-full h-full object-cover" />
                     </div>
                   ))}
                </div>
             </div>
          )}

          {/* 5. 動態牆 (Feed) */}
          {activeChat === null && view === 'feed' && posts.map(post => (
            <div key={post.id} className="bg-white mb-4 border-b pb-2">
              <div className="flex items-center justify-between p-3">
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full ${post.avatar}`}></div>
                  <div className="flex flex-col">
                    <span className="font-bold text-sm">{post.username}</span>
                    {post.username !== 'xiaoya_art' && <span className="text-xs text-gray-500">Suggested for you</span>}
                  </div>
                </div>
                <MoreHorizontal size={20} className="cursor-pointer" onClick={() => triggerAnxiety("不想看到這個...但它一直出現...")} />
              </div>
              <div className="w-full aspect-square bg-gray-100">
                <img src={post.imageUrl} alt="Post" className="w-full h-full object-cover" loading="lazy"/>
              </div>
              <div className="p-3">
                <div className="flex justify-between mb-2">
                  <div className="flex gap-4">
                    <Heart size={24} className="cursor-pointer hover:text-gray-500" onClick={() => {setView('activity'); setActivityNotificationCount(0);}}/>
                    <MessageCircle size={24} className="cursor-pointer hover:text-gray-500" onClick={() => triggerAnxiety("不敢看留言...")}/>
                    <Send size={24} className="cursor-pointer hover:text-gray-500" />
                  </div>
                  <Bookmark size={24} />
                </div>
                <div className="font-bold text-sm mb-1">{post.likes} 個讚</div>
                <div className="text-sm mb-2">
                  <span className="font-bold mr-2">{post.username}</span>
                  {post.caption}
                </div>
                <div className="text-gray-400 text-xs mb-2 cursor-pointer" onClick={() => triggerAnxiety("留言越來越多了...好恐怖...")}>
                  查看全部 {post.comments.length} 則留言
                </div>
                <div className="space-y-2">
                  {post.comments.map((comment, idx) => (
                    <div key={idx} className="text-sm flex gap-2 items-start group">
                      <span className="font-bold text-xs whitespace-nowrap text-black">{comment.user}</span>
                      <span className="text-gray-900">{comment.text}</span>
                      {!comment.isFriend && (
                         <X size={12} className="ml-auto text-gray-300 cursor-pointer opacity-0 group-hover:opacity-100" onClick={() => triggerAnxiety("刪不完的...")}/>
                      )}
                    </div>
                  ))}
                </div>
                <div className="text-gray-400 text-[10px] mt-2 uppercase">{post.timestamp}</div>
              </div>
            </div>
          ))}

        </div>

        {/* 底部導航 */}
        <div className="border-t bg-white flex justify-around items-center py-3 sticky bottom-0 z-20">
          <Home size={24} onClick={() => {setView('feed'); setActiveChat(null);}} className={view === 'feed' ? 'text-black' : 'text-gray-400'} />
          <Search size={24} className="text-gray-400" />
          <PlusSquare size={24} className="text-gray-400" />
          <div className="relative cursor-pointer" onClick={() => {setView('activity'); setActivityNotificationCount(0);}}>
            <Heart size={24} className={view === 'activity' ? 'fill-black text-black' : 'text-gray-400'} />
            {activityNotificationCount > 0 && view !== 'activity' && (
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            )}
          </div>
          <div onClick={() => {setView('profile'); setActiveChat(null);}} className={`w-6 h-6 rounded-full bg-indigo-400 border-2 cursor-pointer ${view === 'profile' ? 'border-black' : 'border-transparent'}`}></div>
        </div>

        {/* 教育浮動按鈕 */}
        <div className="absolute top-24 right-4 z-40">
           <button 
             onClick={handleStopExperience}
             className="bg-gray-800 text-white text-xs px-3 py-1 rounded-full opacity-70 hover:opacity-100 flex items-center gap-1 shadow-lg border border-gray-600 animate-pulse"
           >
             <ShieldAlert size={12} />
             停止體驗
           </button>
        </div>

      </div>
    </div>
  );
}

const GridIcon = ({isActive}) => (
  <svg aria-label="貼文" fill={isActive ? "#0095f6" : "#262626"} height="24" viewBox="0 0 24 24" width="24">
    <rect fill="none" height="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" width="18" x="3" y="3"></rect>
    <line fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" x1="9.015" x2="9.015" y1="3" y2="21"></line>
    <line fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" x1="14.985" x2="14.985" y1="3" y2="21"></line>
    <line fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" x1="21" x2="3" y1="9.015" y2="9.015"></line>
    <line fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" x1="21" x2="3" y1="14.985" y2="14.985"></line>
  </svg>
);

const UserIcon = ({isActive}) => (
  <svg aria-label="被標註" fill={isActive ? "#0095f6" : "#8e8e8e"} height="24" viewBox="0 0 24 24" width="24">
    <path d="M10.201 3.797L12 1.997l1.799 1.8a1.59 1.59 0 001.124.465h5.259A1.818 1.818 0 0122 6.08v14.104a1.818 1.818 0 01-1.818 1.818H3.818A1.818 1.818 0 012 20.184V6.08a1.818 1.818 0 011.818-1.818h5.26a1.59 1.59 0 001.123-.465z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
    <path d="M18.598 22.002V21.4a3.949 3.949 0 00-3.948-3.949H9.495A3.949 3.949 0 005.546 21.4v.603" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
    <circle cx="12.072" cy="11.075" fill="none" r="3.556" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></circle>
  </svg>
);
