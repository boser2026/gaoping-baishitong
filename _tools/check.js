
(function(){
  "use strict";

  /* ===== 素材（平台托管，长期有效） ===== */
  var IMG = {
    tiefosi:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/V23nbKGTyo7O4kxsqlTcKNQMnBe",
    kaihua:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/MyVvbEkBKoYbqzxcOyPcA0vLnGe",
    yangtou:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/QSTqbrDlmooR3CxwC9kcEkJvnue",
    chongming:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/B7XCbvZrcoqPYIxmj5XcILPvnhb",
    erlang:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/WwqsbhS0CoBYpYxTI4hckWXGnab",
    changping:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/V4s0buvlrojAIgxKwadc6ZiLncg",
    lianghu:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/TKPcbDVM9osYmDxsWmFcihzwnbe",
    bangzi:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/WNy0bc4diobnGwxSkNecYq2bnoc",
    gbmap:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/ULsqboP4Nok4bbxQpqqcbKTInNc",
    shiwan:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/GkakbEx9Xogta3xIJI1cMFbUnOb"
  };
  var AUD = {
    fangyan:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/RlYvb7QMToNNTWxOsVbcjxtjnxd",
    yangtou:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/TyIYb5HcWoy4jjxa6LWcZbYwnIg",
    changping:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/FtzUbWvq2o4zwCx0nnKc2kxQnJe"
  };

  var CATS = ["史事","古建","非遗","民俗","人物","风物","地名","今朝"];
  var CATCOLOR = {
    "史事":"#9c2f24","古建":"#1f5d63","非遗":"#8a5a1f","民俗":"#6e4b8a",
    "人物":"#3d5a80","风物":"#8c6b2f","地名":"#4a6b52","今朝":"#b0472f"
  };
  var ERAS = [
    {k:"myth",n:"上古 · 传说"},
    {k:"geo",n:"山川 · 地理"},
    {k:"zhanguo",n:"战国 · 长平"},
    {k:"weijin",n:"魏晋 · 北魏"},
    {k:"tang",n:"隋唐"},
    {k:"song",n:"两宋"},
    {k:"jin",n:"金"},
    {k:"yuan",n:"元"},
    {k:"mingqing",n:"明清"},
    {k:"modern",n:"近现代"},
    {k:"today",n:"今朝"}
  ];

  var SRC = {
    gov:"https://www.sxgp.gov.cn/",
    govWenwu:"https://www.sxgp.gov.cn/xwzx_358/gptt_359/202412/t20241220_2077109.shtml",
    govShiku:"https://www.sxgp.gov.cn/xwzx_358/wjsd_1324/202506/t20250630_2161130.shtml",
    govGuobao:"https://www.sxgp.gov.cn/xwzx_358/jcdt_363/202610/t20261016_2402454.shtml",
    govZhenshihai:"https://www.sxgp.gov.cn/xwzx_358/gptt_359/202411/t20241127_2067121.shtml",
    govSanlian:"https://www.sxgp.gov.cn/zjgp/fjms_425/202407/t20240731_2014535.shtml",
    govFeiyi:"https://www.sxgp.gov.cn/xwzx_358/jcdt_363/202608/t20260826_2384651.shtml",
    govOpen:"http://sxgp.gov.cn/xxgk/gsgg_382/202504/t20250430_2137596.html",
    swwj:"https://wwj.shanxi.gov.cn/wwzy/wwlb/bkydww/qgzdwwbhdw/dlpgb/202109/t20210908_1980698.shtml",
    swwjList:"https://wwj.shanxi.gov.cn/wwzy/wwlb/bkydww/zh/202109/t20210908_1981994.shtml",
    sxbwy:"https://www.shanximuseum.com.cn/sxo/Uploads/Picture/2019/03/12/u5c8763f93b377.pdf",
    jcPlan:"https://xxgk.jcgov.gov.cn/jcsrmzf/zc/jszb/202502/P020250722554215677423.pdf",
    wlt:"https://wlt.shanxi.gov.cn/xwzx/sxdt/202412/t20241220_9724873.shtml",
    peopleErlang:"http://sx.people.com.cn/BIG5/n2/2025/0523/c189132-41237081.html",
    jcFeiyi:"https://www.jcgov.gov.cn/dtxx/ztzl/2023ncsmp/jcmpbzjc/csmpfy/csmpgjj/",
    hhNews:"https://jincheng.sxgov.cn/content/2026-10/16/content_13700963.htm"
  };

  /* ===== 条目数据 ===== */
  var DATA = [
    {
      id:"yandi", title:"炎帝故里：神农尝百草、种五谷", cat:"民俗", era:"myth",
      eraNote:"上古 · 传说", place:"高平 · 神农镇羊头山",
      media:["text"],
      summary:"羊头山巅巨石形似羊首，传说是神农炎帝尝百草、种五谷之地，山下村落至今以“神农”为名。",
      body:[
        "高平被称作神农炎帝故里。羊头山因山巅巨石形似羊首得名，山上有神农城、神农庙、五谷畦等遗迹与传说，环山村落至今仍以“神农”为名。",
        "祭祖没有断过。高平已连续举办九届“海峡两岸同胞神农炎帝故里民间交流活动”，“问祖炎帝、祈福高平”成了这座城最外显的一张脸。",
        "传说里神农在夜晚成亲，高平人至今保留着晚上吃婚宴的习俗——神话落到饭桌上，就成了日子。"
      ],
      tags:["炎帝","神农","羊头山","祭典","故里"], src:{n:"山西省文化和旅游厅",u:SRC.wlt}
    },
    {
      id:"yangtou-shiku", title:"羊头山石窟：北魏迁洛路上的石上佛国", cat:"古建", era:"weijin",
      eraNote:"北魏太和年间起 · 隋唐续凿", place:"高平 · 神农镇羊头山",
      media:["text","image","audio"],
      img:IMG.yangtou, imgCap:"羊头山石窟群：一石开三窟，龛像散落山间，北魏至唐陆续开凿。",
      audio:AUD.yangtou, audioTitle:"声音 · 羊头山导览（AI 旁白）",
      summary:"一石开三窟，佛像秀骨清像、褒衣博带；是北魏由平城迁洛阳途中佛教东传的节点。",
      body:[
        "羊头山石窟始凿于北魏太和年间，隋唐屡有增建，是国保单位。北魏洞窟多为一石开三窟，门外两侧雕二力士或二立佛，窟内雕一佛或三佛。",
        "六号窟佛像宽肩细腰、着袒右肩袈裟，衣缘饰折带纹，与云冈二期风格一致；五号窟南壁大龛“二佛并坐”，呼应《法华经》释迦、多宝共说法；一号窟唐代大龛主尊体态丰腴，一佛二弟子二菩萨二天王。",
        "它不在崖壁上，而是掩映在绿荫里、点缀于山间——爬山的每一段路，都可能撞见一个窟。这是羊头山与云冈、龙门最不同的地方。",
        "门楣的忍冬纹、残存力士足踏狮象的造型，把印度佛教象征与中国门神传统揉在了一起；而褒衣博带的衣纹，则记着孝文帝汉化改革留下的审美印记。"
      ],
      tags:["羊头山","石窟","北魏","云冈","造像","国保"], src:{n:"高平市人民政府网 · 在羊头山寻石窟中的文明印记",u:SRC.govShiku}
    },
    {
      id:"geography", title:"四周环山，中间一马平川", cat:"地名", era:"geo",
      eraNote:"地理 · 上党盆地", place:"高平 · 丹河两岸",
      media:["text"],
      summary:"“高平”二字就是地形：四周环山、中间平川，丹河穿境，全境是一个被太行托起的小盆地。",
      body:[
        "高平位于山西东南部，地处上党盆地中央。县名很形象——四周环山，中间一马平川，丹河自北向南穿过。",
        "这种地形解释了它为什么总是战场：北接长治、南通晋城，东西两山夹一条河谷，谁控住这条谷地，谁就掐住了上党。",
        "今日高平辖域内登记在册的不可移动文物 1574 处，平均每平方公里约 1.7 处。"
      ],
      tags:["地理","上党盆地","丹河","太行"], src:{n:"高平市人民政府网",u:SRC.govZhenshihai}
    },
    {
      id:"changping-war", title:"长平之战：纸上谈兵的战场", cat:"史事", era:"zhanguo",
      eraNote:"战国 · 公元前260年", place:"高平 · 丹河两岸",
      media:["text"],
      summary:"秦赵为争上党陈兵近百万，赵括代廉颇、四十余万赵卒降秦被坑杀，战国最惨烈的一战。",
      body:[
        "公元前 262 年，秦取韩之野王，切断上党与韩本土的联系。上党郡守冯亭不愿降秦，把十七座城献给赵国；赵孝成王受地，派廉颇驻守长平。",
        "公元前 260 年，秦将王龁攻赵，赵以赵括代廉颇。赵括改守为攻，被白起分割包围，断粮四十六天，突围时中箭而死，赵军降。",
        "白起“挟诈而尽坑杀之”，只放回二百四十名年幼者。《史记》记：前后斩首虏四十五万人。这场仗打完，赵国再没能缓过来；四十年后，秦统一中国。"
      ],
      tags:["长平之战","白起","赵括","廉颇","纸上谈兵","上党"], src:{n:"晋城市人民政府 · 长平之战遗址保护规划",u:SRC.jcPlan}
    },
    {
      id:"changping-site", title:"长平之战遗址与百里长城", cat:"地名", era:"zhanguo",
      eraNote:"战国 · 遗址", place:"高平 · 丹河两岸 30 公里",
      media:["text"],
      summary:"西起骷髅山、东到鸿家沟，北起丹朱岭、南到米山，长约 30 公里，1986 年列为省保。",
      body:[
        "遗址范围广阔：西起头颅山、马鞍壑，东至鸿家沟、邢村，宽约十余里；北起丹朱岭，南至米山，长三十余公里，横跨丹河两岸的河谷村落。",
        "秦军为断赵军粮道和援军所筑的长城（又称秦垒），西起丹朱岭，经关和岭、羊头山，东到陵川马鞍山，蜿蜒百余里，残迹尚存。",
        "第二次全国文物普查在这一带调查发现尸骨坑 18 处；2024—2040 年保护规划已编制，一号坑就地建馆，其余多处回填或尚未揭露。"
      ],
      tags:["遗址","百里长城","秦垒","省保","丹朱岭"], src:{n:"晋城市人民政府 · 长平之战遗址保护规划",u:SRC.jcPlan}
    },
    {
      id:"yonglu", title:"永录一号尸骨坑：1995 年，梨园里的发现", cat:"史事", era:"modern",
      eraNote:"1995 年 · 考古发掘", place:"高平 · 永录村将军岭",
      media:["text","image","audio"],
      img:IMG.changping, imgCap:"长平之战纪念馆内原址保护的一号尸骨坑，白骨层层叠压，隔着玻璃可见。",
      audio:AUD.changping, audioTitle:"声音 · 长平，一九九五（AI 旁白）",
      summary:"村民刨地挖出成堆白骨；坑长 11 米、宽 5 米，埋约 130 余个体，多为青壮年男性。",
      body:[
        "1995 年春，永录村村民李珠孩在自家梨园（一说承包地）刨地，挖出大量人骨，还翻出一串长满铜绿的钱币，不少骨头上带着箭头。消息当天就报到了市文化局和博物馆。",
        "同年 10 月至 12 月，山西省考古研究所、晋城市文化局、高平市博物馆联合对一号坑进行抢救性发掘——这是长平之战遗址的首次正式考古发掘。",
        "坑长 11 米、宽 5 米、深 1.2 米，人骨无规则层层叠压，约 130 余个个体，全为男性、以青壮年为主。出土刀币 17 枚、铜镞 2 件、铜带钩、铁带钩、铁簪、陶盆口沿残片。",
        "发掘简报指出：近半数个体头骨无躯体或头与躯干分离，14 具头骨有钝器、刃器、石块造成的创伤，其中至少 7 具为致命伤——“坑杀”并不等于全部活埋，更多人死于杀戮之后的掩埋。",
        "史书上冰冷的数字，第一次变成了眼前的现实。"
      ],
      tags:["尸骨坑","考古","1995","赵卒","永录","李珠孩"], src:{n:"山西博物院 · 永录1号尸骨坑发掘简报",u:SRC.sxbwy}
    },
    {
      id:"memorial", title:"长平之战纪念馆：把两千两百年留在原地", cat:"今朝", era:"modern",
      eraNote:"1995 年后 · 原址建馆", place:"高平 · 永录",
      media:["text"],
      summary:"一号尸骨坑原址保护，展厅地面就是玻璃，观众俯身可见层层白骨。",
      body:[
        "纪念馆直接建在一号坑之上，尸骨坑原样保留在展厅地下，观众隔着玻璃俯看，脚下就是公元前三世纪的现场。",
        "展陈分“战国烽烟”“长平之战”“长平遗址”“历史遗珍”四部分，铜镞、刀币、带钩与骨骼标本一并陈列。",
        "馆不大，走出来往往很久不说话——这是高平最安静、也最重的一处地方。"
      ],
      tags:["纪念馆","原址","展陈","研学","永录"], src:{n:"高平市人民政府网",u:SRC.govGuobao}
    },
    {
      id:"kulou", title:"骷髅庙：国内唯一祭祀战争亡灵的庙", cat:"古建", era:"tang",
      eraNote:"唐创建 · 现存清代遗构", place:"高平 · 谷口村",
      media:["text"],
      summary:"谷口又名杀谷、哭头、省冤谷；庙里供的不是神佛，是长平之役死去的无名将士。",
      body:[
        "谷口村，相传就是当年坑杀赵卒的地方，古称杀谷，又叫哭头、省冤谷。村里这座骷髅庙创建于唐代，现存建筑为清代遗构。",
        "它可能是国内唯一一座专门祭祀战争亡灵的庙：正殿里没有佛、没有神仙，供的是那场仗里死掉的无名之人。",
        "两千多年过去，地名没散，香火也没断。高平人用一座庙，替历史收了个尾。"
      ],
      tags:["骷髅庙","谷口","杀谷","亡灵","唐"], src:{n:"晋城市人民政府 · 长平之战遗址保护规划",u:SRC.jcPlan}
    },
    {
      id:"placenames", title:"地名里的长平：围城、赵庄、箭头、徘徊", cat:"地名", era:"zhanguo",
      eraNote:"战国 · 沿用至今", place:"高平 · 城北、城西村落",
      media:["text"],
      summary:"围城传为赵括被围处，赵庄传为收葬赵括处，箭头、三甲、企甲院、徘徊、空仓岭皆因战得名。",
      body:[
        "围城村，相传是赵军被围、赵括战死的地方；赵庄村，相传是当地人把赵括遗体偷回安葬的村子；箭头、三甲、企甲院、徘徊、康营、谷口，名字本身就是战报。",
        "山头也留着军事记忆：空仓岭（秦军伪装的空粮仓）、白起台、将军岭、营防岭、廉颇屯，一处一名，一名一段。",
        "两千两百年了，高平人每天还在说这些名字——历史不是过去，历史就是地址。"
      ],
      tags:["地名","围城","赵庄","空仓岭","白起台","廉颇屯"], src:{n:"高平市人民政府网",u:SRC.govZhenshihai}
    },
    {
      id:"history-name", title:"泫氏 · 长平 · 高平：一个县名的两千年", cat:"地名", era:"zhanguo",
      eraNote:"春秋—今 · 建置沿革", place:"高平",
      media:["text"],
      summary:"春秋称泫氏，战国称长平，北魏至今称高平；“高平”之名已延续近 1500 年。",
      body:[
        "高平的历史可以按名字数：春秋时称泫氏，战国时称长平，北魏以后一直叫高平。",
        "“长平”这个名字，因为一场战役被写进所有中国历史课本；“高平”则因为地形被叫了一千五百年——四周高、中间平。",
        "今天的城区主干道叫炎帝大道，广场叫长平广场，镇叫神农镇。三个名字，分别对应神话、战事与地理，正好是这座城的三层年轮。"
      ],
      tags:["泫氏","长平","建置","沿革","县名"], src:{n:"山西省文化和旅游厅",u:SRC.wlt}
    },
    {
      id:"lianpo-zhaokuo", title:"廉颇与赵括：一个筑垒，一个突围", cat:"人物", era:"zhanguo",
      eraNote:"战国 · 公元前 3 世纪", place:"高平 · 长平",
      media:["text"],
      summary:"廉颇坚守三年不失，赵括接任即改守为攻，四十六天后全军覆没。",
      body:[
        "廉颇到长平后做的第一件事是筑垒：百里石长城、营防岭一线，坚壁不出，与秦军耗了将近三年。秦军攻不动，只好去邯郸散布谣言。",
        "赵孝成王急于求胜，以赵括代廉颇。赵括熟读兵书，改守为攻，被白起以奇兵分割、断粮四十六天。他率精锐突围，被乱箭射死。",
        "“纸上谈兵”这个成语因此而生。站在高平看，这不是一个笑话，而是一条河谷里四十五万人的结局。"
      ],
      tags:["廉颇","赵括","纸上谈兵","长平"], src:{n:"晋城市人民政府 · 长平之战遗址保护规划",u:SRC.jcPlan}
    },
    {
      id:"baiqi", title:"白起：赢了战争，输了名声", cat:"人物", era:"zhanguo",
      eraNote:"战国 · 秦国", place:"高平 · 长平",
      media:["text"],
      summary:"秦军主将，坑杀赵降卒四十余万；后因功高被赐死，自刎前说“我固当死”。",
      body:[
        "白起，秦国郿人，战国四大名将之首。长平之战中，他以诱敌、分割、断粮层层设套，全歼赵军主力。",
        "战后他主张乘胜灭赵，被范雎所阻，君臣生隙，最终被赐死于杜邮。临死前他说：长平之战，赵卒降者数十万人，我诈而尽坑之，是足以死。",
        "高平人把对这段历史的记忆做成了食物——烧豆腐叫“吃白起”，白起在餐桌上被吃了两千多年。"
      ],
      tags:["白起","秦将","坑杀","杜邮"], src:{n:"晋城市人民政府 · 长平之战遗址保护规划",u:SRC.jcPlan}
    },
    {
      id:"chongming", title:"崇明寺中佛殿：全国唯一的“断梁”", cat:"古建", era:"song",
      eraNote:"北宋开宝四年（971）", place:"高平 · 河西镇郭家庄圣佛山东麓",
      media:["text","image"],
      img:IMG.chongming, imgCap:"崇明寺中佛殿梁架：两根木料对接承托屋架，这就是孤例“断梁”结构。",
      summary:"国内现存最早的宋代木构之一，双抄双下昂斗拱带唐风，被称作“小佛光寺东大殿”。",
      body:[
        "崇明寺原名狼古寺，距城东南十五公里，坐落圣佛山东麓。中佛殿创建于北宋开宝四年（971），面阔三间，是国内现存最早的宋代木构建筑之一。",
        "最惊人的是斗拱：双抄双下昂，硕大雄健，与五台山佛光寺东大殿、平遥镇国寺万佛殿一脉相承，是《营造法式》颁布前同类做法的重要例证，国内仅存九处。",
        "殿内承载屋架的大梁，竟是两根不算粗的木料对接而成——学者称为“断梁”，小材大用，全国孤例。至今没人能完全确定：是当时找不到那么长的梁，还是工匠觉得没必要。",
        "寺内现存山门、中佛殿、后殿及东西配殿厢庑；中佛殿宋构，后殿元建明修，其余为清代。免费开放，需在“高平文物”公众号预约。"
      ],
      tags:["崇明寺","断梁","宋代","斗拱","国保","营造法式"], src:{n:"高平市人民政府网",u:SRC.govSanlian}
    },
    {
      id:"kaihua", title:"开化寺：一殿宋构、一壁宋画", cat:"古建", era:"song",
      eraNote:"北宋熙宁六年（1073）· 壁画 1092—1096", place:"高平 · 陈区镇王村舍利山",
      media:["text","image"],
      img:IMG.kaihua, imgCap:"开化寺大雄宝殿西壁《大方便佛报恩经》变相，北宋元祐至绍圣年间绘制，面积约 88 平方米。",
      summary:"大雄宝殿北宋熙宁六年建，殿内壁画 88 平方米，是我国现存面积最大的宋代寺观壁画。",
      body:[
        "开化寺在城东北十七公里的舍利山腰间，寺院始建于唐末，大雄宝殿建于北宋熙宁六年（1073），是国保。",
        "殿内东、西、北三壁满绘壁画，总面积约 88.68 平方米，绘于北宋元祐七年至绍圣三年（1092—1096），画师名叫郭发。西壁《大方便佛报恩经》、东壁《华严经》、东扆壁《观弥勒菩萨上生兜率天经》。",
        "画里最多的是人：渔翁、官吏、商贾、宫廷贵人、乡野农夫，市井生活被一笔一笔留在墙上，所以它被叫作“壁画上的清明上河图”。",
        "一殿之内，宋构、宋画、宋彩绘三绝并存。免费开放，需预约。"
      ],
      tags:["开化寺","壁画","宋代","郭发","国保","舍利山"], src:{n:"高平市人民政府网",u:SRC.govGuobao}
    },
    {
      id:"guofa", title:"郭发：把宋代画在墙上的人", cat:"人物", era:"song",
      eraNote:"北宋 · 1092—1096", place:"高平 · 开化寺",
      media:["text"],
      summary:"开化寺壁画上有他的题名——一个留下姓名的北宋民间画师，史上再无别的记载。",
      body:[
        "开化寺壁画的题记里留下了画师的名字：郭发。此外，关于他的一切都空白——生卒、师承、作品，全无。",
        "他用四年时间，在舍利山一座乡间佛殿的四壁上，画出了佛国与人间：宫廷宴饮、农人耕作、船工拉纤、市井买卖，八十八平方米，人物数以百计。",
        "在敦煌、在永乐宫，我们记住的是朝代；在开化寺，我们还能记住一个人名。"
      ],
      tags:["郭发","画师","壁画","北宋","题记"], src:{n:"高平市人民政府网",u:SRC.govGuobao}
    },
    {
      id:"youxian", title:"游仙寺毗卢殿：宋构里的“批竹昂”", cat:"古建", era:"song",
      eraNote:"北宋淳化—康定（990—1041）", place:"高平 · 河西镇宰李村",
      media:["text"],
      summary:"北宋前期的毗卢殿，昂头尖长如批竹，与开化寺、青莲寺同期做法一脉相承。",
      body:[
        "游仙寺在城西南的宰李村，中轴线上毗卢殿为北宋淳化至康定年间遗构，是晋东南宋代木构的重要标本。",
        "它的斗拱昂头长而尖，是典型的“批竹昂”做法，与开化寺大雄宝殿、泽州青莲寺大雄宝殿属于同一个技术谱系——晋东南宋构的“地方做法”由此看得清清楚楚。",
        "寺内还有金、明、清各代建筑与碑刻，是一处可以按年轮读的寺院。"
      ],
      tags:["游仙寺","毗卢殿","北宋","批竹昂","国保"], src:{n:"山西省文物局 · 国保名录",u:SRC.swwjList}
    },
    {
      id:"dazhou", title:"大周村：一个村里装着宋、元、清三代", cat:"古建", era:"song",
      eraNote:"宋至清 · 建筑群", place:"高平 · 马村镇大周村",
      media:["text"],
      summary:"资圣寺毗卢殿北宋元丰五年（1082），汤帝庙元代，加上明清民居，一处国保涵盖三代。",
      body:[
        "大周村古寺庙建筑群是第七批国保，时代跨度标为“宋至清”。资圣寺毗卢殿建于北宋元丰五年（1082），昂头下伸很长，与开化寺、青莲寺同期做法相似。",
        "村里的汤帝庙创建于元代，与资圣寺一起构成村落信仰中心；周围是成片的明清民居。",
        "高平很多村子都是这种结构：庙在中间，戏台对着庙，人家围着庙住——神、戏、人共处一个院子，这是晋东南村落的标准格局。"
      ],
      tags:["大周村","资圣寺","汤帝庙","宋代","国保"], src:{n:"山西省文物局 · 国保名录",u:SRC.swwjList}
    },
    {
      id:"erlang", title:"王报二郎庙戏台：中国现存最早的戏台", cat:"古建", era:"jin",
      eraNote:"金大定二十三年（1183）", place:"高平 · 寺庄镇王报村",
      media:["text","image"],
      img:IMG.erlang, imgCap:"王报村二郎庙金代戏台，单檐歇山九脊顶，山花朝前，台基束腰刻有金大定二十三年题记。",
      summary:"面阔一间的金代舞亭，把中国戏曲有实物可证的舞台史往前推了近百年。",
      body:[
        "二郎庙在城西北八点五公里的王报村北山岗上，一进院落，中轴线上依次是戏台、献殿、正殿。庙创建年代不详，唐代已存，现存戏台为金代遗构。",
        "戏台面阔一间、进深四椽，单檐歇山九脊顶，山花朝前。台基高 1.1 米，束腰石上刻有金代大定年间的题记，学界一般即定为大定二十三年（1183）——这是它断代的确证。",
        "四根角柱从左到右是桑木、枣木、荆木、柿子木，八百多年还挺直；斗拱直接承托屋面，不用梁架，是这座戏台的独创。",
        "古时没有扩音，台基下埋着数口陶缸，三面厚墙围合，声音被拢住再反向前台——宋金工匠已经在做声学设计。",
        "在它被发现之前，学界普遍认为中国戏曲成熟于元代；一座村庙戏台，把实物证据推前了近百年。"
      ],
      tags:["二郎庙","戏台","金代","戏曲","声学","国保"], src:{n:"人民网山西频道 · 国宝山西映像高平",u:SRC.peopleErlang}
    },
    {
      id:"xilimen", title:"西李门二仙庙：金代献殿的须弥座", cat:"古建", era:"jin",
      eraNote:"金正隆二年（1157）", place:"高平 · 河西镇西李门村",
      media:["text"],
      summary:"正殿金正隆二年建，殿前残存的献殿须弥座是金代石作精品，二仙信仰的典型坛庙。",
      body:[
        "二仙信仰流行于晋东南，供的是乐氏二女，求雨、求子、求平安都找她们。高平一带二仙庙极多，西李门这座是国保。",
        "正殿建于金正隆二年（1157），殿前残存的献殿须弥座为金代遗构，束腰雕饰精细，是研究金代石作的标尺。",
        "高平的二仙庙、三嵕庙、崔府君庙平面布局高度相似：山门带二层戏台，过献殿，到正殿，两侧配殿厢房——一条中轴线，把信仰和娱乐串在一起。"
      ],
      tags:["二仙庙","金代","献殿","须弥座","民间信仰"], src:{n:"山西省文物局 · 国保名录",u:SRC.swwjList}
    },
    {
      id:"jishi", title:"姬氏民居：中国最早的木结构民间住宅", cat:"古建", era:"yuan",
      eraNote:"元 · 至元三十一年（1294）题记", place:"高平 · 陈区镇中庄村",
      media:["text"],
      summary:"一座元代农舍，梁架题记清楚，是我国现存最早的木结构民居建筑。",
      body:[
        "姬氏民居是一处元代民宅，门墩石上刻有“大元国至元三十一年”题记，是国内现存最早的木结构民间住宅建筑，第四批国保。",
        "它不宏大：三间正房，梁架简朴。但正因为普通，它比宫殿更珍贵——中国建筑史里，“老百姓住的房子”长期是缺页。",
        "高平的国保里有四个“全国之最”，这是其中一个，也是最不起眼的一个。"
      ],
      tags:["姬氏民居","元代","民居","全国之最","国保"], src:{n:"高平市人民政府网",u:SRC.govWenwu}
    },
    {
      id:"qingmeng", title:"清梦观：山顶上的道观", cat:"古建", era:"yuan",
      eraNote:"元至清 · 道教建筑", place:"高平 · 陈区镇中庄村",
      media:["text"],
      summary:"元代创建的道观，中轴递进、殿宇层叠，是高平“道观占山顶”选址规律的标本。",
      body:[
        "清梦观始建于元代，明、清续修，是一处格局完整的道教建筑群。",
        "高平的古建选址有规律：寺院多在半山腰，靠岭面沟；道观多在山顶最高处；庙宇围着村庄或在村路旁，做村社的信仰与娱乐中心。清梦观就是第二条的样本。",
        "把佛寺、道观、村庙放在一张地图上看，高平几乎是一部立体的中国民间信仰志。"
      ],
      tags:["清梦观","道观","元代","选址","国保"], src:{n:"高平市人民政府网",u:SRC.govSanlian}
    },
    {
      id:"guzhongmiao", title:"古中庙：元代无梁殿与莲花藻井", cat:"古建", era:"yuan",
      eraNote:"元至清 · 炎帝中庙", place:"高平 · 神农镇",
      media:["text"],
      summary:"保存罕见的元代无梁殿，殿顶藻井层层收进，仰头看正如一朵绽开的莲花。",
      body:[
        "古中庙又称炎帝中庙，与羊头山炎帝庙、下台村炎帝庙构成高平炎帝祭祀的庙群体系。",
        "庙内保存有罕见的元代无梁殿，不用梁架，以砖拱与斗拱承托；殿顶藻井层层叠涩收进，仰头望去像一朵绽开的莲花。",
        "高平的炎帝信仰不是一处孤庙，而是一整套：上庙、中庙、下庙，加上每年祭典，构成完整的祭祖空间。"
      ],
      tags:["古中庙","炎帝","无梁殿","藻井","元代"], src:{n:"高平市人民政府网",u:SRC.govZhenshihai}
    },
    {
      id:"dinglin", title:"定林寺：依山而建的殿阁楼亭", cat:"古建", era:"yuan",
      eraNote:"元至清 · 雷音殿", place:"高平 · 米山镇大粮山",
      media:["text"],
      summary:"大粮山腰的古寺，山门、雷音殿、东西配殿顺山势层叠，高平“深山藏古寺”的代表。",
      body:[
        "定林寺在大粮山腰，依山势而建，殿阁楼亭高低错落，从山门望进去，一进比一进高。",
        "寺内雷音殿为元代遗构，其余多为明清重修，是第七批国保。大粮山相传是廉颇屯粮处，山名本身也是长平之战的一枚注脚。",
        "站在寺前平台上，能看见丹河河谷——当年赵军的大营，就在这条谷地里。"
      ],
      tags:["定林寺","雷音殿","大粮山","元代","国保"], src:{n:"高平市人民政府网",u:SRC.govWenwu}
    },
    {
      id:"lianghu", title:"良户古村与玉虚观：太行民居活化石", cat:"古建", era:"yuan",
      eraNote:"元至清 · 中国历史文化名村", place:"高平 · 原村乡良户村",
      media:["text","image"],
      img:IMG.lianghu, imgCap:"良户村侍郎府内院，清代官宅格局完整，砖木石三雕俱在。",
      summary:"一千五百年的古村，三十余处元明清院落，村中玉虚观为元代道教建筑、国保。",
      body:[
        "良户村始建可追溯到东晋十六国时期，村名取自最早迁来的田、郭“两户人家”的谐音。明清两代，这里是泽潞商帮的一个节点，村前就是高平通往沁水的官道。",
        "村内完整保留三十余处元明清院落，公共神庙十几座，其中玉虚观为元代道教建筑，是国保；村中“侍郎府”为清代官宅，主院四进，带偏院、书房院、账房院，是一套完整的功能配置。",
        "良户是中国历史文化名村、中国传统村落。它没有大门票，也没有把原住民迁走——院子里还晒着玉米，这是它最值钱的地方。"
      ],
      tags:["良户","玉虚观","古村","侍郎府","历史文化名村"], src:{n:"高平市人民政府网",u:SRC.govWenwu}
    },
    {
      id:"tiefosi", title:"铁佛寺：二十四诸天，一堂明塑之冠", cat:"古建", era:"mingqing",
      eraNote:"明清 · 正殿彩塑", place:"高平 · 米山镇米西村",
      media:["text","image"],
      img:IMG.tiefosi, imgCap:"铁佛寺正殿内环绕四壁的二十四诸天彩塑，高两米有余，甲胄、飘带、须发皆以铁丝造型。",
      summary:"狭小殿内挤着 28 尊塑像，二十四诸天以木为骨、以泥为身、铁丝造型，气势逼人。",
      body:[
        "铁佛寺在米山镇米西村上西门街，因金大定七年（1167）归安铁佛一尊得名，现存建筑为明清。",
        "正殿内现存释迦牟尼、观音、文殊、普贤与二十四诸天等 28 尊塑像。二十四诸天环绕四壁，立于一米多高的砖台上，高两米有余：有男有女，有文有武，有的眼珠突出，有的头发倒竖，有的铠甲护身，有的袒膊赤足。",
        "其核心做法是“以木为骨、以泥为身、铁丝造型”——飘带、须发、火焰全用铁丝牵出，再上泥上彩，所以在极小的空间里做出了极大的动势。",
        "2017 年修缮时，在东侧内柱发现明代题记，记载信男涉须一家捐资塑装当阳佛并二大菩萨，可定彩塑为明代。《黑神话：悟空》之后，这里是高平最需要排队的院子。"
      ],
      tags:["铁佛寺","二十四诸天","彩塑","明代","黑神话悟空","国保"], src:{n:"高平市人民政府网",u:SRC.govGuobao}
    },
    {
      id:"guobao22", title:"22 处国保：一个县级市的古建密度", cat:"古建", era:"today",
      eraNote:"现存 · 数据", place:"高平全域",
      media:["text","image"],
      img:IMG.gbmap, imgCap:"高平 22 处全国重点文物保护单位分布示意图（据高平市人民政府网公开资料）。",
      summary:"1574 处不可移动文物、22 处国保、22 处省保、5 个中国历史文化名村、61 个中国传统村落。",
      body:[
        "高平现有登记在册的不可移动文物 1574 处，平均每平方公里约 1.7 处；全国重点文物保护单位 22 处，山西省重点文物保护单位 22 处。",
        "这 22 处国保是：姬氏民居、崇明寺、开化寺、游仙寺、定林寺、西李门二仙庙、中坪二仙宫、二郎庙、清梦观、古中庙、团东清化寺、铁佛寺、三王村三嵕庙、嘉祥寺、大周村古寺庙建筑群、董峰万寿宫、仙翁庙、建南济渎庙、石末宣圣庙、良户玉虚观、南庄玉皇庙、羊头山石窟。",
        "一个县级市，宋金时期的古建筑数量超过长江以南所有地区的总和。这不是夸张，是文物普查的数字。",
        "“中国古建博物馆”这个称号，落在别处是比喻，落在高平是描述。"
      ],
      tags:["国保","22处","古建博物馆","文物","省保"], src:{n:"高平市人民政府网",u:SRC.govWenwu}
    },
    {
      id:"four-best", title:"四个“全国之最”，都在高平", cat:"古建", era:"today",
      eraNote:"现存 · 四项纪录", place:"高平",
      media:["text"],
      summary:"最早的戏台、唯一的断梁、最完整的宋代壁画、最早的木构民居——四项纪录同在一县。",
      body:[
        "其一，王报二郎庙金代戏台（1183），我国现存年代最早的戏台。",
        "其二，崇明寺中佛殿断梁结构，我国目前发现的唯一实例。",
        "其三，开化寺壁画，我国古代建筑中保存最完整、面积最大的宋代寺观壁画。",
        "其四，姬氏民居，我国现存最早的木结构民间住宅建筑。",
        "四项纪录，分散在四个村子，彼此相距不过十几公里。高平人自己也说：屋子虽小，都是国宝。"
      ],
      tags:["全国之最","戏台","断梁","壁画","民居"], src:{n:"高平市人民政府网",u:SRC.govWenwu}
    },
    {
      id:"villages", title:"5 个名村，61 个传统村落", cat:"今朝", era:"today",
      eraNote:"现存 · 村落", place:"高平全域",
      media:["text"],
      summary:"高平有 5 个中国历史文化名村、61 个中国传统村落，明清建筑其实就是当地人的日常住宅。",
      body:[
        "很多高平人至今住在明清院子里——这不是景区，是家。",
        "全市有中国历史文化名村 5 个、中国传统村落 61 个。良户、苏庄、伯方、北庄、中庙、釜山等村，近年陆续做了活化利用。",
        "对看惯了“空心古村”的人来说，高平最特别的一点是：古建在这里是活的，门口晒着粮，院里停着电动车。"
      ],
      tags:["名村","传统村落","良户","苏庄","活化"], src:{n:"高平市人民政府网",u:SRC.govWenwu}
    },
    {
      id:"village-temple", title:"村村有庙，村村有戏台", cat:"民俗", era:"mingqing",
      eraNote:"明清以来 · 庙会传统", place:"高平 · 各村",
      media:["text"],
      summary:"“北殿堂、南舞台”，庙会从正月排到十月；焦河炎帝庙戏台墙上还留着道光年间的戏班名。",
      body:[
        "已退休的高平市博物馆前馆长常四龙，把高平古建的规律总结成八个字：村村有庙，村村有戏台；再加一句方位——北殿堂，南舞台。",
        "庙会从正月一直排到十月，几乎每个月都有，后来庙会又变成物资交流大会。唱戏是庙会的核心，戏台就建在山门背面，倒座朝北，正对大殿。",
        "焦河村炎帝庙山门二楼的戏台墙上，留下过许多戏班的名字和剧目。墙面后来被粉刷破坏，但模糊的字迹里还能认出道光年间的“长庆班”、咸丰年间的“仁义班”。",
        "一面墙，就是一份清代的演出档案。"
      ],
      tags:["庙会","戏台","戏班","长庆班","仁义班","社火"], src:{n:"高平市人民政府网 · 三联生活周刊专题",u:SRC.govSanlian}
    },
    {
      id:"bangzi", title:"上党梆子：村村有戏台，人人爱梆子", cat:"非遗", era:"mingqing",
      eraNote:"国家级非遗 · 地方剧种", place:"高平 · 晋城各县",
      media:["text","image"],
      img:IMG.bangzi, imgCap:"上党梆子舞台演出。高平被称为“上党梆子之乡”，培养了 5 位中国戏剧梅花奖获得者。",
      summary:"国家级非遗，唱腔粗犷豪迈、金戈铁马；高平出了 5 位梅花奖演员。",
      body:[
        "上党梆子是山西四大梆子之一，国家级非物质文化遗产，流布于晋城各县。唱腔高亢、锣鼓沉重，最适合唱打仗和公案——《三关排宴》《秦香莲》都是常演剧目。",
        "高平被称作“上党梆子之乡”：村村有戏台、人人爱梆子，先后培养出 5 位中国戏剧奖·梅花表演奖获得者。",
        "二郎庙那座 1183 年的金代戏台，八百多年后仍是村里唱戏的地方——每年农历七月二十五，老戏台上还会响锣。"
      ],
      tags:["上党梆子","戏曲","非遗","梅花奖","梆子"], src:{n:"晋城市人民政府 · 非遗名录",u:SRC.jcFeiyi}
    },
    {
      id:"luchou", title:"潞绸织造：一匹绸子的三百年", cat:"非遗", era:"mingqing",
      eraNote:"国家级非遗 · 蚕丝织造技艺", place:"高平及周边",
      media:["text"],
      summary:"“潞绸”曾与杭缎、蜀锦齐名；蚕丝织造技艺（潞绸织造技艺）为国家级非遗项目。",
      body:[
        "潞绸因潞安府得名，明清时与杭缎、蜀锦齐名，是山西最重要的手工业品之一。高平及周边是核心产区。",
        "“蚕丝织造技艺（潞绸织造技艺）”列入国家级非物质文化遗产代表性项目名录，保护单位为山西潞安府潞绸织造集团；此前为山西吉利尔潞绸集团，代表性传承人李建华。",
        "今天的潞绸被列入高平“五彩农业”中的“彩”——黄的梨、红的薯、绿的菜、彩的潞绸。一匹绸子，接上了产业。"
      ],
      tags:["潞绸","丝绸","织造","非遗","五彩农业"], src:{n:"高平市人民政府网 · 国家级非遗保护单位调整",u:SRC.govFeiyi}
    },
    {
      id:"xiuhuo", title:"高平绣活：针脚里的民间美术", cat:"非遗", era:"today",
      eraNote:"国家级非遗 · 传统美术", place:"高平",
      media:["text"],
      summary:"第二批国家级非遗，保护单位高平市文化馆，传承人赵翠林等；凤林刺绣是其代表。",
      body:[
        "高平绣活是第二批国家级非物质文化遗产代表性项目（传统美术类），保护单位为高平市文化馆，代表性传承人有赵翠林、程红梅、李慧珍等。",
        "它以平针、打籽、盘金等技法为主，题材多为花鸟、瑞兽、戏曲人物，过去用于婚嫁枕顶、门帘、童帽，如今更多进入文创与展陈。",
        "凤林刺绣的《富贵双鸣图》《如意金狮》曾随高平文旅走進高校展台——绣活正在从炕头走向展柜。"
      ],
      tags:["绣活","刺绣","非遗","赵翠林","凤林"], src:{n:"晋城市人民政府 · 非遗名录",u:SRC.jcFeiyi}
    },
    {
      id:"wushi", title:"武氏正骨疗法：一门四代的手上功夫", cat:"非遗", era:"today",
      eraNote:"国家级非遗 · 传统医药", place:"高平",
      media:["text"],
      summary:"第三批国家级非遗，保护单位为高平武承谋骨伤专科医院，以手法复位见长。",
      body:[
        "武氏正骨疗法是第三批国家级非物质文化遗产代表性项目（传统医药类），保护单位为高平武承谋骨伤专科医院，代表性传承人有武承谋、武天宝、武仙娥。",
        "它以手法整复、小夹板固定为主，强调“能手法不手术”，在晋东南民间有很高的信任度。",
        "一门手艺，四代人，守着同一套手法——这是非遗里最不容易被拍成短视频、却最救人的一类。"
      ],
      tags:["武氏正骨","非遗","传统医药","骨伤"], src:{n:"晋城市人民政府 · 非遗名录",u:SRC.jcFeiyi}
    },
    {
      id:"fahua", title:"珐华器：山西三宝之一", cat:"非遗", era:"mingqing",
      eraNote:"明清 · 传统技艺", place:"高平 · 晋东南",
      media:["text"],
      summary:"以沥粉勾勒、低温釉烧成的陶胎装饰器，釉色晶莹，与平遥推光漆、绛州澄泥砚并称山西三宝。",
      body:[
        "珐华（法华）是起于元、盛于明的陶胎装饰工艺：先以沥粉在胎上勾出凸起的纹样轮廓，填入釉料，再低温烧成，釉色晶莹、立体感强。",
        "山西是珐华的主产地，与平遥推光漆器、绛州澄泥砚并称“山西三宝”。高平一带至今有珐华制作传承，器形多见瓶、罐、造像与建筑构件。",
        "在铁佛寺看彩塑，在展柜里看珐华，会发现晋东南的审美有一条共同的线：满、密、立体、有火气。"
      ],
      tags:["珐华","山西三宝","琉璃","陶胎","技艺"], src:{n:"黄河新闻网 · 高平文旅高校行",u:SRC.hhNews}
    },
    {
      id:"crafts3", title:"桑皮纸、戏曲盔头、黑陶：小镇手艺三题", cat:"非遗", era:"today",
      eraNote:"省级非遗 · 传统技艺", place:"高平",
      media:["text"],
      summary:"桑皮造纸、戏曲盔头制作、黑陶烧制——三样冷门手艺，撑起了高平戏曲与书画的底子。",
      body:[
        "桑皮造纸：以桑树皮为料，纤维粗长、韧性好，过去用于糊窗、包戏本、写契纸。",
        "戏曲盔头：上党梆子武戏多，盔头要经纸胎、沥粉、贴金、点翠十几道工序。高平的盔头师傅，是给“五朵梅花”做头面的人。",
        "黑陶：渗碳烧成的黑陶，不上釉而黑亮如漆，器形多仿古，近年成为高平文创的常客。",
        "这三样都不算热闹，但缺了它们，戏唱不起来，字也写不成。"
      ],
      tags:["桑皮纸","盔头","黑陶","手艺","省级非遗"], src:{n:"黄河新闻网 · 高平文旅高校行",u:SRC.hhNews}
    },
    {
      id:"shiwan", title:"高平十大碗：长平水席", cat:"风物", era:"mingqing",
      eraNote:"省级非遗 · 传统宴席", place:"高平 · 城乡",
      media:["text","image"],
      img:IMG.shiwan, imgCap:"高平十大碗（长平水席），荤素搭配、汤菜相间，是当地婚丧嫁娶的标配席面。",
      summary:"我国最古老的名宴之一，荤素十碗、汤菜相间，寓意“十全十美”，已列入省级非遗。",
      body:[
        "十大碗是高平人办事的席面：十个碗，荤素搭配，汤菜相间，一碗接一碗地上，最后一定是汤。",
        "它被称为“长平水席”，也叫我国最古老的名宴之一，寓意十全十美。婚丧嫁娶、修房盖屋、过年待客，都少不了这一桌。",
        "十大碗已列入山西省级非物质文化遗产代表性项目名录。在高平吃饭要有心理准备：菜量实在，而且——中午必须午休。"
      ],
      tags:["十大碗","水席","宴席","非遗","吃席"], src:{n:"黄河新闻网 · 高平文旅高校行",u:SRC.hhNews}
    },
    {
      id:"shaodoufu", title:"白起烧豆腐：把历史吃下去", cat:"风物", era:"zhanguo",
      eraNote:"相传战国 · 民间食俗", place:"高平 · 城乡",
      media:["text"],
      summary:"高平人管烧豆腐叫“吃白起”，一块豆腐，记了两千两百年的一笔账。",
      body:[
        "高平的烧豆腐，本地人叫“吃白起”：豆腐切块，先煮后烧，浇上蒜泥、辣椒、韭菜花，外焦里嫩。",
        "传说白起坑赵卒，高平人恨他，便把豆腐当作白起的肉，煮之、煎之、食之。这个说法未必有史可证，但高平人一代代这么讲，也一代代这么吃。",
        "在长平古战场，食物是最便宜的历史教材。"
      ],
      tags:["烧豆腐","白起","吃白起","小吃"], src:{n:"高平市人民政府网",u:SRC.govZhenshihai}
    },
    {
      id:"snacks", title:"酸菜饸饹、炒饽子、里圪抓", cat:"风物", era:"today",
      eraNote:"当代 · 市井小吃", place:"高平 · 街巷",
      media:["text"],
      summary:"名字怪，味道实：酸菜饸饹就醋吃，炒饽子鲜香，里圪抓油而不腻。",
      body:[
        "酸菜饸饹：高粱面或白面压成条，浇酸菜卤，本地人还要再“上醋”，夏天吃一碗最舒服。",
        "炒饽子：把面团搓成小粒，与肉丝、豆芽、粉条同炒，名字怪，吃着香。",
        "里圪抓：面皮包馅，铁鏊上煎到两面起壳，油而不腻，是赶集和庙会上的常客。",
        "高平的面食逻辑是：把面团玩出花样，再拿一碗汤收尾。"
      ],
      tags:["饸饹","炒饽子","里圪抓","面食","小吃"], src:{n:"高平市人民政府网",u:SRC.govZhenshihai}
    },
    {
      id:"pear", title:"高平大黄梨与“五彩农业”", cat:"风物", era:"today",
      eraNote:"当代 · 产业", place:"高平 · 太行山区",
      media:["text"],
      summary:"黄的梨、红的薯、绿的菜、彩的潞绸；四大产业链总产值约 60 亿元。",
      body:[
        "高平大黄梨个大、皮厚、耐存，过去是山里人的“硬通货”，如今做成梨片、梨膏、梨汁，成了伴手礼。",
        "高平把农业总结成“五彩”：黄的梨、红的薯、绿的菜、彩的潞绸。四条产业链聚链成势，总产值达 60 亿元。",
        "当年神农播五谷的地方，现在是全国现代农业示范区——这块地的主题，两千年没变过：种东西。"
      ],
      tags:["大黄梨","五彩农业","红薯","蔬菜","产业"], src:{n:"山西省文化和旅游厅 · 在高平遇见古今美好",u:SRC.wlt}
    },
    {
      id:"lantern", title:"炎帝灯会：灯火高平，潮玩高平", cat:"民俗", era:"today",
      eraNote:"2023 年起 · 年俗", place:"高平 · 全域",
      media:["text"],
      summary:"已办两届的城市 IP：手工灯棚、花车巡游、跨年狂欢、冰雪乐园，“中国年 高平味”。",
      body:[
        "炎帝灯会已连续举办两届，成了高平的城市 IP：“灯火高平、潮玩高平”。",
        "灯会不只是灯：苏庄的跨年活动、花车巡游、喜乐年货节，卧龙湾的滑雪场，釜山的戏雪乐园与水上灯光秀，寻梦小镇的冰瀑，串成一条冬季线路。",
        "传统手工灯棚就搭在村口，老人带着孩子看灯——年俗没有被做成展品，它还在地上跑。"
      ],
      tags:["灯会","年俗","冰雪","跨年","文旅"], src:{n:"山西省文化和旅游厅 · 在高平遇见古今美好",u:SRC.wlt}
    },
    {
      id:"shehuo", title:"社火与庙会：正月里的高平", cat:"民俗", era:"today",
      eraNote:"当代 · 民俗活动", place:"高平 · 北庄、中庙等村",
      media:["text"],
      summary:"神农高跷、威风锣鼓、扎染、射箭；北庄把社火做成了“乐火北庄”的村名片。",
      body:[
        "高平的社火有踩高跷、威风锣鼓、抬阁、旱船、二鬼摔跤，正月里一村接一村地闹。",
        "北庄村的社火底子厚，如今打出“高平有乐·乐火北庄”的牌子，天天有表演；中庙村的“古香中庙”把神农高跷、威风锣鼓、镖局射箭、非遗扎染做成了体验项目。",
        "庙会从正月排到十月，过去求神，现在赶集、看戏、吃小吃——功能变了，日子没变。"
      ],
      tags:["社火","高跷","锣鼓","庙会","北庄"], src:{n:"山西省文化和旅游厅 · 在高平遇见古今美好",u:SRC.wlt}
    },
    {
      id:"wedding", title:"高平的婚宴，为什么在晚上吃", cat:"民俗", era:"mingqing",
      eraNote:"相传上古 · 婚俗", place:"高平 · 城乡",
      media:["text"],
      summary:"传说神农在夜晚成亲，为纪念他，高平人至今保留晚上办婚宴的习俗。",
      body:[
        "大部分北方地区婚宴在中午，高平例外：正席摆在晚上。",
        "本地说法是，神农氏在夜晚成亲，后人为了纪念，便把喜宴放在天黑之后。也有人从长平之战解释：白天要躲兵、要下地，只有夜里才敢办事。",
        "一个习俗能传几千年，说明它早就不是“规矩”，而是“习惯成自然”。"
      ],
      tags:["婚俗","夜宴","神农","习俗"], src:{n:"高平市人民政府网",u:SRC.govZhenshihai}
    },
    {
      id:"dialect", title:"高平方言：听着土，其实老", cat:"民俗", era:"today",
      eraNote:"当代 · 晋语上党片", place:"高平 · 城乡",
      media:["text","audio"],
      audio:AUD.fangyan, audioTitle:"声音 · 高平方言词条（AI 朗读示范）",
      summary:"去年叫“年时”，晚上叫“黑来”，缝补叫“㩟”，槐花叫“圪泪”，着急叫“急圪痒痒”。",
      body:[
        "高平方言属晋语上党片，保留了大量古音古词，很多说法在文言里能找到出处。",
        "去年叫“年时”，晚上叫“黑来”，缀扣子、缝补丁叫“㩟（zhài）”；一个“圪”字能生出无数词：看是“圪瞅瞅”，着急是“急圪痒痒”。",
        "最动人的一个词是“圪泪”：槐花开时层层叠叠，像一串串晶莹的眼泪，高平人就把槐花叫“圪泪”。",
        "夸人厉害，高平人说“真架势”。"
      ],
      tags:["方言","晋语","上党片","圪","古音"], src:{n:"高平市人民政府网",u:SRC.govZhenshihai}
    },
    {
      id:"guardians", title:"守庙人：一间殿，守一辈子", cat:"人物", era:"today",
      eraNote:"当代 · 文保员", place:"高平 · 铁佛寺、嘉祥寺",
      media:["text"],
      summary:"王改英守铁佛寺 58 年，一家三代接力；张晚才从城里回乡守嘉祥寺，抄遍庙里碑文。",
      body:[
        "七十多岁的王改英是铁佛寺的守庙人。上世纪五十年代她婆婆守庙，后来她接棒，至今已守了五十八年。有一年下暴雨，她心里不安生，连夜爬起来看正殿，打着伞守了一晚。2018 年，她被评为高平市首届“十佳最美文保员”。如今她的女儿、孙女也成了新一代文物守护人。",
        "六十九岁的张晚才从城里回到家乡，成为国保单位嘉祥寺的守庙人。小时候父亲告诉他，祖上曾修护这座庙，他便自学历史，把庙里每一块碑文都读过、抄过、整理成资料。",
        "高平能留下这么多千年古建，答案不在图纸里，在这些人的作息里。"
      ],
      tags:["守庙人","文保员","王改英","张晚才","铁佛寺"], src:{n:"高平市人民政府网",u:SRC.govZhenshihai}
    },
    {
      id:"jialu", title:"贾鲁：从高平走出去的治河名臣", cat:"人物", era:"yuan",
      eraNote:"元代 · 至正年间", place:"高平",
      media:["text"],
      summary:"元末任工部尚书、总治河防使，主持堵黄河白茅决口；今河南“贾鲁河”即以他命名。",
      body:[
        "贾鲁，字友恒，元代河东高平人。至正年间黄河在白茅决口，他任总治河防使，主持堵口，采用疏、浚、塞并举的办法，工程完工后河道归故。",
        "后世把他治理过的河段称为“贾鲁河”，这个名字今天还在河南的地图上。",
        "《元史》有传。一个高平人，把名字留在了另一条河上。"
      ],
      tags:["贾鲁","元代","治河","贾鲁河","高平人"], src:{n:"高平市人民政府网",u:SRC.govZhenshihai}
    },
    {
      id:"wangshuhe", title:"王叔和与《脉经》：籍贯之争里的高平", cat:"人物", era:"weijin",
      eraNote:"魏晋 · 3 世纪", place:"高平（籍贯有异说）",
      media:["text"],
      summary:"魏晋医学家，著《脉经》，奠定中医脉学体系；籍贯有“山阳高平”之说，一说即今高平。",
      body:[
        "王叔和，魏晋时期医学家，曾任太医令，整理张仲景《伤寒杂病论》遗文，著《脉经》十卷，把脉象归纳为二十四种，奠定了中医脉学的基本框架。",
        "他的籍贯史称“山阳高平”。这个“高平”究竟是今山东微山一带，还是山西高平，学界至今两说并存。",
        "高平人愿意相信是后者——中医药文化在这座城里确实传了很久：武氏正骨是国家级非遗，乡间至今有采药、熬膏的习惯。"
      ],
      tags:["王叔和","脉经","中医","魏晋","籍贯"], src:{n:"高平市人民政府网",u:SRC.govZhenshihai}
    },
    {
      id:"wukong", title:"《黑神话：悟空》之后，高平被看见了", cat:"今朝", era:"today",
      eraNote:"2024 年起 · 出圈", place:"高平 · 全域",
      media:["text"],
      summary:"游戏取景带火古建游；2024 年国庆全市接待游客 56.58 万人次，同比增长 143%。",
      body:[
        "2024 年《黑神话：悟空》爆火，山西古建集体出圈，铁佛寺成了高平最热的一处院子。",
        "数据很直接：2024 年国庆期间，高平全市接待游客 56.58 万人次，同比增长 143%；旅游直接收入 1137.87 万元，同比增长 49%。客流量和收入双创新高。",
        "铁佛寺的二十四诸天，因为“以木为骨、以泥为身、铁丝造型”的奇诡狞厉之美，被大量短视频反复推送——八百年前的工匠，赢了一次算法。"
      ],
      tags:["黑神话悟空","出圈","古建游","旅游","2024"], src:{n:"山西省文化和旅游厅 · 在高平遇见古今美好",u:SRC.wlt}
    },
    {
      id:"free-open", title:"22 处国保，全部免费开放", cat:"今朝", era:"today",
      eraNote:"2025 年起 · 常态化开放", place:"高平 · 22 处国保",
      media:["text"],
      summary:"七处需线上预约（开化寺、铁佛寺、定林寺、崇明寺、古中庙、仙翁庙、二郎庙），其余现场进入。",
      body:[
        "高平 22 处国保单位常态化对外开放，全部免费。开放时间通常为上午 9:00—12:00、下午 2:30—5:30，非法定节假日周一闭馆；铁佛寺为 9:00—17:30（17:00 停止进入）。",
        "开化寺、铁佛寺、定林寺、崇明寺、古中庙、仙翁庙、二郎庙七处实行线上实名预约，入口是公众号“高平文物”，建议提前 1—3 天。其余 15 处现场扫码、排队进入。",
        "节假日会延长开放并取消午休，具体以“高平文物”当期通告为准；咨询电话 0356—6911821。"
      ],
      tags:["免费开放","预约","高平文物","参观","国保"], src:{n:"高平市人民政府网 · 22处国保开放通告",u:SRC.govOpen}
    },
    {
      id:"brands", title:"喜、福、礼、乐、戏：五个村子五张牌", cat:"今朝", era:"today",
      eraNote:"近年 · 乡村文旅", place:"高平 · 苏庄、釜山、伯方、北庄、中庙",
      media:["text"],
      summary:"高平有喜·喜镇苏庄、有福·福在釜山、有礼·礼遇伯方、有乐·乐火北庄、有戏·戏源古泫。",
      body:[
        "高平把古村活化做成了五个品牌：苏庄主打“喜”，跨年、婚俗、灯会；釜山主打“福”，五运六气康养院与美食街；伯方主打“礼”；北庄主打“乐”，社火天天演；古泫与中庙主打“戏”与“古香”。",
        "思路很清楚：不把村子做成空壳景区，而是把本村原有的民俗提炼成一个字，再围绕这个字做业态。",
        "对游客最实际的好处是——这些村子都不要大门票。"
      ],
      tags:["苏庄","釜山","伯方","北庄","中庙","乡村文旅"], src:{n:"山西省文化和旅游厅 · 在高平遇见古今美好",u:SRC.wlt}
    },
    {
      id:"citylife", title:"高铁、免费公交与 85 个口袋公园", cat:"今朝", era:"today",
      eraNote:"当代 · 城市生活", place:"高平 · 城区",
      media:["text"],
      summary:"郑太高铁设高平东站；城区公交免费、一元公交下乡；市区与乡镇建成 85 个口袋公园。",
      body:[
        "郑太高铁在高平设高平东站，南下晋城、郑州，北上太原，都在一小时上下。",
        "市内公交免费，一元公交通乡通村；三纵三横的路网加上东西南北中五个高速口，实现所有乡镇 15 分钟进市区、15 分钟上高速。",
        "市区和乡镇共建成 85 个口袋公园，村村都有小游园，人均公园绿地面积 15.1 平方米。财政支出的 85% 以上用于民生。",
        "一座四十多万人的县级市，把“过日子”这件事做得很细。"
      ],
      tags:["高铁","免费公交","口袋公园","民生","城市"], src:{n:"山西省文化和旅游厅 · 在高平遇见古今美好",u:SRC.wlt}
    }
  ];

  /* ===== 同义扩展（只加分，不高亮） ===== */
  var SYN = {
    "长平":["白起","赵括","廉颇","尸骨坑","秦赵","纸上谈兵","丹河","永录"],
    "炎帝":["神农","羊头山","五谷","百草","祭典","故里"],
    "神农":["炎帝","羊头山","五谷","百草"],
    "古建":["斗拱","木构","梁架","寺庙","国保","宋构","彩塑","壁画"],
    "梆子":["戏曲","戏台","梅花奖","上党","唱腔"],
    "戏台":["二郎庙","金代","戏曲","演出","庙会","舞亭"],
    "壁画":["开化寺","郭发","宋代","经变"],
    "彩塑":["铁佛寺","二十四诸天","明代","塑像"],
    "非遗":["技艺","传承人","国家级","省级","保护单位"],
    "潞绸":["丝绸","蚕丝","织造","吉利尔","绸"],
    "美食":["十大碗","烧豆腐","黄梨","饸饹","小吃","面食"],
    "方言":["土话","古音","圪","晋语"],
    "国保":["全国重点文物保护单位","文物","古建"],
    "黑神话":["悟空","游戏","出圈","取景"],
    "良户":["古村","玉虚观","侍郎府","名村"],
    "铁佛寺":["二十四诸天","彩塑","米山","守庙人"],
    "崇明寺":["断梁","宋代","斗拱","郭家庄"],
    "开化寺":["壁画","郭发","舍利山","宋构"],
    "十大碗":["水席","宴席","吃席"],
    "旅游":["参观","开放","预约","景区","打卡"]
  };

  /* ===== 工具函数 ===== */
  function esc(s){
    return String(s).replace(/[&<>"']/g, function(c){
      return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c];
    });
  }
  function escRe(s){ return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  function href(url){ return esc(url); }
  function eraName(k){
    for(var i=0;i<ERAS.length;i++){ if(ERAS[i].k===k) return ERAS[i].n; }
    return "";
  }
  function eraIndex(k){
    for(var i=0;i<ERAS.length;i++){ if(ERAS[i].k===k) return i; }
    return 99;
  }
  function highlight(text, terms){
    var out = esc(text);
    var list = terms.filter(function(t){ return t && t.length>0; });
    if(!list.length) return out;
    var re = new RegExp("(" + list.map(escRe).join("|") + ")", "g");
    return out.replace(re, "<mark>$1</mark>");
  }
  function mediaTags(m){
    var set = m || ["text"];
    function one(ch, key, label){
      return '<i class="' + (set.indexOf(key)>-1 ? "on" : "") + '" title="' + label + '">' + ch + "</i>";
    }
    return one("文","text","含文字") + one("图","image","含图像") + one("声","audio","含声音");
  }

  /* ===== 状态 ===== */
  var state = { q:"", media:"all", cat:"all", sort:"relevance", view:"search" };
  var ORDER = {};
  DATA.forEach(function(d, i){ ORDER[d.id] = i; });
  function byEra(a, b){
    return eraIndex(a.era) - eraIndex(b.era) || (ORDER[a.id] - ORDER[b.id]);
  }

  function queryTerms(q){
    var t = q.trim();
    if(!t) return {hit:[], boost:[]};
    var hit = [t].concat(t.split(/\s+/)).filter(function(x){ return x && x.length>0; });
    var boost = [];
    hit.forEach(function(x){
      if(SYN[x]) boost = boost.concat(SYN[x]);
      for(var k in SYN){
        if(x.length>1 && x.indexOf(k)>-1) boost = boost.concat(SYN[k]);
      }
    });
    var uniq = [];
    hit.forEach(function(x){ if(uniq.indexOf(x)<0) uniq.push(x); });
    boost = boost.filter(function(x){ return uniq.indexOf(x)<0; });
    return {hit:uniq, boost:boost};
  }

  function scoreEntry(e, terms){
    var s = 0;
    var body = e.body.join("");
    terms.hit.forEach(function(t){
      if(e.title.indexOf(t)>-1) s += 16;
      if(e.tags.join(" ").indexOf(t)>-1) s += 9;
      if(e.summary.indexOf(t)>-1) s += 6;
      if(body.indexOf(t)>-1) s += 3;
      if((e.place + e.eraNote).indexOf(t)>-1) s += 3;
      if(e.cat.indexOf(t)>-1) s += 2;
    });
    terms.boost.forEach(function(t){
      if((e.title+e.summary+body+e.tags.join("")).indexOf(t)>-1) s += 2;
    });
    return s;
  }

  function filtered(){
    var terms = queryTerms(state.q);
    var list = DATA.slice();
    if(state.media !== "all"){
      list = list.filter(function(e){ return (e.media||["text"]).indexOf(state.media)>-1; });
    }
    if(state.cat !== "all"){
      list = list.filter(function(e){ return e.cat === state.cat; });
    }
    if(state.q.trim()){
      list = list.map(function(e){ return {e:e, s:scoreEntry(e, terms)}; })
                 .filter(function(x){ return x.s > 0; })
                 .sort(function(a,b){ return b.s - a.s; })
                 .map(function(x){ return x.e; });
      if(state.sort === "era"){
        list.sort(byEra);
      }else if(state.sort === "era-desc"){
        list.sort(function(a,b){ return -byEra(a,b); });
      }
      return {list:list, terms:terms.hit};
    }
    if(state.sort === "era" || state.sort === "relevance"){
      list.sort(byEra);
    }else{
      list.sort(function(a,b){ return -byEra(a,b); });
    }
    return {list:list, terms:[]};
  }

  /* ===== 渲染：检索 ===== */
  function renderResults(){
    var r = filtered();
    var box = document.getElementById("results");
    var count = document.getElementById("resultCount");
    document.getElementById("resultHint").textContent = state.q.trim()
      ? "已按相关度排序 · 点击查看全文"
      : "点击条目查看全文、图片、音频与相关条目";
    count.innerHTML = state.q.trim()
      ? "命中 <b>" + r.list.length + "</b> 条" + (r.terms.length ? " · 关键词：" + r.terms.map(esc).join(" / ") : "")
      : "共 <b>" + r.list.length + "</b> 条";

    if(!r.list.length){
      box.innerHTML = '<div class="empty"><h3>没有找到「' + esc(state.q) + '」</h3>' +
        '<p>试试更短的关键词，或换一个方向：长平、炎帝、古建、戏台、潞绸、方言、十大碗。</p>' +
        '<div class="hotwords" style="justify-content:center">' +
        ["长平之战","炎帝","开化寺","二郎庙","潞绸","方言"].map(function(w){
          return '<button data-hot="' + esc(w) + '">' + esc(w) + "</button>";
        }).join("") + "</div></div>";
      return;
    }

    box.innerHTML = r.list.map(function(e){
      var color = CATCOLOR[e.cat] || "#ddd2bd";
      return '<article class="card" data-id="' + esc(e.id) + '" style="--catcolor:' + color + '">' +
        '<div class="card-top">' +
          '<span class="badge">' + esc(e.cat) + "</span>" +
          '<span class="mid">' + esc(e.eraNote) + " · " + esc(e.place) + "</span>" +
          '<span class="mtags">' + mediaTags(e.media) + "</span>" +
        "</div>" +
        "<h3>" + highlight(e.title, r.terms) + "</h3>" +
        '<p class="sum">' + highlight(e.summary, r.terms) + "</p>" +
        '<div class="card-foot">' +
          '<span class="tags">' + e.tags.map(function(t){ return "#" + esc(t); }).join(" ") + "</span>" +
          '<span class="srcline">' + esc(e.src.n) + "</span>" +
        "</div>" +
      "</article>";
    }).join("");
  }

  /* ===== 渲染：时间轴 ===== */
  function renderTimeline(){
    var list = DATA.slice().sort(byEra);
    var html = "";
    ERAS.forEach(function(era){
      var group = list.filter(function(e){ return e.era === era.k; });
      if(!group.length) return;
      html += '<section class="phase"><h3>' + esc(era.n) + "</h3><ul>";
      group.forEach(function(e){
        html += '<li data-id="' + esc(e.id) + '">' +
          "<time>" + esc(e.eraNote) + "</time>" +
          "<b>" + esc(e.title) + "</b>" +
          "<span>" + esc(e.place) + "</span>" +
        "</li>";
      });
      html += "</ul></section>";
    });
    document.getElementById("timeline").innerHTML = html;
    document.getElementById("tlCount").textContent = list.length;
  }

  /* ===== 渲染：图集 ===== */
  function renderGallery(){
    var list = DATA.filter(function(e){ return !!e.img; });
    document.getElementById("gallery").innerHTML = list.map(function(e){
      return '<figure data-id="' + esc(e.id) + '">' +
        '<img src="' + href(e.img) + '" alt="' + esc(e.title) + '" loading="lazy">' +
        "<figcaption><b>" + esc(e.title) + "</b><span>" + esc(e.eraNote) + "</span></figcaption>" +
      "</figure>";
    }).join("");
    document.getElementById("imgCount").textContent = list.length;
  }

  /* ===== 抽屉 ===== */
  function related(e){
    var scored = DATA.filter(function(o){ return o.id !== e.id; }).map(function(o){
      var n = 0;
      e.tags.forEach(function(t){ if(o.tags.indexOf(t)>-1) n += 3; });
      if(o.cat === e.cat) n += 1;
      if(o.era === e.era) n += 1;
      return {o:o, n:n};
    }).filter(function(x){ return x.n > 1; })
      .sort(function(a,b){ return b.n - a.n; })
      .slice(0,4)
      .map(function(x){ return x.o; });
    return scored;
  }

  function openDetail(id){
    var e = null;
    for(var i=0;i<DATA.length;i++){ if(DATA[i].id === id){ e = DATA[i]; break; } }
    if(!e) return;
    var color = CATCOLOR[e.cat] || "#9c2f24";
    var badge = document.getElementById("dBadge");
    badge.textContent = e.cat;
    badge.style.setProperty("--catcolor", color);
    badge.style.borderColor = color;
    badge.style.color = color;
    document.getElementById("dTitle").textContent = e.title;
    document.getElementById("dMeta").textContent = e.eraNote + " · " + e.place + " · " + (e.media||["text"]).map(function(m){
      return {text:"文字",image:"图像",audio:"声音"}[m] || m;
    }).join(" / ");

    var h = "";
    if(e.img){
      h += '<img src="' + href(e.img) + '" alt="' + esc(e.title) + '">';
      h += '<p class="cap">' + esc(e.imgCap || "高平影像资料") + "</p>";
    }
    if(e.audio){
      h += '<div class="audio-box"><b>' + esc(e.audioTitle || "声音") + "</b>" +
        '<audio controls preload="none" src="' + href(e.audio) + '"></audio>' +
        "<p>AI 朗读生成，用于语音检索与导览示意，非实地录音。</p></div>";
    }
    e.body.forEach(function(p){ h += "<p>" + esc(p) + "</p>"; });
    h += "<h4>关键词</h4><div class=\"tagsrow\">" +
      e.tags.map(function(t){ return "<span>" + esc(t) + "</span>"; }).join("") + "</div>";
    h += "<h4>出处</h4><p style=\"font-size:12.5px;color:#7b7365;margin-bottom:4px\">" + esc(e.src.n) + "</p>" +
      '<a class="srclink" href="' + href(e.src.u) + '" target="_blank" rel="noopener">查看原文 ↗</a>';
    var rel = related(e);
    if(rel.length){
      h += "<h4>相关条目</h4><div class=\"rel\">" + rel.map(function(o){
        return '<button data-rel="' + esc(o.id) + '"><em>' + esc(o.cat) + "</em>" + esc(o.title) + "</button>";
      }).join("") + "</div>";
    }
    document.getElementById("dBody").innerHTML = h;
    document.getElementById("dBody").scrollTop = 0;
    var drawer = document.getElementById("drawer");
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    document.getElementById("backdrop").classList.add("on");
    document.body.style.overflow = "hidden";
    try{ history.replaceState(null, "", "#d=" + e.id); }catch(err){}
  }

  function closeDetail(){
    document.getElementById("drawer").classList.remove("open");
    document.getElementById("drawer").setAttribute("aria-hidden", "true");
    document.getElementById("backdrop").classList.remove("on");
    document.body.style.overflow = "";
    try{ history.replaceState(null, "", location.pathname + location.search); }catch(err){}
  }

  /* ===== 统计与热词 ===== */
  function renderStats(){
    var imgN = DATA.filter(function(e){ return !!e.img; }).length;
    var audN = DATA.filter(function(e){ return !!e.audio; }).length;
    var minYear = -600, span = "2200+";
    document.getElementById("stats").innerHTML =
      "<div><b>" + DATA.length + "</b><i>收录条目</i></div>" +
      "<div><b>" + imgN + "</b><i>图像</i></div>" +
      "<div><b>" + audN + "</b><i>声音</i></div>" +
      "<div><b>" + span + "</b><i>年跨度</i></div>";
  }

  function renderHotwords(){
    var words = ["长平之战","炎帝","开化寺壁画","二郎庙戏台","潞绸","十大碗","方言","良户","国保"];
    document.getElementById("hotwords").innerHTML =
      "<span>热词</span>" + words.map(function(w){
        return '<button data-hot="' + esc(w) + '">' + esc(w) + "</button>";
      }).join("");
  }

  /* ===== 事件绑定 ===== */
  function setQuery(q){
    state.q = q;
    document.getElementById("q").value = q;
    renderResults();
    if(state.view !== "search"){ switchView("search"); }
    window.scrollTo({top: Math.max(0, document.querySelector(".filters").offsetTop - 90), behavior:"smooth"});
  }

  function switchView(v){
    state.view = v;
    ["search","timeline","gallery"].forEach(function(k){
      document.getElementById("view-" + k).hidden = (k !== v);
    });
    Array.prototype.forEach.call(document.querySelectorAll(".topnav button"), function(b){
      b.setAttribute("aria-selected", String(b.getAttribute("data-view") === v));
    });
  }

  function bind(){
    var q = document.getElementById("q");
    var timer = null;
    q.addEventListener("input", function(){
      clearTimeout(timer);
      timer = setTimeout(function(){
        state.q = q.value;
        renderResults();
      }, 120);
    });
    q.addEventListener("keydown", function(ev){
      if(ev.key === "Enter"){ state.q = q.value; renderResults(); }
    });
    document.getElementById("go").addEventListener("click", function(){
      state.q = q.value; renderResults();
    });
    document.getElementById("sort").addEventListener("change", function(ev){
      state.sort = ev.target.value; renderResults();
    });

    // 载体筛选
    var mediaBox = document.getElementById("mediaFilter");
    [["all","全部"],["text","文字"],["image","图像"],["audio","声音"]].forEach(function(p){
      var b = document.createElement("button");
      b.className = "chip"; b.textContent = p[1];
      b.setAttribute("data-media", p[0]);
      b.setAttribute("aria-pressed", String(p[0] === "all"));
      mediaBox.appendChild(b);
    });
    mediaBox.addEventListener("click", function(ev){
      var b = ev.target.closest("button[data-media]");
      if(!b) return;
      state.media = b.getAttribute("data-media");
      Array.prototype.forEach.call(mediaBox.querySelectorAll("button"), function(x){
        x.setAttribute("aria-pressed", String(x === b));
      });
      renderResults();
    });

    // 门类筛选
    var catBox = document.getElementById("catFilter");
    ["全部"].concat(CATS).forEach(function(c){
      var b = document.createElement("button");
      b.className = "chip"; b.textContent = c;
      b.setAttribute("data-cat", c === "全部" ? "all" : c);
      b.setAttribute("aria-pressed", String(c === "全部"));
      catBox.appendChild(b);
    });
    catBox.addEventListener("click", function(ev){
      var b = ev.target.closest("button[data-cat]");
      if(!b) return;
      state.cat = b.getAttribute("data-cat");
      Array.prototype.forEach.call(catBox.querySelectorAll("button"), function(x){
        x.setAttribute("aria-pressed", String(x === b));
      });
      renderResults();
    });

    // 视图切换
    document.querySelector(".topnav").addEventListener("click", function(ev){
      var b = ev.target.closest("button[data-view]");
      if(!b) return;
      switchView(b.getAttribute("data-view"));
    });

    // 卡片/图集/时间轴点击
    document.addEventListener("click", function(ev){
      var hot = ev.target.closest("[data-hot]");
      if(hot){ setQuery(hot.getAttribute("data-hot")); return; }
      var relBtn = ev.target.closest("[data-rel]");
      if(relBtn){ openDetail(relBtn.getAttribute("data-rel")); return; }
      var item = ev.target.closest("[data-id]");
      if(item){ openDetail(item.getAttribute("data-id")); return; }
    });

    document.getElementById("dClose").addEventListener("click", closeDetail);
    document.getElementById("backdrop").addEventListener("click", closeDetail);
    document.addEventListener("keydown", function(ev){
      if(ev.key === "Escape") closeDetail();
      if(ev.key === "/" && document.activeElement.tagName !== "INPUT"){
        ev.preventDefault(); q.focus();
      }
    });

    // 语音搜索
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    var mic = document.getElementById("mic");
    var tip = document.getElementById("voiceTip");
    var recog = null;
    mic.addEventListener("click", function(){
      if(!SR){
        tip.textContent = "当前浏览器不支持语音输入，请用键盘输入";
        tip.classList.add("on");
        setTimeout(function(){ tip.classList.remove("on"); }, 2600);
        q.focus();
        return;
      }
      if(recog){ try{ recog.stop(); }catch(e){} recog = null; mic.classList.remove("rec"); tip.classList.remove("on"); return; }
      recog = new SR();
      recog.lang = "zh-CN";
      recog.interimResults = true;
      recog.continuous = false;
      recog.onstart = function(){ mic.classList.add("rec"); tip.textContent = "正在听……请说出要查的内容"; tip.classList.add("on"); };
      recog.onerror = function(){
        mic.classList.remove("rec"); tip.textContent = "没能听清，或麦克风未授权";
        setTimeout(function(){ tip.classList.remove("on"); }, 2200);
      };
      recog.onend = function(){ mic.classList.remove("rec"); tip.classList.remove("on"); recog = null; };
      recog.onresult = function(ev){
        var txt = "";
        for(var i=0;i<ev.results.length;i++){ txt += ev.results[i][0].transcript; }
        document.getElementById("q").value = txt;
        state.q = txt; renderResults();
      };
      try{ recog.start(); }catch(e){
        tip.textContent = "无法启动语音输入，请用键盘输入"; tip.classList.add("on");
        setTimeout(function(){ tip.classList.remove("on"); }, 2200);
        recog = null;
      }
    });
  }

  /* ===== 启动 ===== */
  renderStats();
  renderHotwords();
  renderResults();
  renderTimeline();
  renderGallery();
  bind();

  // 支持 #d=条目id / #v=gallery 直接打开，便于分享定位
  function applyHash(){
    var h = location.hash.replace(/^#/, "");
    if(h.indexOf("d=") === 0){ openDetail(h.slice(2)); }
    else if(h === "v=gallery" || h === "v=timeline" || h === "v=search"){ switchView(h.slice(2)); }
  }
  window.addEventListener("hashchange", applyHash);
  applyHash();
})();

