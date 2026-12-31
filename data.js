import {COURSE_PHRASES, COURSE_GRAMMAR} from './course-language.js?v=language-1';
// Independently prepared study notes, not an official New Concept English word list.
// Keep these IDs stable. User edits and progress are linked to IDs, not English text.
const photoOne = `
awful|ˈɔːfəl|形容词|糟糕的；令人不快的|The weather is awful today.|今天的天气很糟糕。
pleasantly|ˈplezəntli|副词|愉快地；友好地|She smiled pleasantly.|她友好地笑了。
phrase book|ˈfreɪz bʊk|名词|短语手册；会话手册|I keep a phrase book in my bag.|我的包里放着一本会话手册。
greet|ɡriːt|动词|问候；迎接|We greet our neighbours every morning.|我们每天早上向邻居问好。
appointment|əˈpɔɪntmənt|名词|预约；约会|I have an appointment at ten.|我十点有一个预约。
urgent|ˈɜːdʒənt|形容词|紧急的|This is an urgent message.|这是一条紧急消息。
newsagent|ˈnjuːzeɪdʒənt|名词|报刊经销商；报刊店店主|The newsagent sells magazines.|这位报刊店店主卖杂志。
chemist|ˈkemɪst|名词|药剂师；化学家|Ask the chemist for help.|请向药剂师寻求帮助。
bath|bɑːθ|名词|洗澡；浴缸|I like a warm bath.|我喜欢洗个温水澡。
roast|rəʊst|动词／形容词|烤；烤制的|We have roast chicken for dinner.|我们晚餐吃烤鸡。
ever|ˈevə|副词|曾经；在任何时候|Have you ever been to London?|你曾经去过伦敦吗？
attendant|əˈtendənt|名词|服务员；接待员|The attendant showed us the way.|服务员给我们指了路。
garage|ˈɡærɑːʒ|名词|车库；汽车修理厂|The car is in the garage.|汽车在车库里。
plenty|ˈplenti|代词／名词|大量；充足|We have plenty of time.|我们有充足的时间。
porter|ˈpɔːtə|名词|行李员；搬运工|The porter carried my bag.|行李员帮我提了包。|原笔记旁注似为“乘务员”；这里按常见词义整理为“行李员、搬运工”。
describe|dɪˈskraɪb|动词|描述|Can you describe your bag?|你能描述一下你的包吗？
slip|slɪp|动词|滑倒；滑落|Be careful not to slip.|小心别滑倒。
association|əˌsəʊsiˈeɪʃən|名词|协会；联系|She joined a local association.|她加入了一个当地协会。
fail|feɪl|动词|失败；未通过考试|I do not want to fail the test.|我不想这次考试不及格。
clever|ˈklevə|形容词|聪明的|That is a clever idea.|那是个聪明的主意。
stale|steɪl|形容词|不新鲜的|This bread is stale.|这面包不新鲜了。
spell|spel|动词|拼写|How do you spell your name?|你的名字怎么拼？
intelligent|ɪnˈtelɪdʒənt|形容词|聪明的；有才智的|She is an intelligent student.|她是个聪明的学生。
dictionary|ˈdɪkʃənəri|名词|词典|Look it up in a dictionary.|在词典里查一下它。
correct|kəˈrekt|动词／形容词|改正；正确的|Please correct this sentence.|请改正这个句子。
pity|ˈpɪti|名词|遗憾；同情|What a pity!|真遗憾！
instead|ɪnˈsted|副词|代替；反而|Let us walk instead.|我们改为步行吧。
afford|əˈfɔːd|动词|负担得起|I cannot afford a new car.|我买不起一辆新车。
deposit|dɪˈpɒzɪt|名词／动词|订金；存款；存放|We paid a small deposit.|我们付了一小笔订金。
instalment|ɪnˈstɔːlmənt|名词|分期付款的一期款项|Can I pay in instalments?|我可以分期付款吗？|采用英式拼写 instalment；美式通常拼作 installment。
conductor|kənˈdʌktə|名词|售票员；指挥|The conductor checked our tickets.|售票员检查了我们的车票。
fare|feə|名词|车费；票价|How much is the bus fare?|公交车费是多少？
get off|ɡet ˈɒf|动词短语|下车|We get off at the next stop.|我们在下一站下车。
tramp|træmp|名词|流浪汉|The story is about a tramp.|这个故事讲的是一位流浪汉。
swallow|ˈswɒləʊ|动词|吞下；咽下|Swallow your food before you speak.|先咽下食物再说话。
torch|tɔːtʃ|名词|手电筒|Take a torch with you.|带上一只手电筒。
parrot|ˈpærət|名词|鹦鹉|The parrot can say hello.|这只鹦鹉会说你好。
beard|bɪəd|名词|胡须；络腮胡子|He has a long beard.|他留着长胡子。
nuisance|ˈnjuːsəns|名词|讨厌的人或事|The noise is a nuisance.|这噪声真烦人。
wave|weɪv|动词／名词|招手；波浪|She gave us a wave.|她向我们挥了挥手。|原拼写看起来像 ware，中文旁注为“招手”；暂按 wave 整理，请确认。|check
track|træk|名词|跑道；轨道|They ran around the track.|他们绕着跑道跑步。
sensational|senˈseɪʃənəl|形容词|轰动的；极好的|The news was sensational.|这个消息引起了轰动。|原笔记释义较简略；这里使用“轰动的”，不把它当作“爆炸的”的直接译法。
latest|ˈleɪtɪst|形容词|最新的；最近的|Have you heard the latest news?|你听说最新消息了吗？
introduce|ˌɪntrəˈdjuːs|动词|介绍|Let me introduce my friend.|让我介绍一下我的朋友。
depend|dɪˈpend|动词|依靠；取决于|It depends on the weather.|这取决于天气。
overseas|ˌəʊvəˈsiːz|副词／形容词|在国外；海外的|She works overseas.|她在海外工作。
get on|ɡet ˈɒn|动词短语|上车；登上|Let us get on the bus.|我们上公交车吧。
opposite|ˈɒpəzɪt|介词／形容词|在……对面；相反的|The bank is opposite the station.|银行在车站对面。
curiously|ˈkjʊəriəsli|副词|好奇地|The child looked at me curiously.|那个孩子好奇地看着我。
powder|ˈpaʊdə|名词|粉末；香粉|The milk comes as a powder.|这种奶是粉末状的。
compact|ˈkɒmpækt|名词|小型化妆粉盒|She opened her compact.|她打开了她的粉盒。|本条按笔记中的“化妆盒”学习名词读音；形容词“紧凑的”重音不同。
amused|əˈmjuːzd|形容词|觉得好笑的；被逗乐的|We were amused by the story.|这个故事把我们逗乐了。
embarrassed|ɪmˈbærəst|形容词|尴尬的；难为情的|I felt embarrassed about my mistake.|我为自己的错误感到尴尬。
regularly|ˈreɡjələli|副词|定期地；经常地|I practise English regularly.|我经常练习英语。
surround|səˈraʊnd|动词|包围；围绕|Trees surround the house.|树木环绕着这座房子。
through|θruː|介词／副词|穿过；通过|We walked through the park.|我们步行穿过公园。
rubbish|ˈrʌbɪʃ|名词|垃圾；废话|Put the rubbish in the bin.|把垃圾放进垃圾桶。
tyre|ˈtaɪə|名词|轮胎|The car needs a new tyre.|这辆车需要一个新轮胎。|原笔记中文旁注不够清楚；tyre 的常见词义是“轮胎”，请核对。|check
rusty|ˈrʌsti|形容词|生锈的|The old gate is rusty.|这扇旧大门生锈了。
prosecute|ˈprɒsɪkjuːt|动词|起诉；依法追究|The sign says they will prosecute thieves.|标牌上说他们将起诉窃贼。
`;

