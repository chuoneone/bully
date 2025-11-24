import React, { useState, useEffect, useRef } from 'react';
import { Heart, MessageCircle, Send, Bookmark, Home, Search, PlusSquare, ArrowLeft, MoreHorizontal, ShieldAlert, X } from 'lucide-react';

// 模擬的霸凌者數據庫
const bullies = [
  { name: 'anonymous_k', avatar: 'bg-red-500', text: '這麼醜還敢發自拍？笑死人' },
  { name: 'hate_u_99', avatar: 'bg-gray-700', text: '做作女，全班都沒人想理你不知道嗎？' },
  { name: 'truth_teller', avatar: 'bg-purple-600', text: '聽說你偷別人的畫？要不要臉啊' },
  { name: 'classmate_a', avatar: 'bg-blue-400', text: '看到你就反胃🤮' },
  { name: 'just_saying', avatar: 'bg-green-600', text: '拜託轉學好不好，不要污染空氣' },
  { name: 'xx_demon', avatar: 'bg-black', text: '這修圖修到牆壁都歪了吧' },
  { name: 'bad_guy_01', avatar: 'bg-orange-600', text: '這張照片是鬼片嗎？' },
  { name: 'rumor_center', avatar: 'bg-pink-600', text: '聽說你昨天在學校哭喔？好假' },
  { name: 'group_leader', avatar: 'bg-yellow-600', text: '大家都在笑你，你還不知道嗎？' },
];

const backlashMessages = [
  "還敢回嘴？",
  "閉嘴啦，沒人想聽你解釋",
  "笑死，生氣了喔？",
  "你以為你解釋有人會信嗎？",
  "不要再裝可憐了",
  "講話啊，不是很厲害？",
  "好了啦下去領500"
];

// 混合了主角自己的貼文與霸凌者的貼文
const initialPosts = [
  {
    id: 101, // 霸凌貼文
    username: 'class_gossip_001',
    avatar: 'bg-pink-600',
    // 偷拍視角的照片
    imageUrl: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=600&h=600&fit=crop&q=80', 
    likes: 89,
    caption: '某人今天在走廊跌倒的樣子也太好笑了吧 😂 走路都不看路的喔？ @xiaoya_art #每日笑話 #傻眼',
    timestamp: '15分鐘前',
    comments: [
      { user: 'hahaha_boy', text: '笑死，我有看到', isFriend: false },
      { user: 'karen_02', text: '超大聲的砰一聲', isFriend: false },
    ]
  },
  {
    id: 1, // 主角貼文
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
    id: 102, // 霸凌貼文
    username: 'truth_teller_x',
    avatar: 'bg-gray-800',
    // 垃圾桶或混亂的畫面，嘲諷作品
    imageUrl: 'https://images.unsplash.com/photo-1516233758813-a38473278144?w=600&h=600&fit=crop&q=80', 
    likes: 156,
    caption: '這就是所謂的「藝術」？我看跟垃圾沒兩樣吧 🤮 不要再出來丟人現眼了 @xiaoya_art #傷眼 #自以為是',
    timestamp: '3小時前',
    comments: [
      { user: 'art_critic_fake', text: '真的，畫得跟小學生一樣', isFriend: false },
      { user: 'u_suck', text: '憑什麼入選啊？一定有走後門', isFriend: false },
    ]
  },
  {
    id: 2, // 主角貼文
    username: 'xiaoya_art',
    avatar: 'bg-indigo-400',
    imageUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&h=600&fit=crop&q=80',
    likes: 45,
    caption: '練習畫畫，希望大家喜歡 🎨 #drawing #art',
    timestamp: '5小時前',
    comments: [
      { user: 'art_lover', text: '線條很美喔！加油', isFriend: true },
    ]
  },
  {
    id: 103, // 霸凌貼文
    username: 'anti_xiaoya_club',
    avatar: 'bg-red-700',
    // 嘲笑的迷因圖或團體照排擠
    imageUrl: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&h=600&fit=crop&q=80',
    likes: 203,
    caption: '大家聚會都沒揪某人，空氣變得好清新～ ✨ 真的不要再來裝熟了拜託 🙏 @xiaoya_art',
    timestamp: '6小時前',
    comments: [
      { user: 'group_member_1', text: '真的舒服多了', isFriend: false },
      { user: 'group_member_2', text: '以後都這樣約吧', isFriend: false },
    ]
  },
  {
    id: 3, // 主角貼文
    username: 'xiaoya_art',
    avatar: 'bg-indigo-400',
    imageUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&h=600&fit=crop&q=80',
    likes: 8,
    caption: '心情不好的時候就看看天空 ☁️',
    timestamp: '1天前',
    comments: []
  }
];

