(function(){
  'use strict';

  const TRAITS=[['T1','灵视'],['T2','灵听'],['T3','触物感应'],['T4','空间感知'],['T5','预知直觉'],['T6','梦境通道'],['T7','心灵共感'],['T8','身体信号'],['T9','灵媒感应'],['T10','家族印记'],['T11','环境共振'],['T12','远距感知']];
  const TRAIT_PLAIN={
    T1:'你最先从光影、轮廓、镜面、照片和视觉细节中注意到线索。',T2:'你最先从细微声音、语调、回响和梦内听觉中注意到线索。',T3:'你容易通过旧物、气味、温度、材质和触感产生具体联想。',T4:'你会先读取地点的布局、动线、出入口和整体空间感。',T5:'你容易提前察觉趋势、危险、时机和即将发生的变化。',T6:'你会在梦境中重组人物、地点、情绪和象征，并在醒后保留。',T7:'你会快速察觉他人的情绪、关系张力和群体气氛。',T8:'你的身体会以寒意、心跳、压迫、疲劳或紧张率先报警。',T9:'你容易产生带有人物感、意识感或讯息意图的接触体验。',T10:'你容易从家族故事、祖源旧物和地方传统中寻找体验线索。',T11:'天气、季节、地貌和自然环境会明显改变你的身心状态。',T12:'你容易对视野之外的人、地点或未知目标产生图像、方向和状态联想。'
  };
  const BANK={
    T1:['我会注意到别人略过的光影、反射或空间细节。','在照片、镜面或昏暗处，我会反复确认一个难以判断来源的轮廓。','我对一个地点的视觉记忆，常包含很细的颜色、摆设或路径。','一幅画面或一个符号会在我脑中停留很久。','我会主动分辨：眼前的细节是事实、错觉还是暂时无法解释的体验。'],
    T2:['我会注意到别人没有提及的环境音、语调或回响。','安静时，我容易留意到细微、重复或难以判断来源的声音。','我会通过一个人的语气判断其状态是否变化。','醒来后，我有时会记住梦里的声音、对话或旋律。','听到不确定的声音时，我会尝试寻找现实来源。'],
    T3:['接触旧物、遗物或陌生物件时，我有时会突然浮现人物、地点或事件联想。','某种气味、温度或材质会让我产生明显且具体的残留感。','即使不知道物件背景，我也会对它形成“有人使用过”或“带着故事”的直觉。','同一空间里的局部温差、风感或触感变化会迅速吸引我。','我愿意先盲记物件带来的原始感受，再核对来源，而不是事后补写。'],
    T4:['进入陌生空间时，我会先注意动线、布局、出口或方位。','有些房间、建筑或路线会让我立刻感到舒适或不想停留。','我对地点的记忆常比对人物名字更清楚。','我会留意空间里不协调的摆设、光线或距离感。','我会通过重新走一遍路线来确认自己的空间判断。'],
    T5:['事情发生前，我有时会先出现一种难以解释的预感。','我会留意巧合、重复出现的讯号或时机变化。','我常能较早察觉一段关系或计划可能发生变化。','我会在事后核对自己的预感有没有现实依据。','即使预感强烈，我也能保留它只是一个待验证线索。'],
    T6:['我的梦境常有完整的人物、地点或连续情节。','我会反复梦见相近的地点、道路、房间或人物。','醒来后，梦里的情绪或画面会停留较久。','我会把梦中的片段和现实中的经历进行对照。','我会记录、复盘或主动调整自己的睡眠与梦境习惯。'],
    T7:['我通常能较快察觉亲近的人情绪变化。','在群体沉默或气氛微妙时，我会感到未说出口的信息。','我容易受他人的情绪或关系张力影响。','我会判断一份感受是自己的，还是来自周围的人。','面对强烈情绪时，我能给自己留出边界。'],
    T8:['紧张、陌生或不协调的场景会先引发我的身体反应。','我会注意到心跳、呼吸、疲劳或发冷等变化。','环境太嘈杂或人太多时，我需要主动恢复状态。','身体状态会影响我对地点、关系或事件的判断。','我有一套让身体回到稳定状态的方法。'],
    T9:['在空旷、安静或具有纪念意义的地点，我有时会感到明显的“人物感”或“另一个意识在场”。','接触人物照片、故事或遗物后，我可能浮现未预先准备的名字、词句、画面或情绪。','我曾在梦中与已故人物或陌生人物发生清晰互动，并保留强烈的讯息感。','写作、绘画或冥想时，我有时会出现并非事先计划的连续内容。','出现人物感或讯息感时，我能先记录原始内容，并保留其来源尚不确定。'],
    T10:['家族故事、旧物或地方传说会让我想追溯来源。','我常把当下的感受与成长环境联系起来理解。','长辈说过的话、家庭习惯或旧照片会在我心中留下痕迹。','我会主动询问一个故事、物件或传统从哪里来。','我能把家族叙事当作线索，而不是唯一解释。'],
    T11:['天气、光线、自然环境或季节变化会明显影响我的状态。','我对旧建筑、车站、山林或特定街区有持续的感受。','我会反复注意同一路线、地点或场域中的变化。','某些自然场景会让我恢复、沉静或更容易思考。','我会把场域感受与睡眠、身体和现实事件一起记录。'],
    T12:['在没有看到现场的情况下，我有时会对远方的人、地点或物件突然浮现画面、方向或状态联想。','面对未知地点或封闭图片目标时，我会先出现颜色、形状、材质或空间结构的印象。','熟悉的人身处远方时，我偶尔会在联系前感觉到对方状态发生变化。','观看地图、模糊照片或只得到目标编号时，我会对某一区域产生强烈方向感。','我愿意在揭示目标前固定记录原始印象，并同时统计符合与不符合的部分。']
  };
  const STRUCT=[
    ['S61','灵骸外壳／主接口','当多种线索同时出现时，我通常很快知道自己最先注意到的是哪一种。','outer'],
    ['S62','灵骸外壳／场域响应','不同地点会以相对稳定的方式影响我的注意力、情绪或身体状态。','outer'],
    ['S63','鞘—皮质屏蔽体／通透度','在紧张的人群或强烈环境里，我很难不接收到周围的情绪和刺激。','permeability'],
    ['S64','鞘—皮质屏蔽体／筛选力','我通常能区分自己的情绪、他人的状态与环境带来的影响。','filter'],
    ['S65','鞘—皮质屏蔽体／复位力','体验过强后，我有办法让自己回到较稳定的日常节奏。','reset'],
    ['S66','核心信念岩层／求证','遇到难解释的体验时，我优先想找事实、来源或可核对的证据。','evidence'],
    ['S67','核心信念岩层／意义','反复出现的梦、符号或巧合，会让我想理解它和当下生活的关系。','meaning'],
    ['S68','核心信念岩层／传承','我会自然地把强烈体验放进家族、地方或更早的故事中理解。','heritage'],
    ['S69','认知程序群／记录','我倾向于把值得注意的体验写下来，而不是只在脑中反复回想。','record'],
    ['S70','认知程序群／校准','我会主动区分感受、记忆、推测与现实信息，并在必要时求证。','calibrate']
  ];
  const ROLE_MATRIX=[
    ['CLASS-001','灵视者',['T1','T4','T12']],['CLASS-002','灵听者',['T2','T9','T6']],['CLASS-003','触物感应者',['T3','T10','T4']],
    ['CLASS-004','预知者',['T5','T6','T8']],['CLASS-005','梦行者',['T6','T5','T9']],['CLASS-006','心灵共感者',['T7','T8','T2']],
    ['CLASS-007','生体预警者',['T8','T5','T4']],['CLASS-008','场域感应者',['T4','T11','T3']],['CLASS-009','灵媒者',['T9','T6','T2']],
    ['CLASS-010','血脉通灵者',['T10','T9','T3']],['CLASS-011','自然共鸣者',['T11','T4','T8']],['CLASS-012','遥视者',['T12','T1','T4']]
  ];
  const ROLE={
    'CLASS-001':{en:'VISUAL ANOMALY PROFILE',type:'视觉显像型',mark:'01',folk:'灵视体质',summary:'你的注意系统会优先捕捉光影、轮廓、反射与图像残留，并把难以归类的视觉细节保留为待核查线索。',quote:'“先看见，不等于已经看懂。”',interface:'视觉异常信号接收',path:['环境光影','轮廓显现','图像残留','多源核对'],phenomena:[['VIS-001','余光显影','视野边缘出现一闪而过的轮廓或移动感'],['MIR-002','镜面回声','在反射、玻璃或暗面中注意到异常细节'],['IMG-003','图像残留','照片、符号或画面在记忆中持续停留']],manifest:['对余光中的移动或阴影高度敏感','容易记住照片、反射和空间边缘','某些符号会在脑中停留很久','进入昏暗空间后迅速扫描轮廓','比别人更早发现视觉不协调','会主动寻找第二视角确认'],triggers:'昏暗光线、镜面反射、疲劳、陌生建筑、旧照片与快速光影变化。',resource:'视觉记忆、细节识别、图像比较与现场复原。',risks:[['低照度错视','光线不足时，大脑会自动补全轮廓。'],['期待效应','预先相信某处异常，会提高发现“像异常”的概率。'],['疲劳残像','用眼过度、睡眠不足会增加闪光与残影体验。'],['单一视角','未改变光线、角度或距离就形成结论。']],task:'七日视觉交叉核验：记录时间、光线、距离、角度；改变一次观察条件，再请另一人独立描述。'},
    'CLASS-002':{en:'AUDITORY ANOMALY PROFILE',type:'无源听觉型',mark:'02',folk:'灵听体质',summary:'你的感知入口偏向细微声音、语调、回响与梦中听觉；你会从声场变化中判断环境和人的状态。',quote:'“声音先抵达，意义稍后才出现。”',interface:'无源听觉信号接收',path:['背景声场','异常音点','语义联想','声源追踪'],phenomena:[['AUD-001','无源声响','在安静环境中注意到难以判断来源的声音'],['CALL-002','呼唤感','偶尔产生像被叫到名字的瞬间感受'],['DRA-003','梦内听觉','醒后仍记得梦中的对话、旋律或提示']],manifest:['能迅速注意环境中的微弱声响','对语气与停顿十分敏感','安静时更容易察觉重复声音','梦中对话醒后保留较清楚','会从回响判断空间变化','常主动寻找声音的现实来源'],triggers:'夜间安静、持续背景噪声、半梦半醒、压力、陌生空间与回声环境。',resource:'声源辨认、语调识别、听觉记忆与环境监听。',risks:[['环境底噪','管道、电器、风与建筑传声常被误认。'],['半梦听觉','入睡或醒来阶段可能出现短暂听觉体验。'],['语义补全','模糊声音会被大脑补成熟悉词句。'],['持续困扰','若声音持续影响生活，应优先寻求专业评估。']],task:'七日声源定位：记录声音方向、持续时间、当时状态；关闭或移动可能声源后再次确认。'},
    'CLASS-003':{en:'RESIDUAL SENSORY PROFILE',type:'残留感官型',mark:'03',folk:'灵嗅／灵触体质',summary:'气味、温度、风感与材质是你的主要线索。地点或旧物往往先以身体接触感唤起记忆与联想。',quote:'“有些档案，不以文字留下。”',interface:'嗅觉—触觉残留接收',path:['气味温差','身体接触','记忆唤起','材质核对'],phenomena:[['OLF-001','无源气味','短暂闻到难以立即定位来源的气味'],['TAC-002','触觉残留','接触物件后产生持续的温度或触感印象'],['TMP-003','局部温差','在同一空间注意到局部冷热或风感变化']],manifest:['气味会快速唤起具体场景','对旧物材质与温度印象深刻','进入空间先注意空气与触感','能记住物件的细微表面差异','身体接触会改变当下情绪','倾向通过实物确认一段故事'],triggers:'旧物、古建、潮湿环境、通风变化、强烈气味、温差与皮肤疲劳。',resource:'多感官记忆、物件观察、环境细节与身体边界。',risks:[['隐蔽来源','霉菌、管道、织物和清洁剂可能造成气味。'],['温差误读','空调、缝隙和湿度会制造局部冷热。'],['联想附着','熟悉气味容易自动召回人物与故事。'],['健康优先','持续异常嗅觉或触觉需先做现实检查。']],task:'七日物件观察：每次只记录气味、温度、材质和来源；不先阅读物件故事，再进行对照。'},
    'CLASS-004':{en:'PRECOGNITIVE PATTERN PROFILE',type:'时间同步型',mark:'04',folk:'预知体质',summary:'你会优先注意事件发生前的预感、重复信号与巧合时机，并自然地把当前线索投向未来可能性。',quote:'“预感是一条假设，不是一份判决。”',interface:'时间—同步性线索接收',path:['微弱预感','事件预测','提前记录','事后核验'],phenomena:[['PRE-001','前兆感','事件前出现方向不明但强烈的倾向判断'],['SYN-002','同步巧合','想法、联系与事件在短时间内重复对应'],['TIM-003','时序压缩','感觉若干事件像沿同一路径快速聚集']],manifest:['容易在变化前产生方向感','关注重复数字、话题与时机','能较早察觉关系趋势','常把梦境与后续事件对照','愿意记录命中与未命中','直觉强时仍保留验证空间'],triggers:'关系转折、计划变化、信息密集期、睡眠波动、重大决定与重复刺激。',resource:'趋势识别、时机敏感、风险预演与模式追踪。',risks:[['事后偏差','事件发生后会高估先前预感的明确程度。'],['只记命中','忽略没有发生的预测会制造高准确感。'],['模糊预测','越宽泛的内容越容易与现实对应。'],['焦虑投射','担忧本身也会被体验为强烈预感。']],task:'七日预感盲记：在事件前写明内容、期限和可验证标准；期限后同时统计命中与未命中。'},
    'CLASS-005':{en:'DREAM INTERFACE PROFILE',type:'梦境接触体质',mark:'05',folk:'梦境接触体质',summary:'梦境是你最活跃的灵能入口；人物、地点、情绪与象征会在非清醒状态中被重新组织并在醒后保留。',quote:'“梦不是结论；它是等待现实校对的内部记录。”',interface:'梦境信息接收',path:['现实经历','睡眠重组','醒后残留','现实对照'],phenomena:[['DREAM-004','重复场景梦','同一地点、道路、房间或人物跨梦境出现'],['SYNC-002','梦境同步','梦中元素与后续现实产生相似或巧合对应'],['DREAM-007','醒后残留','画面、声音、情绪或身体感在醒后持续']],manifest:['梦境具有连续人物与地点','反复梦见相近道路或房间','醒后保留清晰画面和情绪','进入现实场景时产生梦境熟悉感','重大变化前后梦境密度增加','会对照梦境与现实重复符号'],triggers:'睡眠节律变化、陌生地点、关系转折、重大压力、旧物照片与连续疲劳。',resource:'梦境叙事记忆、象征联想、重复线索识别与长期记录。',risks:[['事后选择性对应','只记住与现实相符的梦境部分。'],['醒后补写','回忆和解释时加入原梦没有的细节。'],['睡眠污染','疲劳、压力和作息变化会增强梦境。'],['单次体验定论','一次相似不等于预知或外部讯息。']],task:'七日梦境—现实对照：醒来只记录原始人物、地点、物件、声音与情绪；第七天才分析重复结构。'},
    'CLASS-006':{en:'EMPATHIC RESONANCE PROFILE',type:'情绪共振型',mark:'06',folk:'共情体质',summary:'你会快速捕捉他人的情绪变化、关系张力与群体气氛，身体信号和听觉语调会成为重要协同通道。',quote:'“感受到别人，不等于必须替别人承担。”',interface:'人际情绪场接收',path:['群体气氛','情绪镜像','身体共振','边界复位'],phenomena:[['EMP-001','他感共振','接近某人后情绪或身体状态快速改变'],['GRP-002','群体场压','进入群体后感到明显的紧张、兴奋或疲惫'],['MIR-003','情绪镜像','在对方未明说时先感到相似情绪']],manifest:['很快察觉熟人情绪变化','群体沉默时感到未说出口的信息','容易被冲突氛围消耗','身体会随关系张力变化','能判断一部分感受的来源','需要独处恢复边界'],triggers:'密集人群、亲密关系冲突、照护角色、封闭会议、持续社交与睡眠不足。',resource:'情绪识别、人际洞察、气氛调节与关系预警。',risks:[['读心误区','察觉情绪不等于知道对方具体想法。'],['边界模糊','长期代入他人可能忽略自己的需求。'],['情绪感染','压力环境会自然改变个体情绪。'],['责任过载','不必为所有人的状态负责。']],task:'七日情绪边界表：分别记录“我的感受、观察到的事实、我猜测的他人状态”，事后再核对。'},
    'CLASS-007':{en:'SOMATIC WARNING PROFILE',type:'身体预警型',mark:'07',folk:'体感体质',summary:'你的身体往往先于语言作出反应。心跳、寒意、压迫、疲劳和肌肉紧张会成为判断环境的第一组信号。',quote:'“身体会报警，但报警原因仍需排查。”',interface:'身体预警信号接收',path:['环境刺激','身体报警','状态辨识','恢复核验'],phenomena:[['SOM-001','无故寒意','特定地点或话题出现短暂发冷或起鸡皮'],['SOM-002','心律预警','压力或异常场景中先感到心跳呼吸变化'],['PRS-003','空间压迫','进入某些环境后出现明显沉重或不适']],manifest:['进入陌生场景先有身体反应','会留意心跳呼吸和冷热变化','人多嘈杂时容易疲惫','身体状态影响空间判断','能觉察压力累积','有自己的恢复方式'],triggers:'高压、噪声、人群、封闭空间、疲劳、咖啡因、温差与身体不适。',resource:'身体觉察、风险预警、节律管理与恢复意识。',risks:[['生理因素','睡眠、血糖、咖啡因等都可能改变体感。'],['焦虑循环','关注身体信号会进一步放大信号。'],['环境误归因','不适不一定来自地点或他人。'],['医疗优先','持续胸痛、呼吸困难等应及时就医。']],task:'七日身体基线：记录睡眠、饮食、咖啡因、地点与体感强度；先比较生理变量，再讨论场域。'},
    'CLASS-008':{en:'SPATIAL FIELD PROFILE',type:'场域读取型',mark:'08',folk:'场域感应体质',summary:'你对空间动线、建筑尺度、出入口与氛围变化特别敏感；环境共振和视觉细节共同构成地点判断。',quote:'“空间会说话，但先要听懂它的结构。”',interface:'空间—场域信息接收',path:['进入地点','动线扫描','氛围判断','路径复核'],phenomena:[['GEO-001','场域压感','进入地点后迅速产生舒适或排斥感'],['HSE-002','建筑记忆','对旧建筑、房间和走廊形成持续印象'],['PTH-003','路径回声','对路线、出口与空间错位高度敏感']],manifest:['进入陌生处先看出口动线','能快速记住建筑布局','对不协调摆设十分敏感','特定房间带来稳定情绪变化','容易记住地点胜过人名','会重走路线确认判断'],triggers:'旧建筑、地下空间、狭窄通道、复杂动线、陌生城市与光线变化。',resource:'空间记忆、现场观察、路线规划与环境安全感。',risks:[['建筑因素','光线、通风、噪声会直接影响场域感。'],['首因效应','第一次不适可能长期影响后续判断。'],['故事污染','先知道传说会改变地点体验。'],['路径疲劳','迷路或疲劳会增强空间压迫。']],task:'七日盲场域记录：先不查地点故事，记录光线、气味、声音、动线与身体感，再查现实资料。'},
    'CLASS-009':{en:'MEDIUMSHIP PROFILE',type:'意识接触体质',mark:'09',folk:'意识接触体质',summary:'你最容易感知带有人物感、意识感或讯息意图的异常体验，并通过词句、画面、梦境或身体感觉保存线索。',quote:'“接触感可以被记录，但来源必须保持开放。”',interface:'人物—意识接触感接收',path:['人物或场所','存在感触发','讯息成形','独立核验'],phenomena:[['MED-001','存在感知','在空旷或安静地点感到明显的人物感或意识感'],['MED-002','象征讯息','接触照片、故事或遗物后浮现词句、画面或名字'],['MED-003','接触梦境','梦见已故或陌生人物并保留清晰讯息感']],manifest:['在纪念场所或旧宅反应明显','人物照片可能触发强烈接触感','梦境中出现清晰人物讯息','写作时浮现未计划内容','对哀伤场域异常敏感','能先记录再判断来源'],triggers:'纪念场所、旧宅、人物遗物、丧失与哀伤阶段、梦境、冥想和自动书写。',resource:'人物意象、象征讯息、梦境接触与原始记录能力。',risks:[['哀伤投射','丧失与怀念可能形成强烈人物感。'],['期待效应','预先知道故事会影响体验。'],['内心语言','内在语言可能被误认为外部讯息。'],['事后补充','模糊信息容易在核对后被补全。']],task:'七日意识接触记录：保存原始词句、画面、时间、情绪和已知背景；禁止事后修改。'},
    'CLASS-010':{en:'ANCESTRAL IMPRINT PROFILE',type:'家族传承型',mark:'10',folk:'传承体质',summary:'家族故事、地方传统、旧物和长辈叙述会成为你的主要解释入口；你倾向追溯体验背后的来处。',quote:'“传承给你线索，也可能给你一副滤镜。”',interface:'家族—地方叙事接收',path:['旧物传说','家族叙事','身份共鸣','来源考证'],phenomena:[['ANC-001','家族回声','不同长辈反复提到相近人物、禁忌或经历'],['OBJ-002','旧物附着','特定物件持续承载强烈情感和故事'],['LOC-003','地方传承','个人体验与地方民俗、传说产生连接']],manifest:['喜欢追问家族故事来源','旧照片和遗物带来强烈联想','会记住长辈的禁忌与习惯','将当下感受联系成长环境','对地方史和民俗敏感','能把传承当线索而非定论'],triggers:'祭祀节日、返乡、旧物整理、长辈叙述、地方遗址与身份转折。',resource:'口述史、文化记忆、来源追溯与代际理解。',risks:[['口述变形','家族故事会随代际传播而改变。'],['身份投射','希望归属会放大与传说相符的部分。'],['禁忌压力','传统解释可能增加不必要的恐惧。'],['证据分层','故事价值不等于事实已被证明。']],task:'七日家族双源访谈：同一事件分别询问两位知情者，标出一致、不同与无法确认的部分。'},
    'CLASS-011':{en:'ENVIRONMENTAL RESONANCE PROFILE',type:'自然共振型',mark:'11',folk:'环境共振体质',summary:'天气、季节、地貌、自然声场和城市环境会明显改变你的注意与能量状态，空间感知和体感共同参与判断。',quote:'“环境改变状态，状态也改变你看到的环境。”',interface:'自然—环境场接收',path:['天气地貌','状态变化','重复地点','节律校准'],phenomena:[['ENV-001','天气响应','天气变化前后情绪或身体状态明显改变'],['LAND-002','地貌共振','山林、水域、车站或街区带来稳定感受'],['SEA-003','季节回波','特定季节反复出现相近梦境、情绪或记忆']],manifest:['对天气和光线变化敏感','在自然环境中恢复更快','特定地点带来稳定状态','反复注意同一路线变化','季节会改变梦境与情绪','愿意长期记录场域差异'],triggers:'气压变化、季节交替、山林水域、旧街区、交通节点与持续室内生活。',resource:'生态观察、节律感知、地点比较与恢复环境选择。',risks:[['气象因素','气压、温度和光照会直接影响身体状态。'],['生活节律','作息变化可能与季节同时发生。'],['地点偏好','熟悉与安全感会被误认作特殊共振。'],['相关非因果','同时发生不代表环境造成全部体验。']],task:'七日环境网格：固定时间记录天气、地点、睡眠、身体和情绪，比较同地不同日与异地同状态。'},
    'CLASS-012':{en:'REMOTE PERCEPTION PROFILE',type:'远距感知体质',mark:'12',folk:'远距感知体质',summary:'你最容易对远处的人、地点、物件或未知目标产生图像、方向、材质和状态联想。',quote:'“距离可以产生想象，也可以成为一项等待验证的线索。”',interface:'远方—未知目标信息接收',path:['未知目标','远距联想','原始记录','揭示核验'],phenomena:[['REM-001','远距成像','对视野外地点突然浮现颜色、形状或布局'],['REM-002','方位感应','面对地图或目标编号产生明显方向感'],['REM-003','状态联想','在联系前对远方人物状态产生具体联想']],manifest:['突然浮现远方地点画面','对陌生空间产生布局联想','联系前感觉远方人物状态变化','对地图区域产生方向感','封闭目标触发颜色材质印象','愿意同时统计符合与不符合'],triggers:'安静独处、冥想、熟悉人物身处远方、地图与照片、封闭目标实验、梦境与半清醒状态。',resource:'远距图像、空间方向、材质联想与封闭目标记录。',risks:[['宽泛匹配','模糊描述容易匹配多种目标。'],['事后补充','揭示目标后容易改写原始印象。'],['背景泄漏','无意识获得的线索会影响判断。'],['只留命中','忽略不符合部分会高估准确度。']],task:'七日封闭目标练习：每天一次，由他人随机选图；揭示前提交颜色、形状、温度、材质、空间和方向。'}
  };
  const PROFILE_PATCH={
    'CLASS-001':{type:'视觉显像体质',folk:'视觉显像体质',powers:['异象显像','余光捕捉','镜面异常感知','图像残留读取','符号记忆','视觉现场复原'],reality:'改变光线、角度、距离和观察时间；使用相机记录；让不知道背景的人独立描述。'},
    'CLASS-002':{type:'无源听觉体质',folk:'无源听觉体质',powers:['无源声响感知','声场监听','呼唤感','回声定位','梦内听觉','语调变化识别'],reality:'记录声音方向、持续时间和重复规律；关闭可能的电器与管道；移动位置后重新判断声源。'},
    'CLASS-003':{en:'PSYCHOMETRIC SENSORY PROFILE',type:'残留感官体质',folk:'残留感官体质',summary:'你最容易通过物件、气味、温度和触感读取残留信息；旧物与场所常以身体感官先触发人物或场景联想。',interface:'物件—感官残留接收',powers:['触物感应','物件残响','气味读取','局部温差感应','材质记忆','旧物联想'],reality:'进行盲测：先不查看物件来源，只记录原始气味、温度、材质和联想，再与真实信息对照。'},
    'CLASS-004':{type:'时间同步体质',folk:'时间同步体质',powers:['前兆感知','危险预感','趋势预知','同步巧合识别','时机判断','未来情境预演'],reality:'必须在事件发生前记录预测内容、时间范围和验证标准；期限结束后同时统计命中与未命中。'},
    'CLASS-005':{type:'梦境接触体质',folk:'梦境接触体质',summary:'梦境是你最活跃的灵能入口；你更容易在非清醒状态中接收、重组和保留人物、地点、情绪与象征信息。',phenomena:[['DREAM-004','重复场景梦','同一地点、道路、房间或人物跨梦境出现'],['SYNC-002','梦境同步','梦中元素与后续现实产生相似或巧合对应'],['DREAM-007','醒后残留','画面、声音、情绪或身体感在醒后持续']],powers:['梦境穿行','清醒梦','连续梦境','重复梦追踪','梦境同步','醒后残留读取','梦境地图建立'],reality:'醒来后立即记录原始梦境，不先查看消息；同时保留没有现实对应的梦境内容。'},
    'CLASS-006':{en:'EMPATHIC RESONANCE PROFILE',type:'情绪共振体质',folk:'情绪共振体质',summary:'你最容易感知他人的情绪、关系张力与群体气氛，并在自己的情绪或身体中形成快速共振。',interface:'人际情绪共振接收',powers:['情绪读取','情绪镜像','群体气氛感知','关系张力识别','他人状态预警','心理边界感知'],reality:'分别记录“我感受到什么”“我观察到什么事实”“我猜测对方怎样”，再通过沟通核对。'},
    'CLASS-007':{en:'SOMATIC WARNING PROFILE',type:'身体感应体质',folk:'身体感应体质',summary:'你的身体往往比意识更早察觉压力、危险和环境变化；寒意、心跳、压迫与疲劳是第一组信号。',interface:'身体预警信号接收',powers:['寒意预警','心跳感应','空间压迫感','身体雷达','危险直觉','环境过载识别'],reality:'记录睡眠、饮食、咖啡因、温度、地点和身体反应强度，先排查生理与环境原因。'},
    'CLASS-008':{type:'空间场域体质',folk:'空间场域体质',powers:['地点能量感知','空间扫描','异常区域定位','建筑记忆','动线感知','出入口定位','场域压感'],reality:'进入地点前不查看传说；先记录光线、声音、气味、温度、动线和身体反应，再查背景。'},
    'CLASS-009':{en:'MEDIUMSHIP PROFILE',type:'意识接触体质',folk:'意识接触体质',summary:'你最容易感知具有“人物感、意识感或讯息意图”的异常体验；词句、画面、梦境或身体感觉可能被理解为接触线索。',quote:'“接触感可以被记录，但来源必须保持开放。”',interface:'人物—意识接触感接收',path:['人物或场所','存在感触发','讯息成形','独立核验'],phenomena:[['MED-001','存在感知','在空旷或安静地点感到明显的人物感或意识感'],['MED-002','象征讯息','接触照片、故事或遗物后浮现词句、画面或名字'],['MED-003','接触梦境','梦见已故或陌生人物并保留清晰讯息感']],manifest:['在纪念场所或旧宅反应明显','人物照片可能触发强烈接触感','梦境中出现清晰人物讯息','写作时浮现未计划内容','对哀伤场域异常敏感','能先记录再判断来源'],triggers:'纪念场所、旧宅、人物遗物、丧失与哀伤阶段、梦境、冥想和自动书写。',resource:'人物意象、象征讯息、梦境接触与原始记录能力。',powers:['无形存在感知','意识接触感','亡者梦境接触','象征讯息接收','自动书写倾向','突发人物意象','哀伤场域感应'],risks:[['哀伤投射','丧失与怀念可能形成强烈人物感。'],['期待效应','预先知道故事会影响体验。'],['内心语言','内在语言可能被误认为外部讯息。'],['事后补充','模糊信息容易在核对后被补全。']],task:'七日意识接触记录：保存原始词句、画面、时间、情绪和已知背景；禁止事后修改。',reality:'先记录原始词句、画面和时间，不先判断来源；只对能够独立核实的信息进行对照。'},
    'CLASS-010':{en:'ANCESTRAL IMPRINT PROFILE',type:'家族印记体质',folk:'家族印记体质',summary:'你最容易通过家族历史、祖源故事、旧物和地方传统获得灵异线索，并在个人经历中察觉代际重复。',quote:'“血脉留下线索，但线索不等于命运。”',interface:'祖源—家族印记接收',powers:['祖源感应','家族印记读取','旧物共鸣','代际重复感知','地方传承连接','家族记忆追溯'],reality:'同一事件分别询问两位以上知情者，区分一致内容、不同内容和无法确认内容。'},
    'CLASS-011':{type:'环境共振体质',folk:'环境共振体质',summary:'你最容易与天气、季节、地貌和自然环境产生状态共振；身体、情绪、梦境和注意力会随环境节律变化。',powers:['天气感知','季节回波','地貌共鸣','自然场感应','环境节律同步','自然恢复'],reality:'固定时间记录天气、地点、睡眠、身体和情绪，比较同一地点不同天气与不同地点相同状态。'},
    'CLASS-012':{en:'REMOTE PERCEPTION PROFILE',type:'远距感知体质',folk:'远距感知体质',summary:'你最容易对远处的人、地点、物件或未知目标产生图像、方向、材质和状态联想。',quote:'“距离可以产生想象，也可以成为一项等待验证的线索。”',interface:'远方—未知目标信息接收',path:['未知目标','远距联想','原始记录','揭示核验'],phenomena:[['REM-001','远距成像','对视野外地点突然浮现颜色、形状或布局'],['REM-002','方位感应','面对地图或目标编号产生明显方向感'],['REM-003','状态联想','在联系前对远方人物状态产生具体联想']],manifest:['突然浮现远方地点画面','对陌生空间产生布局联想','联系前感觉远方人物状态变化','对地图区域产生方向感','封闭目标触发颜色材质印象','愿意同时统计符合与不符合'],triggers:'安静独处、冥想、熟悉人物身处远方、地图与照片、封闭目标实验、梦境与半清醒状态。',resource:'远距图像、空间方向、材质联想与封闭目标记录。',powers:['远距成像','方位感应','远方人物状态感知','陌生空间联想','封闭目标描述','地图目标感应','远距讯息核验'],risks:[['宽泛匹配','模糊描述容易匹配多种目标。'],['事后补充','揭示目标后容易改写原始印象。'],['背景泄漏','无意识获得的线索会影响判断。'],['只留命中','忽略不符合部分会高估准确度。']],task:'七日封闭目标练习：每天一次，由他人随机选图；揭示前提交颜色、形状、温度、材质、空间和方向。',reality:'采用封闭目标：不知道目标时先写下颜色、形状、温度、材质、空间和方向，提交后才揭示。'}
  };
  Object.entries(PROFILE_PATCH).forEach(([id,patch])=>Object.assign(ROLE[id],patch));
  const HIDDEN_PROFILE={id:'HIDDEN CLASS-013',name:'多重灵能者',type:'多通道灵能体质',mark:'13',summary:'你不是单一能力者，而是以一个主入口为核心、多个通道同时活跃的复合灵能结构。',quote:'“多重不是更强，而是需要更精确的边界。”'};
  const HIDDEN_TAG_RULES=[
    {name:'星界漫游倾向',keys:['T6','T4','T8','T12'],min:62,plain:'梦境、空间、身体与远距联想同时活跃，可能出现漂浮、离体视角或远方地点梦境。相似体验也可能由清醒梦、睡眠瘫痪、入睡抽动或前庭感觉产生。'},
    {name:'气场读取倾向',keys:['T1','T7','T8'],min:65,plain:'视觉细节、他人情绪和身体反应共同形成对人物状态的整体判断；它不等于能够直接读心。'},
    {name:'自动书写倾向',keys:['T9','T2','T6'],min:62,metric:'record',metricMin:55,plain:'人物感、语言感与梦境内容可能在书写时形成连续词句；仍需区分自由联想、内在语言与可独立核实的信息。'},
    {name:'过去信息回溯倾向',keys:['T3','T9','T10','T4'],min:60,plain:'旧物、人物故事、家族记忆和地点感受容易交叉连接，形成对过去场景的具体联想。'},
    {name:'动物心感倾向',keys:['T7','T11','T8'],min:63,plain:'你可能较快察觉动物的紧张、警戒和接近意愿，但不代表能够获得动物的明确语言。'},
    {name:'地脉共生倾向',keys:['T11','T4','T8'],min:65,plain:'自然环境、地貌结构与身体状态之间容易形成稳定联动，某些地点可能让你更快恢复或明显不适。'},
    {name:'异常追踪倾向',keys:['T4','T5','T10'],min:60,metric:'evidence',metricMin:60,plain:'你容易发现叙述矛盾、记忆空白与未完成事件，并倾向建立时间线进行核查。'}
  ];
  const BASELINE={en:'BASELINE OBSERVATION PROFILE',type:'基础观察型',mark:'00',folk:'基础观察样本',summary:'本次记录没有形成足够突出的主导通道。你的回答更接近日常感知基线，暂时不应被强行归入十二种灵能身份。',quote:'“没有形成异常峰值，也是一份有效记录。”',interface:'日常感知基线',path:['日常刺激','一般注意','现实判断','持续观察'],phenomena:[['BASE-001','低频体验','各类异常体验均未形成稳定高频响应'],['BASE-002','分布平缓','十二通道之间没有明显突出的主入口'],['BASE-003','待观察状态','当前状态不足以支持更具体的身份归档']],manifest:['大部分体验处于日常可解释范围','没有持续突出的单一感知入口','对异常线索的响应频率较低','能够维持普通现实判断','可能受当前状态和答题时段影响','适合先记录再决定是否复测'],triggers:'状态变化、睡眠波动、重大生活事件或进入陌生环境后，可重新观察。',resource:'现实判断、稳定边界、低过载风险与开放观察。',powers:['日常感知','现实判断','状态记录','延迟归类'],reality:'只记录确实发生的体验、当时状态和现实来源，不为了获得身份而修改答案。',risks:[['强行认领','不要因为期待某个身份而修改真实回答。'],['一次定型','低响应只代表当前记录，不是永久身份。'],['忽略状态','疲劳、压力和答题理解会改变结果。'],['神秘化压力','不需要通过异常身份证明个人价值。']],task:'七日日常基线记录：只记录确实发生的体验、当时状态和现实来源；若仍无稳定峰值，保留基础观察身份。'};
  const LABEL=['从未符合','极少符合','偶尔符合','有时符合','经常符合','高度符合'];
  const $=s=>document.querySelector(s);
  const $$=s=>Array.from(document.querySelectorAll(s));
  const byId=id=>document.getElementById(id);
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  function installScreens(){
    const result=byId('result');
    const test=document.createElement('section');
    test.id='test';test.className='screen final-test';
    test.innerHTML='<div class="scan-top"><div><p id="module" class="eyebrow"></p><p id="subjectId" class="mono"></p></div><div><p id="progressText" class="mono"></p><div id="progressRail" class="progress-rail"></div><p id="progressCaption" class="entry-note"></p></div></div><article class="question"><div class="q-index"><strong id="qNumber"></strong><p id="qCode" class="eyebrow"></p></div><div class="q-copy"><p class="eyebrow">CURRENT OBSERVATION / 当前观察点</p><h1 id="qText"></h1><p class="question-hint">请选择最接近你过去三个月稳定状态的一项。犹豫时选中间档；这不是对超自然能力的证明。</p><div id="options" class="options"></div></div></article><div class="test-nav"><button id="prev" class="text-button" type="button">← 返回上一观察点</button><span class="entry-note">答案可返回修改 · 自动保存在本设备</span></div>';
    const analysis=document.createElement('section');
    analysis.id='analysis';analysis.className='screen final-analysis';
    analysis.innerHTML='<p class="eyebrow">ARCHIVE CORE / STRUCTURAL READING</p><div class="analysis-glyph">∆</div><h1>正在装配你的<br>完整异常认知档案</h1><p id="log" class="mono">读取十二感知接口…</p><div class="analysis-lines"><i></i><i></i><i></i><i></i></div>';
    result.before(test,analysis);
  }

  function installForm(){
    const form=$('.archive-form');
    const inputs=form.querySelectorAll('input');
    const selects=form.querySelectorAll('select');
    inputs[0].id='alias';
    selects[0].id='age';selects[1].id='gender';
    inputs[1].id='region';selects[2].id='occupation';
    form.setAttribute('onsubmit','event.preventDefault();BACE70.start()');
    $('.quick-nav').style.display='none';
    const coverTitle=$('#cover h1');
    coverTitle.innerHTML='70题，识别你的<br><em>灵异体质与通灵天赋</em>';
    $('#cover .lead').textContent='从灵视、灵听、触物、梦境、预知、共感、灵媒到遥视，70个观察点将定位你的主感知入口，并用普通人能理解的语言解释灵骸外壳、信息筛网、解释底色与现实校验方式。';
    const boundary=document.createElement('p');
    boundary.className='cover-boundary';
    boundary.textContent='BACE 原创超自然世界观互动测试 · 结果是体验倾向与角色原型，不是超自然能力认证，也不具有医疗或心理诊断效力。';
    $('#cover .entry-note').after(boundary);
    const contactNote=document.createElement('p');
    contactNote.className='archive-contact';
    contactNote.textContent='BACE档案咨询 VX：BACE189420260908';
    $('#cover .entry-note').after(contactNote);
    const subjectContact=document.createElement('p');
    subjectContact.className='archive-contact archive-contact-inline';
    subjectContact.textContent='档案咨询 VX：BACE189420260908';
    $('.dossier .muted').append(document.createElement('br'),subjectContact);
    const resultContact=document.createElement('p');
    resultContact.className='archive-contact result-contact';
    resultContact.textContent='档案咨询 VX：BACE189420260908';
    $('.result-head').append(resultContact);
  }

  const QUESTIONS=TRAITS.flatMap(([id,name])=>BANK[id].map((text,i)=>({id:`${id}-${i+1}`,module:`${name} / ${id}`,text,trait:id}))).concat(STRUCT.map(x=>({id:x[0],module:x[1],text:x[2],metric:x[3]})));
  const phaseOf=i=>i<60?'十二感知通道':i<62?'灵骸外壳':i<65?'鞘—皮质屏蔽体':i<68?'核心信念岩层':'认知程序群';
  const fmtDate=()=>new Date().toLocaleDateString('zh-CN',{year:'numeric',month:'2-digit',day:'2-digit'}).replaceAll('/','.');
  const average=a=>a.length?Math.round(a.reduce((x,y)=>x+y,0)/a.length):0;

  window.BACE70={
    answers:Array(70).fill(null),index:0,person:null,id:'',result:null,
    go(id){$$('.screen').forEach(x=>x.classList.remove('active'));byId(id).classList.add('active');window.scrollTo({top:0,behavior:'smooth'});},
    start(){
      const alias=byId('alias').value.trim();if(!alias){byId('alias').focus();return;}
      const state=$('input[name="state"]:checked')?.parentElement?.textContent.trim()||'普通观察者';
      this.person={alias,age:byId('age').value,gender:byId('gender').value,region:byId('region').value.trim()||'未登记',occupation:byId('occupation').value,wechat:byId('wechat')?.value.trim()||'',state};
      this.id=`BACE-CN-70-${String(Math.floor(Math.random()*999999)).padStart(6,'0')}`;
      this.index=0;this.answers=Array(70).fill(null);this.go('test');this.render();this.saveDraft();
    },
    render(){
      const q=QUESTIONS[this.index],percent=Math.round((this.index+1)/70*100);
      byId('module').textContent=`${phaseOf(this.index)} / ${q.module}`;byId('subjectId').textContent=this.id;
      byId('qCode').textContent=q.id;byId('qNumber').textContent=String(this.index+1).padStart(2,'0');byId('qText').textContent=q.text;
      byId('progressText').textContent=`STRUCTURE READ: ${percent}%`;byId('progressCaption').textContent=`当前层：${phaseOf(this.index)}｜第 ${this.index+1} / 70 个观察点`;
      byId('progressRail').innerHTML=Array.from({length:14},(_,i)=>`<i class="${i<Math.ceil((this.index+1)/5)?'ready':''}"></i>`).join('');
      byId('prev').style.visibility=this.index?'visible':'hidden';
      byId('options').innerHTML=LABEL.map((x,i)=>`<button type="button" class="option ${this.answers[this.index]===i?'selected':''}" data-value="${i}"><b>0${i}</b><span>${x}</span></button>`).join('');
      $$('#options .option').forEach(btn=>btn.addEventListener('click',()=>this.answer(Number(btn.dataset.value))));
    },
    answer(v){this.answers[this.index]=v;this.saveDraft();if(this.index===69)this.analyze();else{this.index++;this.render();}},
    prev(){if(this.index){this.index--;this.render();}},
    saveDraft(){localStorage.setItem('bace-70-draft',JSON.stringify({id:this.id,person:this.person,index:this.index,answers:this.answers}));},
    analyze(){
      this.go('analysis');
      const logs=['读取十二灵能通道…','定位灵骸外壳主入口…','解析鞘—皮质信息筛网…','比对核心信念岩层…','匹配十二灵能身份…','检测隐藏灵能倾向…','生成现实校验与七日协议…'];
      let i=0;byId('log').textContent=logs[0];
      const timer=setInterval(()=>{i++;if(i<logs.length){byId('log').textContent=logs[i];}else{clearInterval(timer);this.result=this.calculate();setTimeout(()=>this.present(),450);}},360);
    },
    calculate(){
      const traits=Object.fromEntries(TRAITS.map(([id])=>[id,0]));
      const metrics={outer:[],permeability:[],filter:[],reset:[],evidence:[],meaning:[],heritage:[],record:[],calibrate:[]};
      QUESTIONS.forEach((q,i)=>{const v=this.answers[i]??0;if(q.trait)traits[q.trait]+=v*4;else metrics[q.metric].push(v*20);});
      // 每个维度有5题：单题0—5分乘4，五题合计即为0—100，不能再次除以5。
      Object.keys(traits).forEach(k=>traits[k]=Math.max(0,Math.min(100,Math.round(traits[k]))));
      Object.keys(metrics).forEach(k=>metrics[k]=average(metrics[k]));
      // 每个身份由唯一核心通道主导，协同通道只负责细分，避免辅助维度反客为主。
      let roles=ROLE_MATRIX.map(([id,name,keys])=>({id,name,score:Math.round(traits[keys[0]]*.62+traits[keys[1]]*.23+traits[keys[2]]*.15)})).sort((a,b)=>b.score-a.score);
      const top=Object.entries(traits).map(([id,score])=>({id,name:TRAITS.find(x=>x[0]===id)[1],score})).sort((a,b)=>b.score-a.score);
      const values=Object.values(traits),mean=average(values),std=Math.sqrt(values.reduce((sum,v)=>sum+(v-mean)**2,0)/values.length);
      const hybrid=mean>=50&&std<=12&&values.filter(v=>v>=50).length>=8&&metrics.filter>=45&&metrics.reset>=45;
      const hiddenTags=HIDDEN_TAG_RULES.filter(rule=>rule.keys.every(k=>traits[k]>=rule.min)&&(!rule.metric||(metrics[rule.metric]||0)>=rule.metricMin));
      const spread=roles[0].score-roles[1].score;
      return{traits,metrics,roles,top,spread,hybrid,hiddenTags,mean,std:Math.round(std)};
    },
    present(){
      const r=this.result,p=r.roles[0],secondary=r.roles[1],latent=r.roles[2],top=r.top;
      const baseline=top[0].score<35;
      const d=baseline?BASELINE:ROLE[p.id];
      const grade=top.filter(x=>x.score>=80).length>=3?'L4 / 特殊观察样本':top[0].score>=80?'L3 / 高响应样本':top[0].score>=60?'L2 / 活跃样本':top[0].score>=40?'L1 / 敏感样本':'L0 / 基础观察样本';
      const m=r.metrics;
      const sheath=m.permeability>=65&&m.filter<55?'高通透响应型':m.filter>=65&&m.reset>=55?'选择性通透型':m.permeability<45?'高屏蔽型':'复位观察型';
      const sheathText=m.permeability>=65&&m.filter<55?'外部刺激较容易越过筛选边界；本次档案更重视信息减量、身体复位和现实来源检查。':m.filter>=65&&m.reset>=55?'你能接收较强体验，也有较明确的筛选与复位方式；继续保持记录和现实核对。':m.permeability<45?'你通常不会让外部刺激长时间停留，只有在特定条件下才形成高强度响应。':'你会在接收与恢复之间寻找节律，稳定作息和记录有助于分辨信号。';
      const layers=[['求证岩层',m.evidence],['意义岩层',m.meaning],['传承岩层',m.heritage],['秩序岩层',average([m.record,m.calibrate])]].sort((a,b)=>b[1]-a[1]);
      const belief=layers[0][0];
      const beliefText={求证岩层:'你会优先追问来源、证据与可复查时间线。',意义岩层:'你会追问体验与当前人生、关系和选择之间的意义。',传承岩层:'你会把体验放入家族、地方和历史叙事中理解。',秩序岩层:'你会通过分类、记录和方法建立个人解释秩序。'}[belief];
      const program=m.record>=65&&m.calibrate>=65?'双重校准程序':m.record>=m.calibrate?'记录归档程序':'现实校准程序';
      const programText=program==='双重校准程序'?'先完整保留体验，再利用新证据修正解释。':program==='记录归档程序'?'先留下原始材料，延后解释，避免记忆被结论改写。':'先寻找普通现实解释与反例，再决定是否进入异常档案。';
      const shell=`${top[0].name}主接口型`;
      const shellText=`灵骸外壳就是你的主要感知入口。你首先通过「${top[0].name}」注意到线索，再由「${top[1].name}」与「${top[2].name}」形成协同。`;

      $('.identity-card .stamp').textContent=grade;$('.identity-card h2').textContent=this.person.alias;$('.role-mark').textContent=d.mark;
      $('.identity-card .mono').textContent=this.id;
      const idPs=$$('.identity-card p');if(idPs[2])idPs[2].textContent=`生成日期：${fmtDate()}`;if(idPs[3])idPs[3].textContent=`${this.person.region} / ${this.person.occupation}`;
      const roleCard=$('.role-card');roleCard.querySelector('h1').textContent=baseline?'基础观察样本':p.name;
      roleCard.querySelector('h3').textContent=baseline?'CLASS-000 · BASELINE OBSERVATION':`${p.id} · ${d.en}`;
      roleCard.querySelector('h3').nextElementSibling.textContent=baseline?'本次未形成足够清晰的主导通道。它不代表“没有体质”，而表示当前回答更接近日常基线；建议在状态变化后重新观察，不强行认领身份。':`${d.summary} 你的前三通道是${top[0].name}、${top[1].name}与${top[2].name}；分类区分度为${r.spread>=10?'高':r.spread>=5?'中':'低'}，因此结果应作为个人观察假设，而非能力证明。`;
      roleCard.querySelector('.eyebrow').textContent='PRIMARY PSIONIC IDENTITY / 灵能身份';
      roleCard.querySelector('.tag-row').innerHTML=[d.folk,shell,sheath,belief,r.hybrid?HIDDEN_PROFILE.name:null].filter(Boolean).map(x=>`<span>${esc(x)}</span>`).join('');roleCard.querySelector('blockquote').textContent=d.quote;
      const layerCards=$$('.layer');
      [[shell,shellText],[sheath,sheathText],[belief,beliefText],[program,programText]].forEach((v,i)=>{layerCards[i].querySelector('h3').textContent=v[0];layerCards[i].querySelector('p:last-child').textContent=v[1];});
      this.renderMatrix(r.traits);
      const relation=$$('.relation-grid .note');relation[0].querySelector('h2').textContent='主、副、潜在灵能天赋';relation[0].querySelector('p:last-child').innerHTML=baseline?'当前不强行分配灵能身份。建议先记录真实发生的体验，再于不同睡眠、压力和环境状态下复测。':`<b>主天赋：${top[0].id} ${top[0].name}</b>，是最稳定的信息入口；<b>副天赋：${top[1].id} ${top[1].name}</b>，负责协同放大；<b>潜在天赋：${top[2].id} ${top[2].name}</b>，通常只在特定环境、压力或睡眠状态下活跃。它们属于同一个「${p.name}」身份，不是三个互相竞争的角色。`;
      relation[1].querySelector('p:last-child').textContent=d.task;
      this.updateExpanded(d,r,{p,secondary,latent,grade,shell,sheath,belief,program,baseline});
      const safeRecord={id:this.id,person:{...this.person,wechat:this.person.wechat?'已登记（仅本设备）':''},result:r,generated:new Date().toISOString()};
      localStorage.setItem('bace-full70',JSON.stringify(safeRecord));localStorage.removeItem('bace-70-draft');this.go('result');
    },
    renderMatrix(traits){
      const matrix=$('.matrix');let radar=matrix.querySelector('.radar-wrap');if(!radar){radar=document.createElement('div');radar.className='radar-wrap';matrix.querySelector('.trait-grid').before(radar);}
      const cx=210,cy=210,max=145,keys=TRAITS.map(x=>x[0]);
      const point=(i,r)=>{const a=-Math.PI/2+i*Math.PI*2/12;return`${(cx+Math.cos(a)*r).toFixed(1)},${(cy+Math.sin(a)*r).toFixed(1)}`;};
      const rings=[.25,.5,.75,1].map(k=>`<polygon points="${keys.map((_,i)=>point(i,max*k)).join(' ')}"/>`).join('');
      const axes=keys.map((_,i)=>`<line x1="${cx}" y1="${cy}" x2="${point(i,max).split(',')[0]}" y2="${point(i,max).split(',')[1]}"/>`).join('');
      const values=keys.map((k,i)=>point(i,max*traits[k]/100)).join(' ');
      const labels=TRAITS.map(([id,name],i)=>{const [x,y]=point(i,max+28).split(',');return`<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle">${id} ${name}</text>`;}).join('');
      radar.innerHTML=`<div><p class="eyebrow">PERSONAL PERCEPTION NETWORK</p><h3>个人感知网络图</h3><p>黄色区域显示十二通道相对分布；它是本次答题倾向，不是能力强度。</p></div><svg viewBox="0 0 420 420" role="img" aria-label="十二维感知雷达图"><g class="radar-grid">${rings}${axes}</g><polygon class="radar-value" points="${values}"/>${labels}</svg>`;
      $('.trait-grid').innerHTML=TRAITS.map(([id,name])=>`<div class="trait"><span>${id} ${name}</span><i><b style="width:${traits[id]}%"></b></i><strong>${traits[id]}%</strong></div>`).join('');
    },
    updateExpanded(d,r,x){
      const classId=x.baseline?'CLASS-000':x.p.id;
      const className=x.baseline?'基础观察样本':x.p.name;
      $('.verdict-main .archive-code').textContent=`${classId} / ${d.type}`;
      $('.verdict-main h2').innerHTML=`你的灵异体质原型：<em>${esc(d.folk)}</em>`;
      $('.verdict-main h2').nextElementSibling.textContent=`在 BACE 世界观中，你更接近「${d.type}」：${d.summary} 这是超自然叙事框架下的角色解释，不是对通灵能力的事实认证。`;
      const dd=$$('.verdict-meta dd');if(dd[0])dd[0].textContent=d.folk;if(dd[1])dd[1].textContent=d.interface;if(dd[2])dd[2].textContent=r.spread>=10?'高':r.spread>=5?'中':'低';if(dd[3])dd[3].textContent=x.grade;if(dd[4])dd[4].textContent='不适用';
      const powers=d.powers||['感知记录','线索观察','现实核验','状态管理'];
      const powersGrid=$('.powers-grid');
      if(powersGrid)powersGrid.innerHTML=powers.slice(0,6).map((power,i)=>`<article><span>0${i+1}</span><h3>${esc(power)}</h3><p><b>BACE设定：</b>这是「${esc(d.folk)}」中的一种功能称谓。</p><p><b>普通解释：</b>${esc(d.manifest[i%d.manifest.length])}。</p></article>`).join('');
      const talentGrid=$('.talent-grid');
      if(talentGrid)talentGrid.innerHTML=r.top.slice(0,3).map((talent,i)=>`<article class="talent-${i+1}"><span>${['主灵能天赋','副灵能天赋','潜在灵能天赋'][i]}</span><h3>${talent.id} ${esc(talent.name)} · ${talent.score}%</h3><p>${esc(TRAIT_PLAIN[talent.id])}</p><small>${['最稳定的信息入口','负责协同放大和连接','通常在特定情境下活跃'][i]}</small></article>`).join('');
      const hidden=$('.hidden-profile');
      if(hidden){
        const blocks=[];
        if(r.hybrid)blocks.push(`<article class="hidden-class"><span>HIDDEN CLASS-013</span><h3>${HIDDEN_PROFILE.name}</h3><p>${HIDDEN_PROFILE.summary}</p><blockquote>${HIDDEN_PROFILE.quote}</blockquote></article>`);
        r.hiddenTags.forEach(tag=>blocks.push(`<article><span>HIDDEN TALENT</span><h3>${esc(tag.name)}</h3><p>${esc(tag.plain)}</p></article>`));
        hidden.innerHTML=blocks.length?`<div class="hidden-heading"><p class="eyebrow">HIDDEN PSIONIC TRACE / 隐藏灵能倾向</p><h3>本次触发的复合结构</h3></div><div class="hidden-grid">${blocks.join('')}</div>`:'<p class="hidden-empty">本次没有触发隐藏灵能身份或复合标签。这不代表能力不足，只表示当前结构更集中、边界更清晰。</p>';
      }
      $('.phenomena-grid').innerHTML=d.phenomena.map((p,i)=>`<article><span>0${i+1} / ${esc(p[0])}</span><h3>${esc(p[1])}</h3><p>${esc(p[2])}</p><b>${i===0?'主现象':'协同现象'}</b><em>${i===0?'高关联':'中度关联'}</em></article>`).join('');
      const evidenceHeading=$('.evidence-section .section-heading h2');
      if(evidenceHeading)evidenceHeading.textContent=x.baseline?'为什么暂不分配十二种灵能身份':`为什么你的灵能身份是“${className}”`;
      const interfaceCaption=$('.interface-section .section-heading > p');
      if(interfaceCaption)interfaceCaption.textContent=`灵骸外壳：${x.baseline?'基础观察接口':x.shell}`;
      const evidence=$('.evidence-grid');
      evidence.innerHTML=`<article><span>01 / 主天赋</span><h3>${r.top[0].id} ${r.top[0].name} · ${r.top[0].score}%</h3><p>${esc(TRAIT_PLAIN[r.top[0].id])}</p></article><article><span>02 / 副天赋</span><h3>${r.top[1].id} ${r.top[1].name} · ${r.top[1].score}%</h3><p>${esc(TRAIT_PLAIN[r.top[1].id])}</p></article><article><span>03 / 潜在天赋</span><h3>${r.top[2].id} ${r.top[2].name} · ${r.top[2].score}%</h3><p>${esc(TRAIT_PLAIN[r.top[2].id])}</p></article><article><span>04 / 身份区分度</span><h3>${r.spread>=10?'高':r.spread>=5?'中':'低'} · 差值 ${r.spread}</h3><p>${r.spread<5?'相邻灵能身份高度重叠，应把结果理解为复合结构，而不是硬性标签。':'主身份与相邻身份之间已形成可辨识边界。'}</p></article>`;
      const nodes=$$('.signal-path div');d.path.forEach((v,i)=>{nodes[i].querySelector('b').textContent=v;nodes[i].querySelector('small').textContent=['原始刺激或经历进入注意范围','在主通道中形成可感知线索','经由鞘与信念岩层被赋予意义','通过记录、对照与反证完成校准'][i];});
      const dual=$$('.dual-reading article');dual[0].querySelector('h3').textContent=d.interface;dual[0].querySelector('p:last-child').textContent=x.baseline?`在 BACE 超自然世界观中，基础观察样本不会被强行解释为梦行者或其他角色。${d.summary}`:`在 BACE 超自然世界观中，${d.summary} 相关体验会被暂时归入${d.phenomena.map(x=>x[1]).join('、')}等现象档案，等待持续观察。`;
      dual[1].querySelector('h3').textContent='普通现实解释必须同时保留';dual[1].querySelector('p:last-child').textContent=`${d.reality||'睡眠、压力、记忆重构、环境刺激、感官错觉与期待效应都可能产生相似体验。'} BACE要求世界观解释与现实解释并列记录，不能把相关性直接当因果。`;
      $('.manifest-grid ul').innerHTML=d.manifest.map(v=>`<li>${esc(v)}</li>`).join('');
      const manifestAside=$('.manifest-grid aside');const mp=manifestAside.querySelectorAll('p');manifestAside.querySelectorAll('h3')[0].nextElementSibling.textContent=d.triggers;manifestAside.querySelectorAll('h3')[1].nextElementSibling.textContent=d.resource;
      $('.risk-grid').innerHTML=d.risks.map(v=>`<article><b>${esc(v[0])}</b><p>${esc(v[1])}</p></article>`).join('');
      const protocol=$('.protocol-card');protocol.querySelector('h2').textContent=d.task.split('：')[0];
      protocol.querySelector('ol').innerHTML=`<li><b>原始记录：</b>先写发生了什么，不先解释。</li><li><b>双重假设：</b>同时保留 BACE 解释与普通现实解释。</li><li><b>现实核对：</b>改变一个环境条件，或寻找独立来源。</li><li><b>七日复盘：</b>${esc(d.task.includes('：')?d.task.split('：').slice(1).join('：'):d.task)}</li>`;
    },
    restart(){this.answers=Array(70).fill(null);this.index=0;this.go('cover');}
  };

  function installStyles(){
    const s=document.createElement('style');
    s.textContent=`
      .cover-boundary{max-width:720px;margin:14px 0 0;padding-left:12px;border-left:2px solid var(--cyan);color:#cfd4ed;font-size:13px}.archive-contact{margin:10px 0 0;color:var(--yellow);font:12px 'Share Tech Mono';letter-spacing:1px}.result-contact{margin:0 auto 0 18px}.archive-contact-inline{display:inline-block;margin-top:4px}
      .final-test{padding:45px 0}.scan-top{display:grid;grid-template-columns:1fr auto;gap:25px;padding-bottom:18px;border-bottom:1px solid var(--line)}.progress-rail{display:flex;gap:3px;margin-top:9px}.progress-rail i{display:block;width:18px;height:6px;background:rgba(255,255,255,.12)}.progress-rail i.ready{background:linear-gradient(90deg,var(--cyan),var(--yellow))}
      .question{display:grid;grid-template-columns:105px 1fr;gap:34px;min-height:540px;padding:56px 0 30px}.q-index{padding-top:8px;border-top:2px solid var(--yellow)}.q-index strong{display:block;color:var(--yellow);font:52px/1 'Share Tech Mono'}.q-index p{margin:9px 0}.q-copy h1{max-width:850px;margin:17px 0 13px;font-size:clamp(31px,4.6vw,56px);line-height:1.28;letter-spacing:-.035em}.question-hint{color:#c4c1de}.options{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:28px}.option{min-height:100px;padding:16px;border:1px solid rgba(82,233,225,.34);background:rgba(30,25,91,.65);color:var(--ink);text-align:left;cursor:pointer}.option:hover,.option.selected{border-color:var(--yellow);background:rgba(255,174,37,.13);transform:translateY(-1px)}.option b{display:block;color:var(--amber);font:15px 'Share Tech Mono'}.option span{display:block;margin-top:9px;font:16px 'Noto Serif SC'}.test-nav{display:flex;justify-content:space-between;gap:15px;border-top:1px solid var(--line);padding-top:18px}
      .final-analysis{min-height:70vh;padding:12vh 0}.analysis-glyph{display:grid;place-items:center;width:92px;height:92px;border:1px solid var(--cyan);border-radius:50%;color:var(--yellow);font:42px 'Share Tech Mono';animation:baceSpin 2.4s linear infinite;box-shadow:0 0 42px rgba(82,233,225,.16)}.final-analysis h1{font-size:clamp(38px,6vw,68px)}.analysis-lines{display:flex;gap:7px;max-width:420px;margin-top:26px}.analysis-lines i{height:5px;flex:1;background:var(--cyan);animation:bacePulse 1.1s ease-in-out infinite}.analysis-lines i:nth-child(2){animation-delay:.14s}.analysis-lines i:nth-child(3){animation-delay:.28s}.analysis-lines i:nth-child(4){animation-delay:.42s}@keyframes baceSpin{to{transform:rotate(360deg)}}@keyframes bacePulse{50%{opacity:.18}}
      .radar-wrap{display:grid;grid-template-columns:.62fr 1.38fr;align-items:center;gap:18px;padding:18px 0 8px}.radar-wrap h3{margin:4px 0;font-size:24px}.radar-wrap p:last-child{color:#c8c4df}.radar-wrap svg{width:100%;max-height:480px}.radar-grid polygon,.radar-grid line{fill:none;stroke:rgba(82,233,225,.23);stroke-width:1}.radar-value{fill:rgba(255,174,37,.28);stroke:var(--yellow);stroke-width:3;stroke-linejoin:round}.radar-wrap text{fill:#fff2c4;font:12px 'Noto Serif SC'}
      @media(max-width:760px){.final-test{padding-top:28px}.scan-top{grid-template-columns:1fr;gap:5px}.question{grid-template-columns:1fr;gap:16px;min-height:auto;padding:32px 0}.q-index{display:flex;align-items:center;gap:12px}.q-index strong{font-size:31px}.q-copy h1{font-size:30px}.options{grid-template-columns:1fr 1fr}.option{min-height:84px;padding:13px}.radar-wrap{grid-template-columns:1fr}.radar-wrap svg{margin-top:-6px}.radar-wrap text{font-size:10px}.test-nav{align-items:flex-start}.cover-boundary{font-size:12px}}
      @media(max-width:390px){.options{grid-template-columns:1fr}.option{min-height:68px}.option b,.option span{display:inline;margin:0 8px 0 0}.radar-wrap text{font-size:9px}}
    `;document.head.appendChild(s);
  }

  installScreens();installForm();installStyles();
  byId('prev').addEventListener('click',()=>window.BACE70.prev());
  $$('.result-head .text-button').forEach(b=>b.setAttribute('onclick','BACE70.restart()'));
})();