const photoTwo = `
skirt|skɜːt|名词|裙子|She wore a blue skirt.|她穿着一条蓝色裙子。
blouse|blaʊz|名词|女式衬衫|This blouse is made of cotton.|这件女式衬衫是棉质的。
cloakroom|ˈkləʊkruːm|名词|衣帽间；衣物寄存处|Leave your coat in the cloakroom.|把你的外套放在衣帽间。
suit|suːt|名词|一套西装；套装|He bought a new suit.|他买了一套新西装。
Swedish|ˈswiːdɪʃ|形容词／名词|瑞典的；瑞典语|She is learning Swedish.|她正在学瑞典语。
nationality|ˌnæʃəˈnæləti|名词|国籍|What is your nationality?|你的国籍是什么？
operator|ˈɒpəreɪtə|名词|接线员；操作员|The operator connected my call.|接线员接通了我的电话。
mechanic|məˈkænɪk|名词|机械师；机修工|The mechanic repaired the car.|机修工修好了汽车。
hairdresser|ˈheədresə|名词|理发师|My sister is a hairdresser.|我的姐姐是一名理发师。
perhaps|pəˈhæps|副词|也许；可能|Perhaps we can go tomorrow.|也许我们可以明天去。
smart|smɑːt|形容词|整洁漂亮的；聪明的|You look smart in that jacket.|你穿那件夹克显得很精神。
carpet|ˈkɑːpɪt|名词|地毯|There is a carpet on the floor.|地板上铺着一块地毯。
customs|ˈkʌstəmz|名词|海关|We went through customs.|我们通过了海关。
matter|ˈmætə|名词／动词|事情；要紧|What is the matter?|怎么了？
empty|ˈempti|形容词|空的|The bottle is empty.|瓶子是空的。
sharp|ʃɑːp|形容词|锋利的；尖的|Be careful with that sharp knife.|小心那把锋利的刀。
shelf|ʃelf|名词|架子；搁板|Put the book on the shelf.|把书放在书架上。|标准拼写为 shelf，复数为 shelves。
stereo|ˈsteriəʊ|名词|立体声音响|Turn on the stereo.|打开立体声音响。
plate|pleɪt|名词|盘子|Put the cake on a plate.|把蛋糕放在盘子里。
cigarette|ˌsɪɡəˈret|名词|香烟|There is a cigarette on the ground.|地上有一支香烟。
refrigerator|rɪˈfrɪdʒəreɪtə|名词|冰箱|The milk is in the refrigerator.|牛奶在冰箱里。
electric|ɪˈlektrɪk|形容词|电的；电动的|We use an electric cooker.|我们使用电炉。
cooker|ˈkʊkə|名词|炉具；炊具|The cooker is in the kitchen.|炉具在厨房里。
trousers|ˈtraʊzəz|名词|长裤|These trousers are too long.|这条长裤太长了。
wardrobe|ˈwɔːdrəʊb|名词|衣柜|My coat is in the wardrobe.|我的外套在衣柜里。
dust|dʌst|动词／名词|掸去灰尘；灰尘|Please dust the table.|请掸去桌上的灰尘。
sweep|swiːp|动词|扫；打扫|I sweep the floor every day.|我每天扫地。
put on|pʊt ˈɒn|动词短语|穿上；戴上|Put on your coat.|穿上你的外套。
take off|teɪk ˈɒf|动词短语|脱下；起飞|Take off your wet shoes.|脱下你的湿鞋。
tap|tæp|名词|水龙头|Turn off the tap.|关上水龙头。
meal|miːl|名词|一餐；一顿饭|We had a lovely meal.|我们吃了美好的一餐。
shave|ʃeɪv|动词|刮胡子；剃须|He shaves every morning.|他每天早上刮胡子。|照片中的拼写看起来像 share，但旁注似为“刮脸”；暂按 shave 整理，请确认。|check
valley|ˈvæli|名词|山谷|A river runs through the valley.|一条河流穿过山谷。
beside|bɪˈsaɪd|介词|在……旁边|Sit beside me.|坐在我旁边。
vase|vɑːz|名词|花瓶|There are flowers in the vase.|花瓶里有花。
kettle|ˈketəl|名词|水壶；烧水壶|The kettle is on the table.|水壶在桌上。
teapot|ˈtiːpɒt|名词|茶壶|This teapot is very old.|这把茶壶很旧了。
boil|bɔɪl|动词|沸腾；煮沸|Boil some water for tea.|烧些水泡茶。
lift|lɪft|动词／名词|举起；电梯|Can you lift this box?|你能抬起这个箱子吗？
ripe|raɪp|形容词|成熟的|These bananas are ripe.|这些香蕉熟了。
choice|tʃɔɪs|名词|选择|You have a choice of tea or coffee.|你可以选择茶或咖啡。
either|ˈaɪðə|副词／限定词|也不；两者中的任一个|I do not know either.|我也不知道。|英式也可读 /ˈiːðə/；这里显示一种常见读法。
lettuce|ˈletɪs|名词|生菜；莴苣|Add some lettuce to the sandwich.|在三明治里加些生菜。
pea|piː|名词|豌豆|The pea is small and green.|这粒豌豆小小的，绿绿的。
bean|biːn|名词|豆；豆角|I like green beans.|我喜欢四季豆。
climate|ˈklaɪmət|名词|气候|The climate here is mild.|这里的气候温和。
pleasant|ˈplezənt|形容词|宜人的；令人愉快的|We had a pleasant walk.|我们愉快地散了步。
windy|ˈwɪndi|形容词|有风的；多风的|It is windy today.|今天风很大。
mild|maɪld|形容词|温和的；不强烈的|The winter is mild here.|这里的冬天很温和。
wet|wet|形容词|湿的；潮湿的|My shoes are wet.|我的鞋湿了。
subject|ˈsʌbdʒɪkt|名词|科目；话题|English is my favourite subject.|英语是我最喜欢的科目。
envelope|ˈenvələʊp|名词|信封|Put the letter in an envelope.|把信放进信封里。
chalk|tʃɔːk|名词|粉笔|The teacher needs some chalk.|老师需要一些粉笔。
tongue|tʌŋ|名词|舌头|The soup burnt my tongue.|汤烫到了我的舌头。
headache|ˈhedeɪk|名词|头痛|I have a headache.|我头痛。
stomach ache|ˈstʌmək eɪk|名词|胃痛；肚子痛|He has a stomach ache.|他肚子痛。
medicine|ˈmedsən|名词|药；医学|Keep the medicine in this cupboard.|把药放在这个柜子里。
temperature|ˈtemprətʃə|名词|温度；体温|What is the temperature today?|今天的气温是多少？
get up|ɡet ˈʌp|动词短语|起床；起来|I get up at seven.|我七点起床。
remain|rɪˈmeɪn|动词|保持；留下|Please remain seated.|请保持就座。
lean out of|liːn ˈaʊt əv|动词短语|把身体探出……|Do not lean out of the window.|不要把身体探出窗外。
greengrocer|ˈɡriːnɡrəʊsə|名词|蔬菜水果商|The greengrocer sells fresh fruit.|这位蔬果商卖新鲜水果。
absent|ˈæbsənt|形容词|缺席的；不在的|He was absent from school.|他没有来上学。
church|tʃɜːtʃ|名词|教堂|The church is near the river.|教堂在河边。
grocer|ˈɡrəʊsə|名词|食品杂货商|The grocer sells rice and tea.|这位杂货商卖米和茶。
baker|ˈbeɪkə|名词|面包师；面包店店主|The baker makes fresh bread.|面包师制作新鲜面包。
behind|bɪˈhaɪnd|介词／副词|在……后面|The garden is behind the house.|花园在房子后面。
dairy|ˈdeəri|名词|乳品店；乳品场|We buy milk at the dairy.|我们在乳品店买牛奶。
stationer|ˈsteɪʃənə|名词|文具商|The stationer sells notebooks.|这位文具商卖笔记本。
groceries|ˈɡrəʊsəriz|名词|食品杂货|I need to buy some groceries.|我需要买些食品杂货。
stationery|ˈsteɪʃənəri|名词|文具|This shop sells stationery.|这家店卖文具。|注意 stationery 是“文具”，stationer 是“文具商”。
`;