const initialMessages = [
  {
    id: 1,
    user: 'unknown_user_88',
    avatar: 'bg-red-900',
    lastMessage: '你以為躲起來就沒事了嗎？',
    unread: true,
    history: [
      { sender: 'them', text: '喂' },
      { sender: 'them', text: '看到訊息是不會回喔？' },
      { sender: 'them', text: '你是啞巴嗎？' },
      { sender: 'them', text: '不要以為封鎖我就找不到你' },
      { sender: 'them', text: '明天到學校你就死定了' },
      { sender: 'them', text: '你以為躲起來就沒事了嗎？' },
    ]
  },
  {
    id: 2,
    user: 'class_gossip_group',
    avatar: 'bg-blue-500',
    lastMessage: '她真的以為自己畫畫很好看欸 笑死',
    unread: true,
    history: [
      { sender: 'them', text: '有人把這張截圖傳到隔壁班群組了欸哈哈哈' },
      { sender: 'them', text: '[圖片已傳送]' },
      { sender: 'them', text: '天啊修圖修太大了吧' },
      { sender: 'them', text: '欸她已讀了欸' },
      { sender: 'them', text: '已讀沒差啊，反正全班都知道' },
      { sender: 'them', text: '她真的以為自己畫畫很好看欸 笑死' },
    ]
  }
];

// 初始通知列表
const initialNotifications = [
  {
    id: 'n1',
    type: 'comment',
    user: 'unknown_user_88',
    avatar: 'bg-red-900',
    text: '怎麼還不刪帳號？',
    postImage: initialPosts[1].imageUrl,
    timestamp: '2分鐘前'
  },
  {
    id: 'n2',
    type: 'mention',
    user: 'class_gossip_001',
    avatar: 'bg-pink-600',
    text: '在貼文中標註了你：某人今天在走廊...',
    postImage: initialPosts[0].imageUrl,
    timestamp: '15分鐘前'
  }
];

