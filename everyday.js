// Each line pairs one word with something you can actually say in the same situation.
// The English headword is the permanent key for both cards. Keep it stable across edits.
const topics = [
  ['起床洗漱', `
alarm|əˈlɑːm|n.|闹钟|My alarm didn't go off.|我的闹钟没响。|Did you set the alarm?|dɪd ju set ði əˈlɑːm|你设闹钟了吗？|I set the alarm for seven.|我把闹钟定在了七点。
snooze|snuːz|n.|闹钟延后键|I hit snooze twice.|我按了两次闹钟的延后键。|Don't hit snooze again.|dəʊnt hɪt snuːz əˈɡen|别再按延后键了。|If I hit snooze again, I'll be late.|再按一次延后键我就要迟到了。
toothbrush|ˈtuːθbrʌʃ|n.|牙刷|The blue toothbrush is mine.|蓝色那支牙刷是我的。|Have you seen my toothbrush?|hæv ju siːn maɪ ˈtuːθbrʌʃ|你看到我的牙刷了吗？|Have you seen my keys anywhere?|你在哪儿见过我的钥匙吗？
toothpaste|ˈtuːθpeɪst|n.|牙膏|There's a tube of toothpaste in the drawer.|抽屉里有一管牙膏。|We're out of toothpaste.|wɪər aʊt əv ˈtuːθpeɪst|家里没牙膏了。|We're out of milk as well.|牛奶也没了。
towel|ˈtaʊəl|n.|毛巾|Hang your towel up to dry.|把毛巾挂起来晾干。|Could you pass me a towel?|kʊd ju pɑːs mi ə ˈtaʊəl|能递给我一条毛巾吗？|Could you pass me the soap too?|能把肥皂也递给我吗？
shower|ˈʃaʊə|n.|淋浴|I usually have a shower before bed.|我一般睡前冲澡。|I'll have a quick shower.|aɪl hæv ə kwɪk ˈʃaʊə|我去冲个澡，很快就好。|I'll have a quick shower before we go.|出发前我先冲个澡。
`],
  ['洗衣打扫', `
laundry|ˈlɔːndri|n.|待洗的衣物|Put your laundry in the basket.|把要洗的衣服放进篮子里。|It's my turn to do the laundry.|ɪts maɪ tɜːn tə duː ðə ˈlɔːndri|轮到我洗衣服了。|It's your turn to do the washing-up.|轮到你洗碗了。
detergent|dɪˈtɜːdʒənt|n.|洗涤剂|This detergent smells nice.|这种洗涤剂很好闻。|How much detergent do I need?|haʊ mʌtʃ dɪˈtɜːdʒənt du aɪ niːd|我要放多少洗衣液？|How much water do I need for this?|做这个要用多少水？
stain|steɪn|n.|污渍|There's a coffee stain on my shirt.|我的衬衫上有块咖啡渍。|The stain won't come out.|ðə steɪn wəʊnt kʌm aʊt|这块污渍怎么也洗不掉。|Did the stain come out in the wash?|那块污渍洗掉了吗？
hanger|ˈhæŋə|n.|衣架|The wooden hangers are in the wardrobe.|木衣架在衣柜里。|Have we got a spare hanger?|hæv wi ɡɒt ə speə ˈhæŋə|我们还有多余的衣架吗？|Have we got a spare key?|我们有备用钥匙吗？
hoover|ˈhuːvə|v.|用吸尘器清扫（英式口语）|I hoover the carpet every Sunday.|我每周日用吸尘器清理地毯。|I'll hoover the living room.|aɪl ˈhuːvə ðə ˈlɪvɪŋ ruːm|我来用吸尘器打扫客厅。|I'll hoover the stairs as well.|我顺便把楼梯也吸一下。
bin|bɪn|n.|垃圾桶|The bin is under the sink.|垃圾桶在水槽下面。|Could you empty the bin?|kʊd ju ˈempti ðə bɪn|你能倒一下垃圾吗？|Please empty the bin before you leave.|走之前请把垃圾倒了。
`],
  ['厨房做饭', `
fridge|frɪdʒ|n.|冰箱；冷藏室|The eggs are in the fridge.|鸡蛋在冰箱里。|Put it back in the fridge.|pʊt ɪt bæk ɪn ðə frɪdʒ|把它放回冰箱里。|Put the milk back in the fridge, please.|请把牛奶放回冰箱里。
freezer|ˈfriːzə|n.|冷冻室；冰柜|There are some peas in the freezer.|冷冻室里有些豌豆。|Is there room in the freezer?|ɪz ðeə ruːm ɪn ðə ˈfriːzə|冷冻室里还有地方吗？|Is there room for one more box?|还能再放下一个盒子吗？
leftovers|ˈleftəʊvəz|n. pl.|剩饭剩菜|I had leftovers for lunch.|我午饭吃了剩菜。|Shall we heat up the leftovers?|ʃæl wi hiːt ʌp ðə ˈleftəʊvəz|要不要把剩菜热一下？|Shall we heat up some soup too?|要不要也热点汤？
microwave|ˈmaɪkrəweɪv|n.|微波炉|The microwave just beeped.|微波炉刚才响了一声。|Can this go in the microwave?|kæn ðɪs ɡəʊ ɪn ðə ˈmaɪkrəweɪv|这个能放进微波炉吗？|Can this bowl go in the microwave?|这个碗能放进微波炉吗？
defrost|ˌdiːˈfrɒst|v.|解冻|The bread is still defrosting.|面包还在解冻。|I forgot to defrost the chicken.|aɪ fəˈɡɒt tə ˌdiːˈfrɒst ðə ˈtʃɪkɪn|我忘了把鸡肉解冻。|I forgot to take the fish out of the freezer.|我忘了把鱼从冷冻室里拿出来。
lid|lɪd|n.|盖子|I can't find the lid for this pan.|我找不到这口锅的盖子。|Leave the lid on.|liːv ðə lɪd ɒn|让盖子盖着就好。|Leave the lid on for ten minutes.|保持盖子盖好，等十分钟。
`],
  ['超市买菜', `
groceries|ˈɡrəʊsəriz|n. pl.|食品杂货|We buy groceries on Saturdays.|我们每周六买食品杂货。|I'll pick up some groceries.|aɪl pɪk ʌp səm ˈɡrəʊsəriz|我顺路买点菜和日用品。|I'll pick up some bread on the way home.|我回家路上顺便买点面包。
aisle|aɪl|n.|货架间的走道|The pasta is in aisle five.|意面在第五排货架。|Which aisle is the rice in?|wɪtʃ aɪl ɪz ðə raɪs ɪn|大米在哪排货架？|Excuse me, which aisle is the tea in?|请问，茶叶在哪排货架？
trolley|ˈtrɒli|n.|购物推车|I left my bag in the trolley.|我把包落在购物车里了。|Let's get a trolley.|lets ɡet ə ˈtrɒli|我们推辆购物车吧。|Let's get a basket instead.|我们还是拿个购物篮吧。
checkout|ˈtʃekaʊt|n.|收银台|There's a queue at the checkout.|收银台前有人排队。|Is this checkout open?|ɪz ðɪs ˈtʃekaʊt ˈəʊpən|这个收银台可以结账吗？|Is the self-service checkout open?|自助收银台能用吗？
receipt|rɪˈsiːt|n.|购物小票；收据|Keep the receipt in case you need it.|把小票留好，以防要用。|Could I get a receipt, please?|kʊd aɪ ɡet ə rɪˈsiːt pliːz|麻烦给我一张小票。|Could I get a paper receipt, please?|麻烦给我一张纸质小票。
discount|ˈdɪskaʊnt|n.|折扣|I got a ten per cent discount.|我买的时候打了九折。|Is there a student discount?|ɪz ðeər ə ˈstjuːdənt ˈdɪskaʊnt|有学生优惠吗？|Is there a discount if I buy two?|买两个有优惠吗？
`],
  ['试穿退换', `
fitting room|ˈfɪtɪŋ ruːm|n.|试衣间|The fitting rooms are upstairs.|试衣间在楼上。|Where's the fitting room?|weəz ðə ˈfɪtɪŋ ruːm|试衣间在哪儿？|Is there a mirror in the fitting room?|试衣间里有镜子吗？
size|saɪz|n.|尺寸|What size do you usually wear?|你平时穿什么码？|Have you got this in my size?|hæv ju ɡɒt ðɪs ɪn maɪ saɪz|这款有我穿的码吗？|Have you got this in a size eight?|这款有八码吗？
loose|luːs|adj.|宽松的|I like loose shirts.|我喜欢宽松的衬衫。|It's a bit loose around the waist.|ɪts ə bɪt luːs əˈraʊnd ðə weɪst|腰这里有点松。|These jeans are a bit loose around the waist.|这条牛仔裤腰有点松。
tight|taɪt|adj.|紧的；紧身的|These shoes feel tight.|这双鞋穿着紧。|It's too tight across the shoulders.|ɪts tuː taɪt əˈkrɒs ðə ˈʃəʊldəz|肩膀这里太紧了。|This jacket is too tight for me.|这件外套我穿太紧了。
exchange|ɪksˈtʃeɪndʒ|v.|换货；更换|You can exchange it within a week.|一周内可以换货。|Can I exchange this for a larger size?|kæn aɪ ɪksˈtʃeɪndʒ ðɪs fər ə ˈlɑːdʒə saɪz|这件能换大一码吗？|Can I exchange this for a blue one?|能把这个换成蓝色的吗？
refund|ˈriːfʌnd|n.|退款|The refund will take three days.|退款需要三天。|I'd like a refund, please.|aɪd laɪk ə ˈriːfʌnd pliːz|我想退款，谢谢。|Could I get a refund on these shoes?|这双鞋能退款吗？
`],
  ['点餐外带', `
takeaway|ˈteɪkəweɪ|n.|外卖；外带餐食|We had a takeaway last night.|我们昨晚吃了外卖。|Shall we get a takeaway?|ʃæl wi ɡet ə ˈteɪkəweɪ|我们点个外卖好吗？|Shall we get a takeaway instead of cooking?|我们不做饭了，点个外卖好吗？
order|ˈɔːdə|n.|点的餐；订单|Your order is ready.|您点的餐好了。|Can I add something to my order?|kæn aɪ æd ˈsʌmθɪŋ tə maɪ ˈɔːdə|我能再加点东西吗？|Can I add a coffee to my order?|能再帮我加杯咖啡吗？
portion|ˈpɔːʃən|n.|一份；一人份的量|The portions here are huge.|这儿的菜分量很大。|Just a small portion, please.|dʒʌst ə smɔːl ˈpɔːʃən pliːz|小份就好，谢谢。|A small portion of chips, please.|请给我一小份薯条。
spicy|ˈspaɪsi|adj.|辛辣的|The soup is quite spicy.|这汤挺辣的。|Could you make it less spicy?|kʊd ju meɪk ɪt les ˈspaɪsi|能少放点辣吗？|Could you make it a little less sweet?|能做得稍微不那么甜吗？
sauce|sɔːs|n.|酱汁|This sauce goes well with fish.|这种酱汁很配鱼肉。|Could I have the sauce on the side?|kʊd aɪ hæv ðə sɔːs ɒn ðə saɪd|酱汁能另外放吗？|Could I have the dressing on the side?|沙拉酱能单独放吗？
napkin|ˈnæpkɪn|n.|餐巾；餐巾纸|There's a napkin under your fork.|你的叉子下面有张餐巾纸。|Could we have a few more napkins?|kʊd wi hæv ə fjuː mɔː ˈnæpkɪnz|能再给我们几张餐巾纸吗？|Could we have a few more minutes?|能让我们再看几分钟菜单吗？
`],
  ['通勤赶路', `
commute|kəˈmjuːt|n.|上下班的路程|My commute takes half an hour.|我上班路上要花半小时。|How long is your commute?|haʊ lɒŋ ɪz jɔː kəˈmjuːt|你上班路上要多久？|How long is your commute by train?|你坐火车上班要多久？
rush hour|ˈrʌʃ aʊə|n.|上下班高峰期|The trains get packed during rush hour.|高峰期火车很挤。|Let's avoid rush hour.|lets əˈvɔɪd ˈrʌʃ aʊə|我们避开高峰期吧。|Let's leave early to avoid rush hour.|我们早点走，避开高峰期吧。
delay|dɪˈleɪ|n.|延误|Sorry about the delay.|抱歉让你久等了。|There's a delay on my line.|ðeəz ə dɪˈleɪ ɒn maɪ laɪn|我坐的这条线晚点了。|There's a ten-minute delay on the line.|这条线晚点十分钟。
shortcut|ˈʃɔːtkʌt|n.|近路|I know a shortcut to the station.|我知道一条去车站的近路。|Let's take a shortcut.|lets teɪk ə ˈʃɔːtkʌt|我们抄近路吧。|Let's take a shortcut through the park.|我们穿过公园抄近路吧。
crossing|ˈkrɒsɪŋ|n.|人行横道|There's a crossing near the school.|学校附近有条人行横道。|Meet me at the crossing.|miːt mi ət ðə ˈkrɒsɪŋ|我们在人行横道那儿碰头。|Meet me at the crossing outside the station.|我们在车站外的人行横道那儿碰头。
pavement|ˈpeɪvmənt|n.|人行道|The pavement is wet.|人行道是湿的。|Stay on the pavement.|steɪ ɒn ðə ˈpeɪvmənt|沿着人行道走，别走到车道上。|Please stay on the pavement until the light turns green.|绿灯亮之前请在人行道上等。
`],
  ['手机上网', `
charger|ˈtʃɑːdʒə|n.|充电器|I left my charger at home.|我把充电器落在家了。|Can I borrow your charger?|kæn aɪ ˈbɒrəʊ jɔː ˈtʃɑːdʒə|能借用一下你的充电器吗？|Can I borrow your charger for a minute?|你的充电器能借我用一会儿吗？
battery|ˈbætəri|n.|电池；电量|My battery is down to ten per cent.|我的手机只剩百分之十的电了。|My battery's about to die.|maɪ ˈbætəriz əˈbaʊt tə daɪ|我手机快没电了。|I'll call you back. My battery's about to die.|我回头打给你，手机快没电了。
signal|ˈsɪɡnəl|n.|信号|The signal is weak in here.|这里信号很弱。|I can't get a signal.|aɪ kɑːnt ɡet ə ˈsɪɡnəl|我这儿收不到信号。|I can't get a signal in the lift.|电梯里没信号。
password|ˈpɑːswɜːd|n.|密码|I forgot my password again.|我又忘记密码了。|What's the Wi-Fi password?|wɒts ðə ˈwaɪfaɪ ˈpɑːswɜːd|无线网密码是多少？|Is the Wi-Fi password on the receipt?|无线网密码在小票上吗？
notification|ˌnəʊtɪfɪˈkeɪʃən|n.|消息通知|I got a notification from the bank.|我收到了一条银行通知。|I've turned off notifications.|aɪv tɜːnd ɒf ˌnəʊtɪfɪˈkeɪʃənz|我把消息通知关了。|I've turned off notifications for this app.|我关掉了这个应用的消息通知。
screen|skriːn|n.|屏幕|My screen is cracked.|我的屏幕裂了。|Can you see my screen?|kæn ju siː maɪ skriːn|你能看到我的屏幕吗？|Can you see my screen now, or is it still blank?|现在能看到我的屏幕吗，还是一片空白？
`],
  ['快递收件', `
parcel|ˈpɑːsəl|n.|包裹|A parcel arrived for you.|有个你的包裹到了。|I'm expecting a parcel.|aɪm ɪkˈspektɪŋ ə ˈpɑːsəl|我在等一个包裹。|I'm expecting a parcel this afternoon.|我今天下午有个包裹要到。
delivery|dɪˈlɪvəri|n.|配送；送货|Delivery is free on orders over twenty pounds.|订单超过二十英镑免运费。|I missed the delivery.|aɪ mɪst ðə dɪˈlɪvəri|快递送来时我没接到。|I missed the delivery while I was at work.|快递送来时我正在上班，没接到。
doorstep|ˈdɔːstep|n.|门口的台阶|I found a box on the doorstep.|我在门口台阶上发现一个箱子。|Please leave it on the doorstep.|pliːz liːv ɪt ɒn ðə ˈdɔːstep|麻烦把它放在门口台阶上。|Please leave it by the back door.|麻烦把它放在后门旁边。
doorbell|ˈdɔːbel|n.|门铃|I didn't hear the doorbell.|我没听见门铃响。|Please ring the doorbell.|pliːz rɪŋ ðə ˈdɔːbel|麻烦按一下门铃。|Please ring the doorbell when you arrive.|到了请按门铃。
neighbour|ˈneɪbə|n.|邻居|Our neighbour took the parcel in for us.|邻居帮我们收了包裹。|Could you leave it with my neighbour?|kʊd ju liːv ɪt wɪð maɪ ˈneɪbə|能把它交给我的邻居代收吗？|Could you leave it with the receptionist?|可以交给前台代收吗？
postcode|ˈpəʊstkəʊd|n.|邮政编码|I've entered the wrong postcode.|我把邮编输错了。|Could you check the postcode?|kʊd ju tʃek ðə ˈpəʊstkəʊd|能核对一下邮编吗？|Could you check the address for me?|能帮我核对一下地址吗？
`],
  ['约朋友见面', `
plans|plænz|n. pl.|安排；计划|My plans have changed.|我的安排有变。|Have you got any plans for tonight?|hæv ju ɡɒt ˈeni plænz fə təˈnaɪt|你今晚有什么安排吗？|Have you got any plans for the weekend?|你周末有安排吗？
busy|ˈbɪzi|adj.|忙碌的|It's been a busy week.|这一周真忙。|I'm a bit busy right now.|aɪm ə bɪt ˈbɪzi raɪt naʊ|我现在有点忙。|I'm a bit busy right now. Can I call you later?|我这会儿有点忙，晚点打给你好吗？
free|friː|adj.|有空的|I'm free after six.|六点以后我有空。|When are you free?|wen ɑː ju friː|你什么时候有空？|When are you free for lunch?|你什么时候有空一起吃午饭？
fancy|ˈfænsi|v.|想要|I fancy something sweet.|我想吃点甜的。|Do you fancy a coffee?|du ju ˈfænsi ə ˈkɒfi|想喝杯咖啡吗？|Do you fancy going for a walk?|想出去散散步吗？
nearby|ˌnɪəˈbaɪ|adv.|在附近|I live nearby.|我住在附近。|Is there a café nearby?|ɪz ðeər ə ˈkæfeɪ ˌnɪəˈbaɪ|附近有咖啡馆吗？|Is there somewhere quiet nearby?|附近有安静点的地方吗？
postpone|pəˈspəʊn|v.|推迟|We had to postpone dinner.|我们只好把晚餐时间往后推。|Can we postpone it until Friday?|kæn wi pəˈspəʊn ɪt ənˈtɪl ˈfraɪdeɪ|我们能推迟到周五吗？|Can we postpone our trip until next month?|我们能把旅行推迟到下个月吗？
`]
];

export const LIFE_WORD_SCENE = '日常生活词汇';
export const LIFE_WORDS = [];
export const LIFE_PHRASES = [];

for (const [scene, text] of topics) {
  const rows = text.trim().split('\n').map(line => line.split('|'));
  const defaults = { source:'日常生活 · '+scene, sourceNote:'', notes:'', favorite:false, needsCheck:false, deletedAt:0 };
  for (const row of rows) {
    const [en,ipa,pos,zh,example,exampleZh,phrase,sounds,meaning,usage,translation] = row;
    const key = en.replace(/ /g, '-');
    const related = rows.filter(other => other !== row).map(([en,,,zh]) => ({ en, zh }));
    LIFE_WORDS.push({
      ...defaults, id:'life-word-'+key, module:'words', kind:'word', scene:LIFE_WORD_SCENE,
      en, ipa, pos, zh, example, exampleZh,
      wordStudy:{ pos, examples:[{ en:phrase, zh:meaning }], related }
    });
    LIFE_PHRASES.push({
      ...defaults, id:'life-phrase-'+key, module:'life', kind:'phrase', scene,
      en:phrase, ipa:sounds, zh:meaning, pos:'口语表达', example:usage, exampleZh:translation
    });
  }
}