const daily = `
Nice to meet you.|naɪs tə ˈmiːt juː|很高兴认识你。|初次见面|Nice to meet you. My name is Anna.|很高兴认识你。我叫安娜。
How are you doing?|haʊ ə juː ˈduːɪŋ|你最近怎么样？|日常问候|Hi, Sam. How are you doing?|嗨，山姆。你最近怎么样？
I'm doing well, thank you.|aɪm ˈduːɪŋ wel θæŋk juː|我很好，谢谢。|回应问候|I'm doing well, thank you. And you?|我很好，谢谢。你呢？
See you later.|siː juː ˈleɪtə|回头见。|告别|See you later. Have a good day!|回头见。祝你今天愉快！
Have a nice day.|hæv ə naɪs ˈdeɪ|祝你今天愉快。|表达祝愿|Thanks for your help. Have a nice day.|谢谢你的帮助。祝你今天愉快。
Excuse me.|ɪkˈskjuːz miː|打扰一下；劳驾。|引起注意|Excuse me. Is this seat taken?|打扰一下。这个座位有人吗？
I'm sorry about that.|aɪm ˈsɒri əbaʊt ðæt|这件事很抱歉。|表达歉意|I'm sorry about that. Let me help.|这件事很抱歉。让我来帮忙。
That's all right.|ðæts ɔːl ˈraɪt|没关系。|回应道歉|That's all right. Don't worry.|没关系。别担心。
You're welcome.|jɔː ˈwelkəm|不客气。|回应感谢|You're welcome. I'm happy to help.|不客气。我很乐意帮忙。
Could you help me, please?|kʊd juː help miː pliːz|请问你能帮帮我吗？|礼貌求助|Could you help me, please? This box is heavy.|请问你能帮帮我吗？这个箱子很重。
Could you say that again?|kʊd juː seɪ ðæt əˈɡen|你能再说一遍吗？|没听清时|Sorry, could you say that again?|抱歉，你能再说一遍吗？
Could you speak more slowly?|kʊd juː spiːk mɔː ˈsləʊli|你能说慢一点吗？|听力沟通|I'm learning English. Could you speak more slowly?|我正在学英语。你能说慢一点吗？
What does this mean?|wɒt dʌz ðɪs ˈmiːn|这是什么意思？|询问含义|What does this mean? I don't know this word.|这是什么意思？我不认识这个词。
How do you spell that?|haʊ də juː ˈspel ðæt|那个怎么拼？|确认拼写|How do you spell that? I'll write it down.|那个怎么拼？我要把它写下来。
I don't understand.|aɪ dəʊnt ˌʌndəˈstænd|我不明白。|表达不理解|I'm sorry. I don't understand.|抱歉。我不明白。
Let me think about it.|let miː ˈθɪŋk əbaʊt ɪt|让我想一想。|需要思考|Let me think about it. I'll tell you later.|让我想一想。我稍后告诉你。
That sounds good.|ðæt saʊndz ˈɡʊd|听起来不错。|回应建议|That sounds good. Let's do it.|听起来不错。就这么做吧。
What time is it?|wɒt ˈtaɪm ɪz ɪt|现在几点了？|询问时间|Excuse me. What time is it?|打扰一下。现在几点了？
Are you free tomorrow?|ə juː friː təˈmɒrəʊ|你明天有空吗？|约定时间|Are you free tomorrow? We could have lunch.|你明天有空吗？我们可以一起吃午饭。
Let's meet at ten.|lets miːt ət ˈten|我们十点见吧。|安排见面|Let's meet at ten, outside the café.|我们十点在咖啡馆外面见吧。
I'm on my way.|aɪm ɒn maɪ ˈweɪ|我在路上了。|告知行程|I'm on my way. See you soon.|我在路上了。一会儿见。
I'll be a little late.|aɪl biː ə ˌlɪtəl ˈleɪt|我会稍微晚一点到。|说明迟到|I'm sorry. I'll be a little late.|抱歉。我会稍微晚一点到。
How much is this?|haʊ mʌtʃ ɪz ˈðɪs|这个多少钱？|购物问价|How much is this blue notebook?|这个蓝色笔记本多少钱？
I'm just looking, thank you.|aɪm dʒʌst ˈlʊkɪŋ θæŋk juː|我只是看看，谢谢。|逛店时|I'm just looking, thank you. I'll ask if I need help.|我只是看看，谢谢。需要帮助时我会问的。
Can I try this on?|kæn aɪ traɪ ðɪs ˈɒn|我可以试穿这个吗？|购买衣物|Can I try this on? I like the colour.|我可以试穿这个吗？我喜欢这个颜色。
Do you have a smaller size?|də juː hæv ə ˈsmɔːlə saɪz|你们有小一号的吗？|选择尺码|This is too big. Do you have a smaller size?|这个太大了。你们有小一号的吗？
Could I have a bag, please?|kʊd aɪ hæv ə ˈbæɡ pliːz|请给我一个袋子好吗？|购物结账|Could I have a bag, please? I have a few things.|请给我一个袋子好吗？我买了几件东西。
Can I pay by card?|kæn aɪ peɪ baɪ ˈkɑːd|我可以刷卡吗？|付款方式|Can I pay by card, or is it cash only?|我可以刷卡吗，还是只能付现金？
What's the weather like today?|wɒts ðə ˈweðə laɪk təˈdeɪ|今天天气怎么样？|日常聊天|What's the weather like today? Do I need a coat?|今天天气怎么样？我需要带外套吗？
I'm learning English.|aɪm ˈlɜːnɪŋ ˈɪŋɡlɪʃ|我正在学英语。|介绍自己|I'm learning English. I practise every day.|我正在学英语。我每天都练习。
`;