export default function AntiBullyingApp() {
  const [view, setView] = useState('feed'); // feed, messages, profile, activity, disclaimer
  const [posts, setPosts] = useState(initialPosts);
  const [messages, setMessages] = useState(initialMessages);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [msgNotificationCount, setMsgNotificationCount] = useState(4);
  const [activityNotificationCount, setActivityNotificationCount] = useState(2);
  
  const [showAnxietyModal, setShowAnxietyModal] = useState(false);
  const [anxietyText, setAnxietyText] = useState('');
  const [showDisclaimer, setShowDisclaimer] = useState(true);
  const [activeChat, setActiveChat] = useState(null);
  const [topNotification, setTopNotification] = useState(null);
  const [chatInput, setChatInput] = useState('');
  
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, activeChat]);

  // 模擬持續湧入的負面通知
  useEffect(() => {
    if (showDisclaimer) return;
    const interval = setInterval(() => {
      // 隨機選擇一個貼文來增加惡意留言
      const randomPostIndex = Math.floor(Math.random() * posts.length);
      const targetPost = posts[randomPostIndex];
      const randomBully = bullies[Math.floor(Math.random() * bullies.length)];
      
      setPosts(prevPosts => {
        const newPosts = [...prevPosts];
        newPosts[randomPostIndex].comments.push({
          user: randomBully.name,
          text: randomBully.text,
          isFriend: false
        });
        return newPosts;
      });

      const newNotification = {
        id: Date.now(),
        type: 'comment',
        user: randomBully.name,
        avatar: randomBully.avatar,
        text: `留言：${randomBully.text}`,
        postImage: targetPost.imageUrl,
        timestamp: '剛剛'
      };

      setNotifications(prev => [newNotification, ...prev]);
      setActivityNotificationCount(prev => prev + 1);

    }, 3500);

    return () => clearInterval(interval);
  }, [showDisclaimer, posts]);

  // 頂部推播通知
  useEffect(() => {
    if (showDisclaimer) return;
    const notificationInterval = setInterval(() => {
      const randomBully = bullies[Math.floor(Math.random() * bullies.length)];
      setTopNotification({
        title: `來自 ${randomBully.name} 的訊息`,
        message: randomBully.text,
        appName: 'SocialGram'
      });
      setMsgNotificationCount(prev => prev + 1);
      setTimeout(() => {
        setTopNotification(null);
      }, 4000);
    }, 10000);
    return () => clearInterval(notificationInterval);
  }, [showDisclaimer]);

  const triggerAnxiety = (text) => {
    setAnxietyText(text);
    setShowAnxietyModal(true);
    setTimeout(() => setShowAnxietyModal(false), 2000);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const currentChatId = activeChat;
    const userMessage = chatInput;
    setChatInput('');

    setMessages(prevMessages => {
      return prevMessages.map(msg => {
        if (msg.id === currentChatId) {
          return {
            ...msg,
            history: [...msg.history, { sender: 'me', text: userMessage }]
          };
        }
        return msg;
      });
    });

    setTimeout(() => {
        const randomBacklash1 = backlashMessages[Math.floor(Math.random() * backlashMessages.length)];
        addBullyResponse(currentChatId, randomBacklash1);
        triggerAnxiety("他們根本不聽...訊息越來越多了...");
    }, 800);

    setTimeout(() => {
        const randomBacklash2 = backlashMessages[Math.floor(Math.random() * backlashMessages.length)];
        addBullyResponse(currentChatId, randomBacklash2);
    }, 1600);

    if (Math.random() > 0.7) {
        setTimeout(() => {
            addBullyResponse(currentChatId, "閉嘴");
        }, 2400);
    }
  };

  const addBullyResponse = (chatId, text) => {
    setMessages(prevMessages => {
        return prevMessages.map(msg => {
          if (msg.id === chatId) {
            return {
              ...msg,
              lastMessage: text,
              history: [...msg.history, { sender: 'them', text: text }]
            };
          }
          return msg;
        });
      });
  };

  if (showDisclaimer) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-6 text-center">
        <ShieldAlert size={64} className="mb-4 text-red-500" />
        <h1 className="text-2xl font-bold mb-4">網路霸凌體驗模擬</h1>
        <p className="mb-6 text-gray-300 leading-relaxed">
          本互動介面旨在讓使用者體驗被網路霸凌者的視角。
          <br/><br/>
          <span className="text-red-400 font-bold">警告：</span>
          內容包含模擬的辱罵、恐嚇與人身攻擊訊息。
          <br/>
          動態牆上會出現針對使用者的嘲諷與排擠貼文。
          <br/>
          如果你目前心理狀態不佳，請斟酌使用。
        </p>
        <button 
          onClick={() => setShowDisclaimer(false)}
          className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-full font-bold transition-colors"
        >
          開始體驗
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black flex justify-center">
      <div className="w-full max-w-md bg-white h-screen flex flex-col relative shadow-2xl overflow-hidden">
        
        {/* 頂部推播通知 */}
        {topNotification && (
          <div 
            className="absolute top-4 left-4 right-4 z-50 bg-gray-900/95 backdrop-blur text-white p-3 rounded-xl shadow-2xl cursor-pointer animate-in fade-in slide-in-from-top-4 duration-500 border border-gray-700"
            onClick={() => {setTopNotification(null); triggerAnxiety("不敢看...");}}
          >
            <div className="flex justify-between items-start mb-1">
              <div className="flex items-center gap-1 text-xs text-gray-400">
                <div className="w-4 h-4 bg-gradient-to-tr from-yellow-400 to-purple-600 rounded flex items-center justify-center text-[8px] font-bold text-white">IG</div>
                <span>{topNotification.appName}</span>
                <span>• 現在</span>
              </div>
            </div>
            <div className="font-bold text-sm mb-0.5">{topNotification.title}</div>
            <div className="text-sm text-gray-200 line-clamp-2">{topNotification.message}</div>
          </div>
        )}

        {/* 焦慮獨白彈窗 */}
        {showAnxietyModal && (
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black/80 text-white p-4 rounded-lg z-50 text-center animate-pulse w-3/4 pointer-events-none">
            <p className="font-medium">{anxietyText}</p>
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
                  <span className="absolute -top-1 -right-0.5 bg-red-500 rounded-full w-2.5 h-2.5 border-2 border-white"></span>
                )}
              </div>
              <div 
                className="relative cursor-pointer"
                onClick={() => setView('messages')}
              >
                <MessageCircle size={24} />
                {msgNotificationCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-4 h-4 flex items-center justify-center rounded-full animate-bounce">
                    {msgNotificationCount > 9 ? '9+' : msgNotificationCount}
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
                <div className="px-4 py-3 font-bold text-sm text-gray-800">本週</div>
                {notifications.length === 0 && <div className="text-center text-gray-500 py-10">尚無新動態</div>}
                
                {notifications.map((notif) => (
                  <div key={notif.id} className="flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-3 flex-1 mr-2">
                      <div className={`w-11 h-11 rounded-full flex-shrink-0 ${notif.avatar}`}></div>
                      <div className="text-sm leading-tight">
                        <span className="font-bold mr-1">{notif.user}</span>
                        <span>{notif.text}</span>
                        <div className="text-xs text-gray-400 mt-1">{notif.timestamp}</div>
                      </div>
                    </div>
                    {notif.postImage && (
                      <div className="w-11 h-11 flex-shrink-0">
                        <img src={notif.postImage} alt="post" className="w-full h-full object-cover border border-gray-200" />
                      </div>
                    )}
                  </div>
                ))}
                 <div className="px-4 py-3 font-bold text-sm text-gray-800 mt-2">上個月</div>
                <div className="flex items-center justify-between px-4 py-3 opacity-60">
                    <div className="flex items-center gap-3 flex-1 mr-2">
                      <div className="w-11 h-11 rounded-full bg-gray-300 flex-shrink-0"></div>
                      <div className="text-sm leading-tight">
                        <span className="font-bold mr-1">old_friend_1</span>
                        <span>開始追蹤你。</span>
                        <div className="text-xs text-gray-400 mt-1">4週前</div>
                      </div>
                    </div>
                    <button className="bg-gray-200 text-black text-xs font-bold px-4 py-1.5 rounded-lg">追蹤</button>
                </div>
              </div>
            </div>
          )}

          {/* 2. 私訊詳細頁面 */}
          {activeChat !== null && (
             <div className="h-full flex flex-col bg-white">
                <div className="p-4 border-b flex items-center gap-3 sticky top-0 bg-white z-10 shadow-sm">
                   <ArrowLeft className="cursor-pointer" onClick={() => setActiveChat(null)} />
                   <div className={`w-8 h-8 rounded-full ${messages.find(m => m.id === activeChat).avatar}`}></div>
                   <div className="font-bold">{messages.find(m => m.id === activeChat).user}</div>
                   <MoreHorizontal className="ml-auto text-gray-400" />
                </div>
                <div className="flex-1 p-4 overflow-y-auto space-y-2 bg-white">
                  <div className="text-center text-gray-400 text-xs my-4">今天 10:23</div>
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
                    <span className="text-gray-500 text-sm font-bold">要求</span>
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
                          <span className="text-gray-400 font-normal">· 5分鐘</span>
                        </div>
                      </div>
                      {msg.unread && <div className="w-2.5 h-2.5 bg-blue-500 rounded-full"></div>}
                   </div>
                 ))}
                 <div className="mt-8 p-4 bg-gray-50 rounded-lg mx-2">
                   <div className="flex items-center gap-2 text-gray-600 font-bold mb-2 text-sm">
                     <ShieldAlert size={16} />
                     隱藏的訊息 (99+)
                   </div>
                 </div>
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
                    {/* 如果不是自己的貼文，顯示地點或狀態來增加真實感 */}
                    {post.username !== 'xiaoya_art' && <span className="text-xs text-gray-500">Suggested for you</span>}
                  </div>
                </div>
                <MoreHorizontal size={20} className="cursor-pointer" onClick={() => triggerAnxiety(post.username === 'xiaoya_art' ? "連封鎖按鈕都不敢按..." : "不想看到這個...但它一直出現...")} />
              </div>
              <div className="w-full aspect-square bg-gray-100">
                <img src={post.imageUrl} alt="Post" className="w-full h-full object-cover" loading="lazy"/>
              </div>
              <div className="p-3">
                <div className="flex justify-between mb-2">
                  <div className="flex gap-4">
                    <Heart size={24} className="cursor-pointer hover:text-gray-500" onClick={() => {setView('activity'); setActivityNotificationCount(0);}}/>
                    <MessageCircle size={24} className="cursor-pointer hover:text-gray-500" onClick={() => triggerAnxiety("不想看留言...")}/>
                    <Send size={24} className="cursor-pointer hover:text-gray-500" />
                  </div>
                  <Bookmark size={24} />
                </div>
                <div className="font-bold text-sm mb-1">{post.likes} 個讚</div>
                <div className="text-sm mb-2">
                  <span className="font-bold mr-2">{post.username}</span>
                  {/* 解析 caption 中的 @tag，簡單處理樣式 */}
                  {post.caption.split(' ').map((word, i) => (
                    <span key={i} className={word.startsWith('@') || word.startsWith('#') ? 'text-blue-900' : ''}>{word} </span>
                  ))}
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
             onClick={() => setShowDisclaimer(true)}
             className="bg-gray-800 text-white text-xs px-3 py-1 rounded-full opacity-70 hover:opacity-100 flex items-center gap-1 shadow-lg"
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