const travel = `
Where is the check-in counter?|weər ɪz ðə ˈtʃek ɪn ˌkaʊntə|值机柜台在哪里？|机场 · 值机|Excuse me. Where is the check-in counter?|打扰一下。值机柜台在哪里？
I'd like a window seat, please.|aɪd laɪk ə ˈwɪndəʊ siːt pliːz|我想要一个靠窗座位。|机场 · 选座|I'd like a window seat, please, if one is available.|如果还有的话，我想要一个靠窗座位。
Where is gate twelve?|weər ɪz ɡeɪt ˈtwelv|十二号登机口在哪里？|机场 · 登机|Where is gate twelve? My flight leaves soon.|十二号登机口在哪里？我的航班快起飞了。
Is this the queue for security?|ɪz ðɪs ðə kjuː fə sɪˈkjʊərəti|这是安检的队伍吗？|机场 · 安检|Excuse me. Is this the queue for security?|打扰一下。这是安检的队伍吗？
Where can I collect my luggage?|weə kən aɪ kəˈlekt maɪ ˈlʌɡɪdʒ|我在哪里领取行李？|机场 · 行李|Where can I collect my luggage after the flight?|下飞机后，我在哪里领取行李？
My luggage hasn't arrived.|maɪ ˈlʌɡɪdʒ ˈhæzənt əˈraɪvd|我的行李还没到。|机场 · 行李求助|My luggage hasn't arrived. Could you help me?|我的行李还没到。你能帮帮我吗？
Where is the train station?|weər ɪz ðə ˈtreɪn ˌsteɪʃən|火车站在哪里？|交通 · 找车站|Where is the train station? Can I walk there?|火车站在哪里？我能走过去吗？
A return ticket, please.|ə rɪˈtɜːn ˌtɪkɪt pliːz|请给我一张往返票。|交通 · 买票|A return ticket to Oxford, please.|请给我一张去牛津的往返票。
Which platform does it leave from?|wɪtʃ ˈplætfɔːm dʌz ɪt liːv frɒm|它从哪个站台发车？|交通 · 乘火车|I'm going to York. Which platform does it leave from?|我要去约克。它从哪个站台发车？
Does this bus go to the city centre?|dʌz ðɪs bʌs ɡəʊ tə ðə ˈsɪti ˌsentə|这辆公交车到市中心吗？|交通 · 乘公交|Does this bus go to the city centre? I want to go shopping.|这辆公交车到市中心吗？我想去购物。
Please take me to this address.|pliːz teɪk miː tə ðɪs əˈdres|请带我去这个地址。|交通 · 打车|Please take me to this address. Here it is on my phone.|请带我去这个地址。地址在我的手机上。
How long does it take to get there?|haʊ lɒŋ dʌz ɪt teɪk tə ɡet ˈðeə|到那里需要多久？|交通 · 询问时间|How long does it take to get there by bus?|乘公交车到那里需要多久？
I have a reservation.|aɪ hæv ə ˌrezəˈveɪʃən|我有预订。|酒店 · 入住|Hello. I have a reservation under the name Li.|你好。我用李这个姓预订了房间。
I'd like to check in, please.|aɪd laɪk tə tʃek ˈɪn pliːz|我想办理入住。|酒店 · 入住|I'd like to check in, please. Here is my passport.|我想办理入住。这是我的护照。
What time is check-out?|wɒt taɪm ɪz ˈtʃek aʊt|几点退房？|酒店 · 退房|What time is check-out tomorrow?|明天几点退房？
Is breakfast included?|ɪz ˈbrekfəst ɪnˈkluːdɪd|包含早餐吗？|酒店 · 设施|Is breakfast included in the room price?|房价包含早餐吗？
Could I have an extra towel?|kʊd aɪ hæv ən ˈekstrə ˈtaʊəl|能多给我一条毛巾吗？|酒店 · 客房服务|Could I have an extra towel for my room?|能给我的房间多送一条毛巾吗？
The air conditioning isn't working.|ði ˈeə kəndɪʃənɪŋ ˈɪzənt ˈwɜːkɪŋ|空调坏了。|酒店 · 报修|The air conditioning isn't working. Could someone check it?|空调坏了。能请人来检查一下吗？
A table for two, please.|ə ˈteɪbəl fə tuː pliːz|请给我们一张两人桌。|餐厅 · 入座|A table for two, please, by the window if possible.|请给我们一张两人桌，可以的话靠窗。
Could I see the menu, please?|kʊd aɪ siː ðə ˈmenjuː pliːz|请让我看一下菜单好吗？|餐厅 · 点餐|Could I see the menu, please? I'm ready to order soon.|请让我看一下菜单好吗？我马上准备点餐。
What would you recommend?|wɒt wʊd juː ˌrekəˈmend|你有什么推荐？|餐厅 · 点餐|What would you recommend? I'd like something local.|你有什么推荐？我想吃点当地特色。
Does this contain nuts?|dʌz ðɪs kənˈteɪn nʌts|这里面含坚果吗？|餐厅 · 询问食材|Does this contain nuts? Could you check with the kitchen?|这里面含坚果吗？能向厨房确认一下吗？
Could we have the bill, please?|kʊd wiː hæv ðə bɪl pliːz|请给我们账单好吗？|餐厅 · 结账|Could we have the bill, please? We'd like to pay.|请给我们账单好吗？我们想结账。
Where is the nearest toilet?|weər ɪz ðə ˈnɪərɪst ˈtɔɪlət|最近的洗手间在哪里？|问路 · 设施|Excuse me. Where is the nearest toilet?|打扰一下。最近的洗手间在哪里？
Could you show me on the map?|kʊd juː ʃəʊ miː ɒn ðə mæp|你能在地图上指给我看吗？|问路 · 地图|Could you show me on the map? I'm not sure where I am.|你能在地图上指给我看吗？我不太确定自己在哪里。
Is it within walking distance?|ɪz ɪt wɪˈðɪn ˈwɔːkɪŋ ˌdɪstəns|可以步行到达吗？|问路 · 距离|Is it within walking distance, or should I take a bus?|可以步行到达吗，还是应该坐公交车？
Could you take a photo of us?|kʊd juː teɪk ə ˈfəʊtəʊ əv ʌs|你能帮我们拍张照吗？|游览 · 拍照|Could you take a photo of us, please? Thank you.|请问你能帮我们拍张照吗？谢谢。
I've lost my passport.|aɪv lɒst maɪ ˈpɑːspɔːt|我的护照丢了。|求助 · 遗失物品|I've lost my passport. Where can I get help?|我的护照丢了。我可以去哪里寻求帮助？
I need help, please.|aɪ niːd help pliːz|请帮帮我。|求助 · 通用|I need help, please. I'm lost.|请帮帮我。我迷路了。
Could you call an ambulance, please?|kʊd juː kɔːl ən ˈæmbjələns pliːz|请帮忙叫一辆救护车。|求助 · 紧急情况|Could you call an ambulance, please? Someone needs help.|请帮忙叫一辆救护车。有人需要帮助。
`;

function words(text, group) {
  return text.trim().split('\n').map((line, i) => {
    const [en,ipa,pos,zh,example,exampleZh,sourceNote='',flag=''] = line.split('|');
    return { id:`nce-${group}-${String(i+1).padStart(3,'0')}`, module:'words', en,ipa,pos,zh,example,exampleZh,
      scene:'新概念一册 · 我的生词', source:`手写笔记 · 照片${group === 'a' ? '一' : '二'}`, sourceNote,
      notes:'', favorite:false, needsCheck:flag === 'check', deletedAt:0 };
  });
}
function phrases(text, module) {
  return text.trim().split('\n').map((line,i) => {
    const [en,ipa,zh,scene,example,exampleZh] = line.split('|');
    return { id:`${module}-${String(i+1).padStart(3,'0')}`, module,en,ipa,zh,scene,example,exampleZh,pos:'短语／句子',
      source:'基础短语 · 整理稿', sourceNote:'音标为英式宽式标音；实际连读和弱读会随语境变化。', notes:'', favorite:false, needsCheck:false, deletedAt:0 };
  });
}
import { GRAMMAR_ENTRIES, NCE1_PHRASES } from './learning-data.js?v=20261124';
import { NCE2_COMMON } from './book2-common.js';
import { KLAIRE_REVIEW_ENTRIES } from './klaire-review.js?v=20261124';
import { BASIC_WORDS } from './basic-words.js';
import { ADVANCED_TIMELINE_CARD } from './grammar-guidance.js?v=20261124';
import { EXPANDED_GRAMMAR } from './grammar-expansion.js';
import { STUDY_WORDS } from './study-groups.js';
import { BOOK_TWO_HANDWRITTEN } from './book2-handwritten.js';
import { COURSE_WORDS } from './course-words.js?v=course-3';
import { LIFE_WORDS, LIFE_PHRASES } from './everyday.js?v=life-1';
export const SEED_ENTRIES = [...words(photoOne,'a'), ...words(photoTwo,'b'), ...phrases(daily,'daily'), ...phrases(travel,'travel'), ...NCE1_PHRASES, ...GRAMMAR_ENTRIES, ...NCE2_COMMON, ...KLAIRE_REVIEW_ENTRIES, ...BASIC_WORDS, ADVANCED_TIMELINE_CARD, ...EXPANDED_GRAMMAR, ...STUDY_WORDS, ...BOOK_TWO_HANDWRITTEN, ...COURSE_WORDS, ...COURSE_PHRASES, ...COURSE_GRAMMAR, ...LIFE_WORDS, ...LIFE_PHRASES];
