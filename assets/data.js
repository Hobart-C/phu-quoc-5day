/* 富国岛 5 天 4 晚「躺平度假」— 单一可信数据源
   查核日：2026-12-25（Asia/Shanghai，2026-12-24 首核）。所有价格为规划参考，出行前 7 天请复核。
   汇率：¥1 ≈ 3,600 ₫（仅规划换算，不是实时汇率）。
   坐标 [纬度, 经度]：来源见每个 POI 的 coordSource 与 sources；2026-12-25 已全点重核（Overpass/Nominatim）。
*/
window.PQ_DATA = {
  "meta": {
    "title": "富国岛 · 五日躺平",
    "subtitle": "两对情侣 · 法米亚纳 4 晚 · 2027 旱季",
    "checkedAt": "2026-12-25",
    "rateVndPerCny": 3600,
    "budgetRangeCny": [4000, 7000],
    "party": 4,
    "queryDate": "2027 年 1–4 月"
  },

  "pois": [
    {
      "id": "famiana",
      "nameZh": "法米亚纳度假村",
      "nameLocal": "Famiana Resort & Spa Phu Quoc",
      "searchName": "Famiana Resort & Spa Phu Quoc",
      "kind": "stay",
      "kindLabel": "大本营 · 4 晚",
      "icon": "bed",
      "coords": [10.1843279, 103.9676200],
      "precision": "high",
      "coordSource": "OpenStreetMap 节点 13643681460（纪念石）与建筑面 558599995（中心 10.1844411, 103.9680546，差约 50 m）；2026-12-25 Overpass 复核，与官网地址 Cua Lap, Duong To 吻合。",
      "coordNote": "高置信：图钉为 OSM 度假村点，建筑面中心在其东约 50 m；实际入住入口以酒店指引为准。",
      "days": [1, 2, 3, 4, 5],
      "primaryDay": 1,
      "role": "home",
      "label": { "dx": 17, "dy": -14, "align": "start" },
      "tagline": "Cua Lap 西岸 · 你们 4 晚的大本营",
      "summary": "4 晚都住这里：两座泳池、沙滩、海滩酒吧与 SPA 都在步行范围。最远只去两处：北部 Safari（约 45 分钟专车）和 30 分钟的 Mango Bay。",
      "why": "官网称度假村就在 Cua Lap 海滩边，距富国岛国际机场 6 km；地图坐标与官网地址一致。它不是“每天出门赶景点”的基地，而是这次躺平计划的主角：上午泳池、午后回房、傍晚看西岸日落。加入 Safari 后，半日外出段共 4 段，其中只有 D3 一次早起，其余时段仍以酒店为圆心。",
      "duration": "4 晚；每天至少留半天在村内",
      "price": {
        "basis": "房费已付 · 酒店记账",
        "vnd": null,
        "text": "4 晚房费不计入岛上预算。机场接送、餐饮、水疗以酒店账单为准；早餐是否含在房价以订单为准。",
        "include": "晚退视房态并收费：13:00–16:00 日房价 30%；16:00–18:00 50%；18:00 后 100%。"
      },
      "transport": "PQC 机场车程约 10–15 分钟（官网 6 km）。去 Chuan Chuan 约 8–12 分钟；去夜市 10–15 分钟；去 Mango Bay 25–30 分钟；去 Safari 约 26–30 km / 40–50 分钟专车；Versailles 步行约 4–5 分钟。",
      "booking": "机场接送请提前 24 小时联系酒店：+84 297 399 3026 · info@famianaresort.com（电话/邮箱以官网 Contact 页为准）。",
      "windows": {
        "1": "15:00 起入住；寄存行李后先熟悉泳池/海滩",
        "2": "上午–15:45 在酒店慢躺；16:35 出门",
        "3": "07:40 早餐后 08:00 出发去 Safari；15:00 后回酒店躺平",
        "4": "10:15 Versailles 泥浆+按摩；16:00 出发去 On the Rock",
        "5": "07:00–10:50 最后泳池/海滩；12:00 退房"
      },
      "cautions": [
        "入住时间自 2027-01-01 起为 15:00；早到先寄存行李，不保证早入房。",
        "想参加酒店 Cooking Class 的话，周一/三/五开课，名额有限，入住即报名；泳池 07:00–21:00、健身 06:00–20:00。",
        "酒店官网设施列有 Pick Up & Drop，但没有写免费；请直接向酒店确认接送车型、价钱和是否含在房价。",
        "两对情侣建议订两间独立房间；如房型含双人早餐/果盘等，入住时再确认一次。"
      ],
      "sources": [
        { "title": "Famiana 官网（设施、位置）", "url": "https://famianaresort.com/" },
        { "title": "Famiana 官网联系页", "url": "https://famianaresort.com/contact" },
        { "title": "Famiana 官网条款（入住/退房）", "url": "https://famianaresort.com/terms-conditions" },
        { "title": "Famiana 官网休闲活动（时间表）", "url": "https://famianaresort.com/leisure-activities" },
        { "title": "OpenStreetMap 坐标（Overpass 2026-12-25 复核）", "url": "https://www.openstreetmap.org/node/13643681460" }
      ]
    },
    {
      "id": "airport",
      "nameZh": "富国岛国际机场",
      "nameLocal": "Phu Quoc International Airport · PQC",
      "searchName": "Phu Quoc International Airport",
      "kind": "transport",
      "kindLabel": "机场 · PQC",
      "icon": "plane",
      "coords": [10.1727084, 103.9921531],
      "precision": "high",
      "coordSource": "OpenStreetMap / Nominatim 机场面位中心；2026-12-25 复核未变。",
      "coordNote": "高置信（面位级）：这是机场用地中心，只用于接送示意，不是航站楼门口；实际到发口以登机牌/司机联系为准。",
      "days": [1, 5],
      "primaryDay": 1,
      "role": "transport",
      "label": { "dx": 17, "dy": 5, "align": "start" },
      "tagline": "D1 抵达 / D5 返程 · 距离酒店约 10–15 分钟",
      "summary": "机场在酒店东南侧，官网称酒店距机场 6 km。4 人加行李用 7 座车或两辆车，不挤普通 4 座。",
      "why": "富国岛机场离 Cua Lap 很近，这是选择法米亚纳的便利之一。到达日不排任何远门，落地就回酒店换泳衣；最后一天把返程预留成“起飞前 2.5–3 小时出发”。",
      "duration": "抵达/离开各预留 20–40 分钟（取行李、装车）",
      "price": {
        "basis": "预算估算",
        "vnd": [100000, 200000],
        "unit": "/人 · 往返分摊",
        "text": "7 座车单程预算 200,000–400,000 ₫/车；4 人分摊约 100,000–200,000 ₫/人（往返）。酒店接送报价为准。",
        "include": "普通 4 座 Grab 通常只坐得下 3 位乘客+少量行李；你们 4 位成人应叫 7 座或两辆 4 座。"
      },
      "transport": "Famiana ↔ PQC：车程约 10–15 分钟（官网 6 km）。",
      "booking": "出发前至少 24 小时向酒店确认接机/送机，或在前一晚约好 Grab 7 座并让司机在到达口举牌。",
      "windows": {
        "1": "抵达后直接上车，不在机场排其他活动",
        "5": "起飞前 2.5–3 小时从酒店出发"
      },
      "cautions": [
        "夜间抵达也请提前约车；行李多时提醒司机备 7 座，不要到现场再试图塞 4 座。",
        "若 2027 年 4 月后使用新航站楼（T2），以航司出票和机场指示为准重新确认接机点。",
        "航班时刻未定：D1/D5 的时段随时班整体平移，不安排刚性预约。"
      ],
      "sources": [
        { "title": "OpenStreetMap 坐标", "url": "https://nominatim.openstreetmap.org/?q=Phu+Quoc+International+Airport" },
        { "title": "Famiana 官网（距机场 6 km）", "url": "https://famianaresort.com/about-famiana-resort-spa" }
      ]
    },
    {
      "id": "safari",
      "nameZh": "Vinpearl Safari 富国岛野生动物园",
      "nameLocal": "Vinpearl Safari Phu Quoc · Công viên Chăm sóc và Bảo tồn Động vật",
      "searchName": "Vinpearl Safari Phu Quoc, Bai Dai, Ganh Dau",
      "kind": "zoo",
      "kindLabel": "野生动物园 · D3 半日主机锚点",
      "icon": "paw",
      "coords": [10.3370872, 103.8912448],
      "precision": "high",
      "coordSource": "OpenStreetMap 主入口节点 13691987702（entrance=main）+ 相邻停车面 1499267163（中心 10.3376024, 103.8903436）；园区面 way 753491820 中心 10.3398690, 103.8958235（Nominatim 代表点 10.3393964, 103.8950113；面位范围约 10.3260–10.3538 / 103.8795–103.9121）。2026-12-25 Overpass 复核。",
      "coordNote": "高置信：图钉 = OSM 标注的园区主入口（Đường tỉnh 974 侧），紧邻地面停车场，用作落车点；它不是整个园区的几何中心，园内 Safari Bus 上车站在检票后由 staff 引导。切勿使用第三方 zoopasses 的 10.28988, 103.98402（偏差约 9 km）。",
      "days": [3],
      "primaryDay": 3,
      "role": "core",
      "label": { "dx": -14, "dy": -16, "align": "end" },
      "tagline": "D3 · 08:00 出发 · 全程唯一一次早起",
      "summary": "越南首个半野生动物保育公园（约 380 公顷、200 余种/4,000 只动物）：步行开放动物园 + 乘 Safari Bus 进半野生区，『人关笼里、兽在外面』。官方园页时刻 09:00–16:00。",
      "why": "你们点名要的动物园。它把『看动物』做成了半日结构：先在步行区看火烈鸟、鸟园与犀牛，10:00 正点看动物表演，再排 Safari Bus 穿过狮、虎、长颈鹿的自由放养区，11 点后在长颈鹿餐厅露台收尾。上午时段动物活跃、暴晒较轻，12:15 离园刚好接上阳东的蟹宴——一次早起换一天的高光，不挤占任何躺平时段。",
      "duration": "约 3.5 小时在园内（09:00–12:30）+ 往返车程约 1.5 小时",
      "price": {
        "basis": "官方价目页 + 官方订票文章 2025-10-30 · 第三方价格冲突大，出票前必须复核",
        "vnd": [800000, 950000],
        "unit": "/人",
        "text": "官方价目页（vinwonders.com，2026-12-25 核）：成人（≥140cm）950,000 ₫；100–<140cm 儿童与 ≥60 岁长者 710,000 ₫（长者需出示证件）；<100cm 免费（官方文章口径）。第三方记录：2026 年初闸口价 850,000 ₫，OTA 折后常见约 $34–37；预算按 800,000–950,000 ₫/人区间，出票前以官方订票页当日价为准。",
        "include": "官方文章列基础票含：无限次步行开放动物园、动物表演、特定时段鹦鹉免费合照、轮椅借用；部分 OTA 把「纯入场票（约 $34）」与「含游园车票（约 $37）」分开卖，Klook 等又写基础票含 Safari Bus（09:30–15:20 循环，15–30 分钟一班）——口径冲突，出票页当日确认。不含：遮阳伞租赁、喂象/喂长颈鹿等付费喂食、童车、VIP Tour；园内餐饮另点。"
      },
      "transport": "Famiana → Safari 约 26–30 km / 40–50 分钟（Đường tỉnh 974；官方联系页称自 Dương Đông 30–40 分钟，Famiana 在其南侧）。离园 → Crab House 约 21–25 km / 35–45 分钟。建议 7 座专车半日包车（含等待）1,200,000–1,800,000 ₫/车 ÷ 4 人。",
      "booking": "官方渠道：booking.vinpearl.com 搜「Vinpearl Safari Phu Quoc」（产品 vw00614）或 vinwonders.com 订票入口；OTA（Klook/Trip.com 等）常有折扣电子票。出票前核对：当日价、是否含 Safari Bus、最后入园时间（官方 2025-10 文章写 14:00 后停止入园，园区联系页与多数 OTA 写 15:00）。咨询电话 +84 297 3636 699 / 热线 1900 6677。",
      "windows": { "3": "08:00–08:15 出发 · 08:55 到主入口 · 09:00 前入园 · 12:15–12:30 离园" },
      "cautions": [
        "全行程唯一一次早起：动物上午最活跃、暴晒较轻；07:40 早餐，08:00 上车，别赖到 9 点。",
        "热带正晒 + 步行多：舒适运动鞋、帽子、防晒霜、每人 1 瓶水、驱蚊液；园内有遮荫但区间暴晒。",
        "表演与游园车时刻会因天气/活动调整，官方 Wonderpedia 2026-10 还发布过 2027 时刻表更新——入园先拍一张当日时刻牌；Zulu 舞 11:20 场常与 Safari Bus 错峰，赶不上不强求。",
        "不要自行喂食动物（仅可在工作人员指定的投喂点用园方食物，喂象等通常另收费）；不使用闪光灯拍动物；不投掷、不喧哗、不拍打笼网。",
        "最后入园时间两说并存（官方文章 14:00 / 园区联系页与 OTA 15:00）——我们上午入园不受影响，但别把 Safari 排到下午。",
        "夜间 Safari 是独立晚场（官方园页：周一/五/六/日 19:40–21:30）且需另购票，本次不排；想加行的另行买票。",
        "检票后先坐 Safari Bus 还是先逛步行区都行；半野生区车行约 30–40 分钟，排队高峰在 10:30–12:00，错峰更省时。",
        "小朋友规则：<140cm 且 <14 岁需成人陪同；长者票核年龄请带证件；储物柜在入口附近。"
      ],
      "sources": [
        { "title": "VinWonders 官方园页（时刻/表演/分区）", "url": "https://vinwonders.com/en/vinpearl-safari-phu-quoc" },
        { "title": "VinWonders 官方价目与入园规则页（950k/710k）", "url": "https://vinwonders.com/vi/vinpearl-safari-phu-quoc-gia-ve-va-quy-dinh" },
        { "title": "Vinpearl 官方订票文章（2025-10-30，含 14:00 停止入园）", "url": "https://vinpearl.com/en/vinpearl-safari-phu-quoc-ticket-all-usefull-information" },
        { "title": "Vinpearl 官方订票页（Safari 直接入园券）", "url": "https://booking.vinpearl.com/en-VND/tour/ve-vao-cua-truc-tiep-vinpearl-safari-phu-quoc-vw00614" },
        { "title": "Klook 票页（Last entry 15:00 / 含 Safari Bus 09:30–15:20）", "url": "https://www.klook.com/activity/11990-vinpearl-safari-phu-quoc-ticket/" },
        { "title": "OpenStreetMap 主入口节点（Overpass 2026-12-25）", "url": "https://www.openstreetmap.org/node/13691987702" },
        { "title": "OpenStreetMap 园区面 way 753491820", "url": "https://www.openstreetmap.org/way/753491820" },
        { "title": "Vinpearl Safari 官方地图 PDF", "url": "https://static.vinwonders.com/production/Map-Safari-_English.pdf" }
      ]
    },
    {
      "id": "chuanchuan",
      "nameZh": "Chuồn Chuồn · 山腰日落咖啡",
      "nameLocal": "Chuồn Chuồn Bistro & Sky Bar",
      "searchName": "Chuồn Chuồn Bistro & Sky Bar Phu Quoc",
      "kind": "cafe",
      "kindLabel": "咖啡 · 日落露台",
      "icon": "cup",
      "coords": [10.2088622, 103.9657591],
      "precision": "high",
      "coordSource": "OpenStreetMap 节点 4792974669；2026-12-25 Overpass 复核一致，节点并带 opening_hours 07:00–23:00 与电话 +84 773 608 883；官网地址 Sao Mai Hill, 69 Tran Hung Dao, Duong Dong。",
      "coordNote": "高置信：OSM 点位与官网地址一致；是山坡上位置，不是海滩上。",
      "days": [2],
      "primaryDay": 2,
      "role": "core",
      "label": { "dx": -15, "dy": -15, "align": "end" },
      "tagline": "D2 · 16:45–18:10 · 山上咖啡与日落",
      "summary": "离酒店最近的山腰日落露台：白日咖啡、傍晚小酌，向下看阳东屋顶与海。咖啡约 70–110k ₫，鸡尾酒约 180–200k ₫。",
      "why": "它在酒店与夜市之间，山坡上正对西边海面；Google 4.3 分 / 6,165 条评论（2026-10 数据），被称为岛上景观餐厅之一。日落位热门，建议提前订台；即使不吃饭，只点咖啡或饮料也值得坐一阵。",
      "duration": "约 1.5 小时（16:45–18:10）",
      "price": {
        "basis": "查得参考价 2026-12-24 · 平台整理",
        "vnd": [120000, 250000],
        "unit": "/人",
        "text": "咖啡约 70,000–110,000 ₫/杯；鸡尾酒约 180,000–200,000 ₫/杯；吃轻食/甜点再高些。",
        "include": "看日落不另收门票，按点单消费。价格高于本地街边咖啡。"
      },
      "transport": "Famiana 出门约 3.2–4 km 车程 / 8–12 分钟；再下山去夜市约 1 km 车程 / 4–6 分钟。",
      "booking": "电话 0297 3608 883 留 16:45 左右的日落台位（OSM 与官网一致；也可先到酒店后让前台帮忙用越文确认）。",
      "windows": { "2": "16:45–18:10；订 16:45 前后台位，留足拍照与等日落时间" },
      "cautions": [
        "景观说话、餐点其次：把它当日落咖啡厅，不要用正餐高标准要求。",
        "日落前 1 小时是热门时段，需订台；周末/春节更早订。",
        "太阳落山后约 20 分钟就全黑；回程车先叫好或让前台帮叫。"
      ],
      "sources": [
        { "title": "Phu Quoc Island Guide · 日落点", "url": "https://phuquocislandguide.com/things-to-do/sunset-spots" },
        { "title": "Chuồn Chuồn 官网", "url": "https://chuonchuonbistrobar.com/" },
        { "title": "价格与菜单参考", "url": "https://enjoyvietnamtravel.com/place/chuon-chuon-bistro-phu-quoc" },
        { "title": "OpenStreetMap 节点 4792974669", "url": "https://www.openstreetmap.org/node/4792974669" }
      ]
    },
    {
      "id": "nightmarket",
      "nameZh": "富国岛夜市",
      "nameLocal": "Chợ đêm Phú Quốc · Phu Quoc Night Market",
      "searchName": "Phu Quoc Night Market",
      "kind": "market",
      "kindLabel": "夜市 · 海鲜排档",
      "icon": "bowl",
      "coords": [10.2159860, 103.9603957],
      "precision": "high",
      "coordSource": "OpenStreetMap 节点 14338274602「Phu Quoc Night Market」；2026-12-25 Overpass 复核：周边另有面块「Chợ Đêm Dinh Cậu」（中心 10.2163, 103.9606）与「New Night Market」（10.2171, 103.9608），同属 Vo Thi Sau / Nguyen Trai 街区。",
      "coordNote": "高置信（街区级）：图钉是街区位置（非单个摊位）；导航新点，不要旧 Bach Dang 河畔市场。",
      "days": [2],
      "primaryDay": 2,
      "role": "core",
      "label": { "dx": 15, "dy": -13, "align": "start" },
      "tagline": "D2 · 18:30–20:15 · 烟火气海鲜晚餐",
      "summary": "几百米长的烤海鲜、果汁、冰品与小吃摊。先问每公斤价、看秤再点；本地鱿鱼/扇贝/海胆/蟹比“龙虾大餐”更有富国岛味道。",
      "why": "老河畔夜市在 2026 年已拆，但夜市继续在 Duong Dong 中心 Vo Thi Sau / Nguyen Trai 一带营业（Google 约 4.0 分、6,600+ 条评论，2026-10 数据）。它离 Chuan Chuan 和 Dinh Cau 都近，适合一家人边逛边点，气氛比坐进大餐厅更松。2026 年有情侣花约 680,000 ₫ 吃两人海鲜晚餐；也有 1.8M ₫/公斤的龙虾——价格差距全在“怎么点”。",
      "duration": "约 1 小时 45 分钟（18:30–20:15）",
      "price": {
        "basis": "2026 参考个案 + 预算区间",
        "vnd": [350000, 600000],
        "unit": "/人",
        "text": "海鲜按公斤称重；2026 年情侣晚餐个案约 680,000 ₫/两人；龙虾约 1,800,000 ₫/公斤。建议 350,000–600,000 ₫/人预算（含海鲜+小吃/饮）。",
        "include": "多数摊现金优先；加工/烧烤费是否另计，点前问清。约 23:00 后收摊。"
      },
      "transport": "Chuan Chuan → 夜市约 1 km / 4–6 分钟车；夜市 → Famiana 约 3.6 km 直线 / 10–15 分钟车。",
      "booking": "不需预约，18:30 前到较好；想吃固定某一家可先绕一圈看价和菜单再坐。回程车在 20:15 左右提前叫。",
      "windows": { "2": "18:30–20:15；若先去 Dinh Cau 看日落，17:00 到，18:20 步行 5 分钟来夜市" },
      "cautions": [
        "导航到当前新点（Duong Dong 中心 Vo Thi Sau / Nguyen Trai）；旧河畔市场已不再营业。",
        "先问「每公斤价、是否含做法/加工费」再看秤；选择水缸活鲜或本地小海鲜。",
        "大排档平均、部分小烤摊更香：看菜单/人气再决定，不要被门口拉客带走。",
        "看好手机与包；许多摊只收现金；不消费箍猴等动物合影。"
      ],
      "sources": [
        { "title": "Phu Quoc Island Guide · 夜市（2026 更新）", "url": "https://phuquocislandguide.com/things-to-do/night-market/" },
        { "title": "Visit Phu Quoc · 夜市指南", "url": "https://visitphuquoc.com.vn/en/what-to-eat-and-buy-at-phu-quoc-night-market" },
        { "title": "OpenStreetMap 节点 14338274602", "url": "https://www.openstreetmap.org/node/14338274602" }
      ]
    },
    {
      "id": "dintau",
      "nameZh": "Dinh Cau · 礁石古寺日落",
      "nameLocal": "Dinh Cau Temple · Đình Cậu（石山殿）",
      "searchName": "Dinh Cau Temple Phu Quoc",
      "kind": "temple",
      "kindLabel": "古寺 · 免费日落 · Plan B",
      "icon": "sun",
      "coords": [10.2172156, 103.9564314],
      "precision": "high",
      "coordSource": "OpenStreetMap 寺庙面 way 1491082316（中心 10.2172172, 103.9564177，与图钉差约 1.5 m；name:zh「石山殿」）；2026-12-25 Overpass 复核。",
      "coordNote": "高置信：OSM 寺庙多边形中心；经典礁石/寺角位就在附近，到现场跟人群走。",
      "days": [2],
      "primaryDay": 2,
      "role": "backup",
      "label": { "dx": -14, "dy": 8, "align": "end" },
      "tagline": "D2 Plan B · 经典免费日落，离夜市步行数分钟",
      "summary": "阳东镇口礁石与寺庙上的经典日落机位；17:00 左右到占位，周末人多。看完步行 5 分钟就是夜市。",
      "why": "如果 Chuan Chuan 订不到日落台、觉得咖啡厅太摆拍，或想省下咖啡钱，就换 Dinh Cau：这是岛上最经典的镇上日落点，免费，礁石剪影和晚霞非常富国岛。除了日落后人群散得快，附近就是夜市，完全不误晚餐。",
      "duration": "约 1 小时（17:00–18:20）",
      "price": { "basis": "免费公共场所", "vnd": null, "text": "免费进入；可在夜市吃晚餐。", "include": "请衣着得体，寺庙区域保持安静。" },
      "transport": "Famiana 打车约 10–15 分钟；Dinh Cau 步行到夜市约 5 分钟。",
      "booking": "无需预约；17:00 到占礁石位置。",
      "windows": { "2": "17:00–18:20 看日落；18:25 步行去夜市" },
      "cautions": [
        "周末/节假日人多，礁石湿滑，别为了机位站到浪打的边缘。",
        "穿不滑的鞋，带防蚊；寺庙区域勿穿过露或大声喧哗。",
        "日落后天黑很快，步行去夜市沿主路走、手机灯别直照人。"
      ],
      "sources": [
        { "title": "Phu Quoc Island Guide · 日落点", "url": "https://phuquocislandguide.com/things-to-do/sunset-spots" },
        { "title": "OpenStreetMap 寺庙面 1491082316", "url": "https://www.openstreetmap.org/way/1491082316" }
      ]
    },
    {
      "id": "crabhouse",
      "nameZh": "Crab House · 蟹与海鲜",
      "nameLocal": "Crab House · 26 Nguyen Trai",
      "searchName": "Crab House 26 Nguyen Trai Street Duong Dong Phu Quoc",
      "kind": "restaurant",
      "kindLabel": "海鲜午餐 · 当地人气店",
      "icon": "fish",
      "coords": [10.2167587, 103.9600509],
      "precision": "high",
      "coordSource": "OpenStreetMap 节点 7088444285「crab house」（Nguyễn Trãi 街，2 Dương Đông）；2026-12-25 Nominatim 复核仍在。另有一个同名旧节点 7111660887 在 Ngô Quyền 街（10.2219970, 103.9584607，约 600 m 外），疑似旧址/重复。",
      "coordNote": "高置信：图钉 = Nguyễn Trãi 主街点，对应官网地址 26 Nguyen Trai；上车报「Crab House, 26 Nguyen Trai」，不要导航到 Ngô Quyền 那个旧点；到店后如发现已搬迁，以门店为准。",
      "days": [3],
      "primaryDay": 3,
      "role": "core",
      "label": { "dx": 14, "dy": 22, "align": "start" },
      "tagline": "D3 · 13:15–14:30 · 出园后的蟹宴晚午餐",
      "summary": "阳东人气海鲜馆：大蒜黄油蟹、蟹肉炒饭、烤海鲜；官网说从 2015 年做起。人均预算 300–600k ₫，刚好接在 Safari 离园之后。",
      "why": "从 Safari 南下回程顺路：12:15–12:30 离园，35–45 分钟车到 26 Nguyễn Trãi，13:15 落座吃蟹——比回酒店再出门省一整趟车。有冷气/室内座位，与 D2 夜市的大排档风格错开；开店 11:00–22:00，13:15 到能避开最挤的午峰。",
      "duration": "约 1 小时 15 分钟",
      "price": {
        "basis": "平台估算 · 2026-12-24",
        "vnd": [300000, 600000],
        "unit": "/人",
        "text": "人均约 300,000–600,000 ₫；蟹与海鲜按公斤/份计价，具体看当天货与点法。",
        "include": "用餐高峰会等位；可先电话留位，确认海鲜现价与份量。"
      },
      "transport": "Safari → Crab House 约 21–25 km / 35–45 分钟（沿 ĐT974 南下）；Crab House → Famiana 约 5–6 km / 12–15 分钟。",
      "booking": "电话 0297 3845 067；请酒店前台帮约 13:15、4 人、姓名与电话；把 Safari 离园时间告诉接车司机。",
      "windows": { "3": "13:15–14:30；专车从 Safari 园区停车场直接接" },
      "cautions": [
        "蟹类按重量，点前确认每公斤价、做法和加工费；预算 300–600k/人已吃得很好。",
        "蟹具/手套可能另收/需问，穿浅色衣服小心酱汁。",
        "如果这天不想吃海鲜，可将本餐换回酒店轻食或 Bún Quậy，把预算留给 D3 酒店 SPA。"
      ],
      "sources": [
        { "title": "Crab House 官方站", "url": "https://sinhaghephuquoc.com/" },
        { "title": "海鲜餐厅清单（人均与营业时间参考）", "url": "https://vietnam.vn/en/top-12-quan-hai-san-phu-quoc-tuoi-ngon-nuc-long-thuc-khach" },
        { "title": "OpenStreetMap 节点 7088444285（Nguyễn Trãi）", "url": "https://www.openstreetmap.org/node/7088444285" }
      ]
    },
    {
      "id": "on-the-rock",
      "nameZh": "On the Rock · 第一排海景晚餐",
      "nameLocal": "On the Rock Restaurant · Mango Bay",
      "searchName": "On the Rock Restaurant Mango Bay Phu Quoc",
      "kind": "dinner",
      "kindLabel": "日落海景晚餐 · 需订位",
      "icon": "fork",
      "coords": [10.2584819, 103.9357405],
      "precision": "high",
      "coordSource": "2026-12-25 升级：OpenStreetMap 餐厅节点 5075316722「Mango Bay Restaurant」（度假村内海边），取代原度假村主入口点；度假村节点 3319583925（10.2585086, 103.9359637）距此仅约 28 m，作落车点。",
      "coordNote": "高置信：图钉 = 度假村内餐厅本体（OSM 餐厅节点）；落车仍在 Mango Bay Resort 主入口，穿过村内步道约 200 m 到餐厅岸线。直线距酒店约 8.9 km。",
      "days": [4],
      "primaryDay": 4,
      "role": "core",
      "label": { "dx": 16, "dy": -10, "align": "start" },
      "tagline": "D4 · 17:00–19:00 · 把日落吃进晚餐里",
      "summary": "Mango Bay Resort 岸边的第一排海景餐厅：茅草屋、木桌椅，正对西岸日落。主菜 250–850k ₫，龙虾海鲜拼盘 2.55–2.8M ₫（分享），价目未含 VAT 与服务费。",
      "why": "这是这次“贵一点点但值得”的一顿：不用在景点和餐厅之间赶场，坐在第一排，从金色的海面看到太阳落入海里。2026-12 官方英文菜单主菜跨度大：披萨 250–490k、牛肉主菜 850k、海鲜意大利面 350k；想铺张点一份龙虾海鲜拼盘 2.55–2.8M ₫ 四人分享，比每人单点两盘还从容。预订 17:00 的日落位是成败关键。",
      "duration": "约 2–2.5 小时（含车程 16:00–19:45）",
      "price": {
        "basis": "官方菜单 2026-12 + 预算估算",
        "vnd": [650000, 1100000],
        "unit": "/人 · 含税服预算",
        "text": "主菜 250,000–850,000 ₫，披萨 250,000–490,000 ₫，甜品 180,000–230,000 ₫；龙虾海鲜拼盘 2,550,000–2,800,000 ₫（分享）。此菜单价未含 VAT 与服务费。人均预算 650,000–1,100,000 ₫（含饮料、税服）。",
        "include": "升级项：四人分一份龙虾拼盘约每人再 +638,000–700,000 ₫。水另收费、饮品评价一般但颜色好看。"
      },
      "transport": "Famiana 出发约 25–30 分钟车（直线 8.9 km，实际车程约 11–13 km）；建议 16:00 出门，落车报 On the Rock / Mango Bay Resort。",
      "booking": "官网 mangobayphuquoc.com/en/dining 只开放到访日前 5 天的订位；更早可以私信 Mango Bay/On the Rock 的 Facebook 或请酒店帮邮件留位。电话 +84 969681821（博客所载，订位前请到官网再核对）。",
      "windows": { "4": "17:00 入座看日落；预订 16:45 到门口登记更稳" },
      "cautions": [
        "17:00 日落位必须预约；不订位只能候补，周五/周末 17:00–20:00 可能有现场音乐，人更多。",
        "半露天没有冷气，下午西晒热；戴太阳镜/帽，入座再脱。水按瓶收费。",
        "Google/ Grab 回程可能等很久，建议让下午的 7 座包车等你们（或请餐厅帮叫并确认价）。",
        "若当天大雨/大风、或订不到位：不要硬赶，改 D2 的 Dinh Cau 看日落 + 镇上/Cua Lap 晚餐；把预算挪去 SPA 升级。"
      ],
      "sources": [
        { "title": "On the Rock 官方菜单 PDF（2026-12）", "url": "https://mangobayphuquoc.com/wp-content/uploads/2026/12/on-the-rock-menu-en-2026-12-01.pdf" },
        { "title": "Mango Bay / On the Rock 官网", "url": "https://mangobayphuquoc.com/en/" },
        { "title": "Twobunny 实地攻略（时间、订位、环境）", "url": "https://twobunnytravel.tw/on-the-rock/" },
        { "title": "OpenStreetMap 餐厅节点 5075316722", "url": "https://www.openstreetmap.org/node/5075316722" }
      ]
    },
    {
      "id": "versailles",
      "nameZh": "Versailles · 泥浆浴与水疗",
      "nameLocal": "Versailles Mud Bath, Spa & Beach Club",
      "searchName": "Versailles Mud Bath Spa Beach Club Cua Lap Phu Quoc",
      "kind": "spa",
      "kindLabel": "泥浆浴 · 按摩 · 步行可达",
      "icon": "lotus",
      "coords": [10.1816440, 103.9676610],
      "precision": "medium",
      "coordSource": "MyGuidePhuQuoc 的 Get Directions 坐标；2026-12-25 Overpass 复核：OSM 该址现仍挂旧名节点 6356595453「Galina Phu Quoc - Mud Bath & Spa」（10.1816582, 103.9677149），与图钉差约 8 m，未出现 Versailles 独立 OSM 点。",
      "coordNote": "中高置信：导航必须搜「Versailles Mud Bath Spa & Beach Club」，不要搜旧名 Galina（OSM 尚未改名，两家同址、现营为 Versailles）；现场入口/换名风险保留说明。",
      "days": [4],
      "primaryDay": 4,
      "role": "core",
      "label": { "dx": -16, "dy": 14, "align": "end" },
      "tagline": "D4 · 10:15–12:45 · 40 分钟热矿泥浆 + 60 分钟按摩",
      "summary": "距法米亚纳约 300 m 的现营泥浆+水疗会所。泥浆池为预约制、邻居池可见；加 60 分钟按摩和轻食，是这次最值的一笔“懒人享受”。",
      "why": "本地指南在 2026-10 把 Versailles 列为 Cua Lap 现在的泥浆浴选择，并警告网上仍在流传的 Galina 已无法核实为现营——不要用旧地图钉。Versailles 离酒店约 300 m，上午做完泥浆+按摩，中午回酒店休息，傍晚再去 On the Rock；不用为了 SPA 再坐长途车。基础泥浆浴约 40 分钟；泥浆池温热滑，先慢慢坐入。",
      "duration": "约 2.5 小时；基础泥浆 40 分钟，主线加 60 分钟按摩与轻食",
      "price": {
        "basis": "平台套餐参考 2026-12 + 预算估算",
        "vnd": [1650000, 1850000],
        "unit": "/人",
        "text": "基础泥浆浴约 660,000 ₫/成人（折后，原价 735,000）；泥浆+蒸汽 60 分钟 735,000 ₫；签名按摩 60 分钟+轻食约 1,180,000 ₫。含泥浆 40 分钟+60 分钟按摩+轻食的套餐参考约 1,650,000–1,850,000 ₫/人。",
        "include": "节假日（元旦、春节 5 天、4/30–5/1、9/2、12/24–25）可能 +20%。套餐内容以预订确认的现价为准。"
      },
      "transport": "Famiana 沿 Tran Hung Dao 步行约 300 m / 4–5 分钟；如打车 2 分钟但没必要。",
      "booking": "提前 1–3 天预约 10:15 / 4 人 / 泥浆 40 分钟+60 分钟按摩；电话 +84 797 566 886（另见 +84 787 8888 06 / 官网）。请对方用文字确认总价、是否含税、节假日附加费、更衣与浴袍。",
      "windows": { "4": "10:15 入场；建议 10:00 从酒店出发，迟到超 15 分钟有取消无退款风险" },
      "cautions": [
        "目前现营的是 Versailles；网上仍流传的 Galina 地址/价格是旧资料，别让司机载去旧名。",
        "泡池有隔断但不是完全私密；要问清是否拼池/独立院落。设施非奢华无瑕，卫生/维护偶有抱怨，核心是泥浆体验本身。",
        "自带泳衣与换洗干衣；浴袍/拖鞋/毛巾/茶水/储物柜以套餐为准。池滑，慢慢进出；贵重品别带进泡区。",
        "怀孕、高血压、心脏病/心律器、皮肤伤口、甲状腺等问题先问医生；泡时若不舒服立刻上来。迟到>15 分钟可能取消费；节假日 +20%。"
      ],
      "sources": [
        { "title": "Phu Quoc Times · 本地泥浆浴指南（Galina 现营性警示）", "url": "https://phuquoctimes.com/en/things-to-do/wellness-and-spa/mud-bath" },
        { "title": "Versailles 实地套餐/注意事项", "url": "https://veronikasadventure.com/versailles-mud-bath-spa-beach-club-in-cua-lap-central-phu-quoc/" },
        { "title": "HEYPHUQUOC 泥浆浴价目", "url": "https://heyphuquoc.com/mud-bath/" },
        { "title": "Versailles 官网", "url": "https://versaillesspa.vn/" },
        { "title": "MyGuidePhuQuoc 导航入口", "url": "https://myguidephuquoc.com/no/velvare/Versailles-Mud-Bath-Spa-Beach-Club-T%E1%BA%AFm-B%C3%B9n-Ph%C3%BA-Qu%E1%BB%91c" },
        { "title": "OpenStreetMap 旧名节点 6356595453（Galina）", "url": "https://www.openstreetmap.org/node/6356595453" }
      ]
    },
    {
      "id": "sunsetsanato",
      "nameZh": "Sunset Sanato · 长滩大象装置",
      "nameLocal": "Sunset Sanato",
      "searchName": "Sunset Sanato Phu Quoc",
      "kind": "beachclub",
      "kindLabel": "沙滩装置 · 备选",
      "icon": "camera",
      "coords": [10.1540160, 103.9789500],
      "precision": "medium",
      "coordSource": "OpenStreetMap 两个同名公交牌节点（12104426720：10.1540115, 103.9794162；12104426722：10.1540175, 103.9785099），2026-12-25 Overpass 复核；图钉取两者中点。",
      "coordNote": "中置信：入口点有约 100 m 不确定性；只作为备选，不排进主路线。",
      "days": [5],
      "primaryDay": 5,
      "role": "backup",
      "label": { "dx": 14, "dy": 10, "align": "start" },
      "tagline": "备选 · 长滩上的水上巨象装置",
      "summary": "长滩中段的出片沙滩吧：走进海里的大象雕塑是标志。入场评论参考 80–100k ₫，躺椅另计。",
      "why": "若 D4 没订到 On the Rock、或最后一天是晚班机还想过一把海边瘾，可以来这里：比酒店多一面拍照墙。它不是必须项——住所有西岸酒店都免费看得到同样的日落。",
      "duration": "约 1.5–2 小时",
      "price": {
        "basis": "评论参考 2025–2026",
        "vnd": [80000, 150000],
        "unit": "/人",
        "text": "入场评论参考 80,000–100,000 ₫；躺椅与饮料另收；预算 80,000–150,000 ₫/人。",
        "include": "周末/日落前人多；泳池与设施维护可能不均。"
      },
      "transport": "Famiana 出发约 10 分钟车（直线约 3.6 km）；离机场也不远，但带行李/赶机不建议临时加。",
      "booking": "无需硬预约；若不赶机，下午 15:30 后去拍斜阳更出片。",
      "windows": { "5": "仅晚班机 + 时间宽裕时可选；不在 D5 主线固定项" },
      "cautions": [
        "别把它塞进 D4 同一天：已经出城一次去吃 On the Rock，再加就变赶场。",
        "赶机的 D5 不建议去；行李放车上不安全，日晒强。",
        "仅为备选，地图点为入口附近、非精确装置位。"
      ],
      "sources": [
        { "title": "Phu Quoc Island Guide · 日落点（入场费/建议）", "url": "https://phuquocislandguide.com/things-to-do/sunset-spots" },
        { "title": "OpenStreetMap 入口点 12104426720", "url": "https://www.openstreetmap.org/node/12104426720" }
      ]
    }
  ],

  "days": [
    {
      "id": 1,
      "short": "抵达",
      "theme": "抵达 · 把自己交给海风",
      "color": "#D68C70",
      "soft": "#F4E0D4",
      "ink": "#8A4A35",
      "intensity": 1,
      "intensityLabel": "强度 1/5 · 抵达日只留半天机动",
      "outingsLabel": "半天机动 · 抵达为主",
      "quote": "今天只有一件正事：平安落地，换上拖鞋。",
      "card": [
        "抵达后入住｜15:00 起；先寄存行李，换泳衣",
        "泳池 / 沙滩｜16:00–18:00 海滩酒吧鸡尾酒买一送一",
        "Cua Lap 日落 + 酒店晚餐｜不赶路，早睡"
      ],
      "budgetText": "600,000–1,000,000 ₫/人 + 机场分摊",
      "stops": ["airport", "famiana"],
      "legs": [{ "from": "airport", "to": "famiana", "mode": "drive", "curve": 0.14 }],
      "backupLegs": [],
      "timeline": [
        { "time": "抵达后", "title": "落地 PQC → 回酒店", "text": "预约 7 座车或酒店接送，约 10–15 分钟到 Cua Lap；4 位成人加行李不挤普通 4 座。", "poi": "airport" },
        { "time": "15:00 后", "title": "入住、换泳衣", "text": "2027-01-01 起入住 15:00。早到先寄存行李，去泳池/沙滩；不用等房才开始放假。", "poi": "famiana" },
        { "time": "15:30–18:00", "title": "泳池 / 沙滩 / Cua Lap 日落", "text": "零交通。泳池 07:00–21:00；16:00–18:00 海滩酒吧 Happy Hour（鸡尾酒买一送一）；按当月日落时间看西岸落日。", "poi": "famiana" },
        { "time": "19:00 起", "title": "酒店晚餐 · 海滩散步", "text": "第一晚在酒店慢吃，不排队、不叫车。若航班晚到 17:00 后，直接跳过泳池，只留晚餐和泡澡。", "poi": null }
      ]
    },
    {
      "id": 2,
      "short": "日落与夜市",
      "theme": "山上日落 × 夜市烟火",
      "color": "#E36F4E",
      "soft": "#F9E2D8",
      "ink": "#823822",
      "intensity": 2,
      "intensityLabel": "强度 2/5 · 下午–晚上 1 个外出段",
      "outingsLabel": "1 个外出段｜傍晚–夜",
      "quote": "先看太阳落到山上屋顶后，再扎进夜市的海鲜烟火。",
      "card": [
        "慢上午｜酒店泳池/沙滩，午餐吃轻一点",
        "16:45 Chuan Chuan｜山上咖啡、鸡尾酒、等日落",
        "18:30 夜市｜烤海鲜与小吃；20:30 回酒店"
      ],
      "budgetText": "550,000–850,000 ₫/人",
      "stops": ["famiana", "chuanchuan", "nightmarket"],
      "legs": [
        { "from": "famiana", "to": "chuanchuan", "mode": "drive", "curve": 0.16 },
        { "from": "chuanchuan", "to": "nightmarket", "mode": "drive", "curve": 0.14 },
        { "from": "nightmarket", "to": "famiana", "mode": "drive", "curve": 0.12 }
      ],
      "backupLegs": [{ "from": "nightmarket", "to": "dintau", "mode": "walk", "curve": 0.12 }],
      "timeline": [
        { "time": "上午–15:45", "title": "自然醒 · 酒店慢上午", "text": "早餐、泳池、沙滩或健身任选。午餐吃轻一点，给晚上的海鲜留胃；14:00 后回房午睡/冲凉都可以。", "poi": "famiana" },
        { "time": "16:35 出门 · 16:45–18:10", "title": "Chuồn Chuồn · 日落早饮", "text": "车程约 8–12 分钟；订 16:45 前后的台位。点咖啡或一杯有颜色的鸡尾酒，在山腰露台连拍带等。", "poi": "chuanchuan" },
        { "time": "18:15–18:25", "title": "下山进夜市", "text": "约 1 km / 4–6 分钟车；让司机直接送到 Phu Quoc Night Market 新点。", "poi": "nightmarket" },
        { "time": "18:30–20:15", "title": "夜市海鲜晚餐", "text": "先绕一圈看价和菜，再坐。烤扇贝、烤海胆、烤鱿鱼/鲱鱼沙拉；想试水果或卷冰淇淋留一点胃。先问每公斤价、看秤、确认加工费。", "poi": "nightmarket" },
        { "time": "20:15–20:30", "title": "回酒店", "text": "提前叫车，约 10–15 分钟；回房泡脚早睡——明天是全行程唯一一次早起。", "poi": "famiana" }
      ]
    },
    {
      "id": 3,
      "short": "Safari 半日",
      "theme": "Vinpearl Safari 动物园 × 蟹宴",
      "color": "#C08A2E",
      "soft": "#F4E9CD",
      "ink": "#77570F",
      "intensity": 3,
      "intensityLabel": "强度 3/5 · 上午 1 个外出段（唯一早起日）",
      "outingsLabel": "1 个外出段｜上午–午后",
      "quote": "全行程唯一一次早起，换一场「人关笼里、兽在外面」的上午。",
      "card": [
        "08:00 出发｜唯一一次早起，专车去北部 Bãi Dài",
        "09:00 入园｜步行开放区 → 10:00 动物秀 → Safari Bus",
        "13:15 Crab House 蟹宴｜15:00 前回酒店泳池"
      ],
      "budgetText": "1,900,000–2,800,000 ₫/人",
      "stops": ["famiana", "safari", "crabhouse"],
      "legs": [
        { "from": "famiana", "to": "safari", "mode": "drive", "curve": 0.1 },
        { "from": "safari", "to": "crabhouse", "mode": "drive", "curve": 0.12 },
        { "from": "crabhouse", "to": "famiana", "mode": "drive", "curve": 0.12 }
      ],
      "backupLegs": [],
      "timeline": [
        { "time": "07:00–07:50", "title": "早餐 · 收拾出发", "text": "全行程唯一一次定闹钟：动物上午最活跃、暴晒较轻。带帽子、防晒、每人 1 瓶水、舒适运动鞋；电子票存手机截图。", "poi": "famiana" },
        { "time": "08:00–08:55", "title": "专车北上 Bãi Dài", "text": "7 座专车（含等待，说好先 Safari 后蟹宴）。沿 Đường tỉnh 974 约 26–30 km / 40–50 分钟；到 ĐT974 侧主入口（10.3371, 103.8912）落客。", "poi": "safari" },
        { "time": "09:00–09:55", "title": "步行开放动物园", "text": "官方时刻 09:00–16:00。先逛 Open Zoo：火烈鸟湖、鸟园、犀牛与灵长区；储物柜在入口附近。园内先拍当日表演时刻牌（会因天气调整）。", "poi": "safari" },
        { "time": "10:00–10:30", "title": "动物表演（Flamingo 餐厅后舞台）", "text": "官方园页时刻 10:00–10:30（另 14:00–14:30 一场，我们赶不上也不必赶）。表演日有变动以现场为准。", "poi": "safari" },
        { "time": "10:40–11:40", "title": "Safari Bus 半野生区", "text": "乘园方游园车进「人关笼里、兽在外面」的半野生区（OTA 写运行约 09:30–15:20、15–30 分钟一班）；狮、孟加拉虎、长颈鹿、犀牛就在车窗外。基础票是否含车以订票页当日说明为准。", "poi": "safari" },
        { "time": "11:45–12:15", "title": "长颈鹿餐厅露台 · 收尾", "text": "Giraffe Restaurant 10:30–15:30 营业，露台看长颈鹿探头（喂食项目通常另收费）。Zulu 舞 11:20 场若刚好赶上可看，赶不上不强求。", "poi": "safari" },
        { "time": "12:15–13:15", "title": "离园 → 南下 Crab House", "text": "12:15–12:30 上车沿 ĐT974 南下，约 21–25 km / 35–45 分钟；13:15 前到 26 Nguyễn Trai。", "poi": "crabhouse" },
        { "time": "13:15–14:30", "title": "蟹宴晚午餐", "text": "大蒜黄油蟹、蟹肉炒饭；先确认每公斤价与加工费。室内冷气座，慢慢吃。", "poi": "crabhouse" },
        { "time": "14:45–15:15", "title": "回酒店 · 躺平下半场", "text": "约 12–15 分钟回 Cua Lap。15:30 起泳池/午睡，晚上酒店内晚餐——不再加任何项目。", "poi": "famiana" }
      ]
    },
    {
      "id": 4,
      "short": "泥浆与日落",
      "theme": "泥浆按摩 × 第一排日落晚餐",
      "color": "#4F8A6C",
      "soft": "#DDEBE2",
      "ink": "#28503B",
      "intensity": 2,
      "intensityLabel": "强度 2/5 · 上午与傍晚两个短段，中间整段休息",
      "outingsLabel": "2 个短段｜上午 + 傍晚",
      "quote": "上午把自己交给泥浆，傍晚坐在海的第一排。",
      "card": [
        "10:15 Versailles｜泥浆 40′ + 按摩 60′（步行 300 m）",
        "午后回酒店｜轻食、午睡、泳池，16:00 才出门",
        "17:00 On the Rock｜第一排日落晚餐；20:00 前回酒店"
      ],
      "budgetText": "2,350,000–3,050,000 ₫/人",
      "stops": ["famiana", "versailles", "on-the-rock"],
      "legs": [
        { "from": "famiana", "to": "versailles", "mode": "walk", "curve": 0.25 },
        { "from": "versailles", "to": "on-the-rock", "mode": "drive", "curve": 0.12 },
        { "from": "on-the-rock", "to": "famiana", "mode": "drive", "curve": 0.12 }
      ],
      "backupLegs": [],
      "timeline": [
        { "time": "上午–09:45", "title": "慢上午 · 醒透再出门", "text": "早餐别吃太撑（套餐含轻食）；09:45 回房换泳衣、带干衣和发圈。", "poi": "famiana" },
        { "time": "10:00–10:15", "title": "步行去 Versailles", "text": "沿 Tran Hung Dao 步行约 300 m / 4–5 分钟；提前 10:15 到。导航搜 Versailles，不要搜旧名 Galina。", "poi": "versailles" },
        { "time": "10:15–12:45", "title": "泥浆 40 分钟 + 60 分钟按摩 + 轻食", "text": "独立泥浆池温热滑，有隔断但邻居池可见；听工作人员口令上下池，rinse 后按摩。基础泥浆折后约 660k ₫；主线套餐含 60 分钟按摩+轻食。", "poi": "versailles" },
        { "time": "13:00–15:30", "title": "回酒店 · 轻食午睡泳池", "text": "两段之间的整块留白：酒店轻午餐（或套餐已吃饱就只吃水果）、午睡、泳池。这段是 D4 不累的关键。", "poi": "famiana" },
        { "time": "16:00–16:45", "title": "专车去 Mango Bay", "text": "直线 8.9 km、车程约 25–30 分钟。上车说 On the Rock Restaurant / Mango Bay Resort；让司机等你们或留电话。", "poi": "on-the-rock" },
        { "time": "17:00–19:00", "title": "On the Rock 日落晚餐", "text": "主菜 250k–850k ₫，想铺张可四人分一份龙虾海鲜拼盘 2.55–2.8M ₫；甜品 180k–230k ₫。价目未含 VAT 与服务费。", "poi": "on-the-rock" },
        { "time": "19:15–19:45", "title": "专车返程", "text": "回到酒店约 20:00 前；晚上不再加项目，回房泡澡早睡。", "poi": "famiana" }
      ]
    },
    {
      "id": 5,
      "short": "不赶飞机",
      "theme": "不赶飞机 · 最后一小时海风",
      "color": "#6F97A6",
      "soft": "#DFECEF",
      "ink": "#2E5562",
      "intensity": 1,
      "intensityLabel": "强度 1/5 · 最后半天只留返程机动",
      "outingsLabel": "半天机动 · 返程为主",
      "quote": "最后一天不补景点：把海风、咖啡和行李都慢慢收好。",
      "card": [
        "不赶早｜最后泳池/沙滩、10:50 前回房打包",
        "12:00 退房｜轻午餐或申请晚退（视房态收费）",
        "起飞前 2.5–3 小时｜7 座车去 PQC（10–15 分钟）"
      ],
      "budgetText": "300,000–500,000 ₫/人 + 机场分摊",
      "stops": ["famiana", "airport"],
      "legs": [{ "from": "famiana", "to": "airport", "mode": "drive", "curve": 0.12 }],
      "backupLegs": [],
      "timeline": [
        { "time": "07:00–10:50", "title": "最后泳池/沙滩 + 打包", "text": "最迟 10:50 回房打包；湿衣分开装，充电器/护照留给随身包。", "poi": "famiana" },
        { "time": "11:00–12:00", "title": "结账、退房", "text": "退房 12:00。晚退视房态收费（13:00–16:00 日房价 30%；16:00–18:00 50%；18:00 后 100%）；也可先寄存行李。", "poi": "famiana" },
        { "time": "12:00–起飞前", "title": "轻午餐、留白", "text": "若是晚班机，可在酒店或附近慢午餐。只在时间宽裕时才考虑把 Sunset Sanato 当日落加项；不要为了它冒赶机风险。", "poi": null },
        { "time": "起飞前 2.5–3 小时", "title": "出发去 PQC", "text": "Famiana → 机场约 10–15 分钟（官网 6 km）；前一晚确认 7 座车与航站楼。", "poi": "airport" }
      ]
    }
  ],

  "months": {
    "1": { "label": "1 月", "sunset": "18:02", "high": 31, "low": 23, "rainMm": 28, "rainDays": 5, "sea": "约 28°C · 西岸平静", "note": "干爽、雨少，是全年最舒服的月份之一；早晚有海风，白天注意防晒。", "tip": "16:40 到 Chuồn Chuồn、16:50 入座 On the Rock 最稳；D3 Safari 08:00 出发、09:00 前入园。", "tet": false },
    "2": { "label": "2 月", "sunset": "18:14", "high": 31, "low": 24, "rainMm": 27, "rainDays": 4, "sea": "约 28°C · 西岸平静", "note": "同样干爽，但 2 月 6 日是丁未年春节（周六）；2 月初人多，部分水疗/餐厅可能加价或休假。", "tip": "16:50 到 Chuồn Chuồn、17:00 入座 On the Rock；春节前后把 Safari 电子票、Versailles 与日落位都再提前一周订。", "tet": true },
    "3": { "label": "3 月", "sunset": "18:16", "high": 32, "low": 25, "rainMm": 61, "rainDays": 7, "sea": "约 29°C · 多平静", "note": "开始更暖更晒，雨多是短阵雨；带帽子、防晒与薄雨衣，日落时通常已放晴。", "tip": "16:50 到 Chuồn Chuồn、17:00 入座 On the Rock；Safari 园区遮荫多但走动热，水带够。", "tet": false },
    "4": { "label": "4 月", "sunset": "18:16", "high": 33, "low": 26, "rainMm": 148, "rainDays": 12, "sea": "约 30°C · 多数平静、较热", "note": "最热，阵雨明显增多（月均约 148 mm / 12 个雨日）。仍可玩，但把午后暴雨当作回房/水疗信号，别把日落晚餐当唯一机会。", "tip": "17:00 前入座 On the Rock；Safari 动物表演遇雨可能调整，入园先看当日时刻牌；带薄雨衣。", "tet": false }
  },

  "budgetItems": [
    { "id": "airport", "day": "trip", "label": "机场往返 · 7 座分摊", "low": 100000, "high": 200000, "note": "预算估算：约 200,000–400,000 ₫/车·单程 ÷ 4 人；酒店接送报价为准。" },
    { "id": "d1", "day": "1", "label": "Day 1 · 酒店晚餐 + 海滩酒吧", "low": 600000, "high": 1000000, "note": "酒店记账部分为预算估算；Happy Hour 为买一送一。" },
    { "id": "d2", "day": "2", "label": "Day 2 · Chuồn Chuồn + 夜市海鲜", "low": 550000, "high": 850000, "note": "日落早饮 120–250k + 夜市晚餐 350–600k + 当地车分摊。" },
    { "id": "d3ticket", "day": "3", "label": "Day 3 · Vinpearl Safari 门票", "low": 800000, "high": 950000, "note": "官方价目页 950k（成人）/710k（儿童 100–140cm 与 60+）；2026 年有 850k 闸口价与 OTA 折后 $34–37 记录；出票前以订票页当日价为准。" },
    { "id": "d3car", "day": "3", "label": "Day 3 · Safari+蟹宴 半日 7 座专车（分摊）", "low": 300000, "high": 450000, "note": "预算估算：半日包车含等待约 1.2–1.8M ₫/车 ÷ 4 人；参考出租车单程阳东→Bãi Dài 约 180–250k、→Gành Dầu 约 300–400k。" },
    { "id": "d3meal", "day": "3", "label": "Day 3 · Crab House 蟹宴 + 酒店晚餐", "low": 800000, "high": 1400000, "note": "蟹宴 300–600k + 酒店晚餐（估算）500–800k；不吃蟹可换 Bún Quậy/酒店轻食。" },
    { "id": "d4spa", "day": "4", "label": "Day 4 · Versailles 泥浆 40′ + 按摩 60′ + 轻食", "low": 1650000, "high": 1850000, "note": "套餐参考：基础泥浆折后 660k；泥浆+60 分钟按摩+轻食估算 1.65–1.85M；节假日 +20%。" },
    { "id": "d4dinner", "day": "4", "label": "Day 4 · On the Rock 日落晚餐 + 车", "low": 700000, "high": 1200000, "note": "菜单主菜 250–850k（另加税服）+ 饮料 + 往返专车分摊；升级龙虾另计。" },
    { "id": "d5", "day": "5", "label": "Day 5 · 轻午餐", "low": 300000, "high": 500000, "note": "返程日简单吃；若航班早可省下。" },
    { "id": "misc", "day": "all", "label": "饮水、小费、备用零散", "low": 300000, "high": 500000, "note": "不含购物手信/珍珠/咖啡豆；小费非强制。" }
  ],

  "upgrades": [
    { "id": "spa2", "label": "第二场按摩（Day 3 回酒店后或 Day 4 加钟）", "low": 600000, "high": 1100000, "note": "酒店 SPA 以现场价目为准，需提前约；60–90 分钟。" },
    { "id": "lobster", "label": "On the Rock 加一份龙虾海鲜拼盘（4 人分）", "low": 638000, "high": 700000, "note": "2,550,000–2,800,000 ₫/盘 ÷ 4；未含税服。" },
    { "id": "wine", "label": "酒水升级：鸡尾酒、葡萄酒或气泡酒", "low": 250000, "high": 500000, "note": "喝得开心但不影响回程（有专车）。" },
    { "id": "car", "label": "Day 2 / Day 4 傍晚专车分摊", "low": 200000, "high": 400000, "note": "省候车与讨价；Mango Bay 返程尤其建议。（Day 3 Safari 半日专车已含在核心预算）" },
    { "id": "shop", "label": "咖啡豆、手信与纪念品", "low": 800000, "high": 1500000, "note": "鱼露不能随身带；珍珠/贵重手信在正规店买并留证书。" }
  ],

  "cautions": [
    {
      "tag": "入境",
      "title": "先看航路，再谈富国岛免签",
      "text": "直飞富国岛、不先入越南大陆，普通中国护照可适用富国岛 30 天免签；若在河内/胡志明市转机或先入大陆，免签不适用，需提前办电子签证。政策可能变：以越南移民局与航司值机前一个月书面确认为准；护照有效期≥6 个月、带离程票与酒店订单。本页不是法律意见。"
    },
    {
      "tag": "交通",
      "title": "4 位成人 + 行李 = 7 座车",
      "text": "普通 4 座 Grab 通常只坐得下 3 位乘客和少量行李；机场接送、D2 去日落咖啡/夜市、D3 去 Safari+蟹宴、D4 去 Mango Bay 都用 7 座或两辆 4 座。D3 半日专车让司机含等待（约 1.2–1.8M ₫/车，先谈好总价再上车）；D4 傍晚返程让司机留电话/等候，偏远海景餐厅外晚上叫车慢。"
    },
    {
      "tag": "酒店",
      "title": "入住 15:00、退房 12:00 · 接送提前 24h",
      "text": "Famiana 自 2027-01-01 起入住 15:00；退房 12:00。早入/晚退视房态，13:00–16:00 晚退收日房价 30%、16:00–18:00 50%、18:00 后 100%。请提前 24 小时联系酒店确认接送车型与收费（官网未写免费），并确认房价是否含早。"
    },
    {
      "tag": "动物园",
      "title": "Safari 一次早起 · 防晒与规则比攻略重要",
      "text": "官方时刻：09:00–16:00 每日；动物表演 10:00–10:30 / 14:00–14:30，Zulu 舞 09:20/11:20/15:30 三场，Safari Bus 约 09:30–15:20 循环（时刻因天气/活动调整，2027 年官方另发过更新，入园先拍当日时刻牌）。门票冲突标注：官方价目页成人 950k / 儿童-长者 710k，第三方 850k 与 OTA $34–37 并存——出票前以官方订票页当日价为准。强烈日晒+步行多：舒适鞋、帽、防晒、水、驱蚊；不自行喂食、不闪光灯拍动物；夜间 Safari 另票（周一/五/六/日 19:40–21:30），本次不排。"
    },
    {
      "tag": "日落",
      "title": "两个日落晚宴都要订台；按月份看时间",
      "text": "Chuồn Chuồn 订 16:45 前后（电话 0297 3608 883）。On the Rock 17:00 日落位必订：官网只开放到访日前 5 天，可更早私信/邮件；电话 +84 969681821（以官网为准）。日落约 1 月 18:02、2 月 18:14、3/4 月 18:16；半露天无冷气、水另收。如大雨/满位，改 Dinh Cau + 镇上晚餐，不硬赶。"
    },
    {
      "tag": "夜市",
      "title": "新夜市点 + 海鲜三问",
      "text": "2026 年旧河畔夜市已拆；现在去 Duong Dong 中心 Vo Thi Sau / Nguyen Trai 附近，导航搜 Phu Quoc Night Market 新点。点餐先问每公斤价、做法/加工费，看秤再下单；本地鱿鱼/扇贝/海胆/蟹已足够好，1.8M ₫/公斤龙虾不是必点。多数摊现金优先，看好手机包；不消费动物合影。"
    },
    {
      "tag": "泥浆",
      "title": "订 Versailles，不要订旧闻 Galina",
      "text": "2026-10 本地指南无法核实旧 Galina 现营，推荐现营 Versailles（Cua Lap, Group 2, Tran Hung Dao；+84 797 566 886）。基础泥浆 40 分钟折后约 660k ₫；主线含 60 分钟按摩+轻食约 1.65–1.85M ₫/人。节假日可能 +20%；迟到>15 分钟有取消费风险。孕妇、高血压、心脏病/起搏器、皮肤伤口先问医生；自带泳衣与干衣、池边防滑、不带贵重物品入泡区。"
    },
    {
      "tag": "预算",
      "title": "4–7k 是充足上限，不是要花完",
      "text": "按本页核心路线，岛上人均约 6.10–8.90M ₫ ≈ ¥1,694–2,472（不含机票与房费；含 Safari 门票+半日专车）。即使把第二场按摩、龙虾拼盘、酒水升级、Day 2/4 专车与购物都加上，约 ¥2,386–3,639/人，仍低于 4,000 下限。VND 以千为单位心算；¥1≈3,600 ₫ 只是规划换算。夜市/小摊备现金，度假村刷卡可能收附加费；小费非强制。"
    },
    {
      "tag": "旺季",
      "title": "2 月 6 日春节 · 4 月更热更雨",
      "text": "春节 2027-02-06（周六）前后：餐厅/日落台/水疗/Safari 电子票都更早订，Versailles 春节 5 天等节假日 +20%，部分商户加价或休假。若能选，1 月–3 月上旬最舒服；4 月 33/26°C、月均约 148 mm / 12 雨日，带薄雨衣、多留酒店/水疗替换。APEC 2027 在 11 月，不在本次窗口。"
    },
    {
      "tag": "安全",
      "title": "只在安全区域下水 · 保险与紧急电话",
      "text": "本行程不排快艇跳岛；4 月若有阵雨/浪，西岸仍多平静，但只在酒店允许区域游泳，善用防晒与补水。建议买含医疗与行程取消的旅行保险。越南紧急电话：急救 115、警察 113；把酒店越文地址与护照复印件留一份在随身包。"
    },
    {
      "tag": "网络",
      "title": "离线地图 + 可复制的叫车名",
      "text": "提前装越南 eSIM/开漫游，下载离线地图；本 HTML 与手册存手机本机。详情面板有「复制给司机/Grab 搜索名」与「复制坐标」，用名称+门牌（如 Vinpearl Safari Bãi Dài Gành Dầu、On the Rock / Mango Bay Resort、26 Nguyen Trai）比只给坐标稳。地图底图是本地 SVG，不依赖现场网络。"
    }
  ],

  "checklist": [
    { "id": "tranport", "text": "提前 24h 联系 Famiana 确认 7 座接机/送机、车型与收费；确认房费是否含早。" },
    { "id": "safari", "text": "提前买 Vinpearl Safari 电子票：在官方订票页核对当日价（官方 950k/710k，OTA 有折扣）、是否含 Safari Bus、最后入园时间；约半日 7 座专车（Safari→蟹宴→酒店，含等待，谈好 1.2–1.8M ₫ 总价）。" },
    { "id": "versailles", "text": "预约 Versailles 10:15：4 人、泥浆 40 分钟 + 60 分钟按摩 + 轻食；电话里问清总价、税/节假日附加、是否拼池。" },
    { "id": "ontherock", "text": "订 On the Rock 17:00 日落位（Day 4）：到访日前 5 天官网订，更早私信/请酒店帮邮件；安排等候返程车。" },
    { "id": "crab", "text": "预约 Crab House 13:15 / 4 人（Day 3，Safari 之后）；确认蟹的现价按公斤计及加工费。" },
    { "id": "chuan", "text": "订 Chuồn Chuồn 16:45 前后的日落台（0297 3608 883）。" },
    { "id": "visa", "text": "确认航路与签证：直飞 PQC 或需越南电子签；护照≥6 个月、离程票、酒店订单；值机前再查一次政策。" },
    { "id": "money", "text": "换/备 VND 现金小额（夜市、小摊），带可刷卡的备用卡；下载 Grab 与离线地图。" },
    { "id": "health", "text": "买旅行保险；带防晒、薄雨衣/驱蚊、泳衣与两个干湿分装袋、舒适运动鞋（Safari 用）；确认同行人是否适合热泥浆浴。" }
  ],

  "sources": [
    { "title": "VinWonders 官方园页 · Safari 时刻与表演（09:00–16:00）", "url": "https://vinwonders.com/en/vinpearl-safari-phu-quoc", "type": "官方" },
    { "title": "VinWonders 官方价目与入园规则（950k/710k/组合 1.5M）", "url": "https://vinwonders.com/vi/vinpearl-safari-phu-quoc-gia-ve-va-quy-dinh", "type": "官方" },
    { "title": "Vinpearl 官方订票文章（2025-10-30 · 含 14:00 停止入园口径）", "url": "https://vinpearl.com/en/vinpearl-safari-phu-quoc-ticket-all-usefull-information", "type": "官方" },
    { "title": "Vinpearl 官方订票页 · Safari 直接入园券", "url": "https://booking.vinpearl.com/en-VND/tour/ve-vao-cua-truc-tiep-vinpearl-safari-phu-quoc-vw00614", "type": "官方" },
    { "title": "Vinpearl Safari 官方园区地图 PDF", "url": "https://static.vinwonders.com/production/Map-Safari-_English.pdf", "type": "官方" },
    { "title": "Klook · Safari 票页（Last entry 15:00 / 含 Safari Bus 口径）", "url": "https://www.klook.com/activity/11990-vinpearl-safari-phu-quoc-ticket/", "type": "票务" },
    { "title": "amazingphuquoc · 北部园区群票价汇总（2025-12 与 2026-07 口径）", "url": "https://amazingphuquoc.com/destinations/bai-dai-ganh-dau", "type": "本地指南" },
    { "title": "visitphuquoc.org · VinWonders/Safari/Night Safari 分票说明", "url": "https://visitphuquoc.org/vinwonders", "type": "本地指南" },
    { "title": "Sabrina Rental · 富国岛交通与包车价目（2026）", "url": "https://sabrina-rental-phuquoc.com/blog/getting-around-phu-quoc", "type": "交通参考" },
    { "title": "KKday · 私人包车（4/7 座约 100k ₫/小时口径）", "url": "https://kkday.com/zh-cn/product/173303", "type": "票务" },
    { "title": "vietnam.travel · Bún Quậy 拌粉（官方旅游门户）", "url": "https://vietnam.travel/things-to-do/phu-quoc-signature-noodle-bun-quay/", "type": "本地指南" },
    { "title": "Famiana Resort & Spa 官网", "url": "https://famianaresort.com/", "type": "官方" },
    { "title": "Famiana 官网 · 联系与地址", "url": "https://famianaresort.com/contact", "type": "官方" },
    { "title": "Famiana 官网 · 入住/退房条款", "url": "https://famianaresort.com/terms-conditions", "type": "官方" },
    { "title": "Famiana 官网 · 休闲活动时间", "url": "https://famianaresort.com/leisure-activities", "type": "官方" },
    { "title": "Phu Quoc Island Guide · 2026 夜市更新", "url": "https://phuquocislandguide.com/things-to-do/night-market/", "type": "本地指南" },
    { "title": "Phu Quoc Island Guide · 日落点与月份时间", "url": "https://phuquocislandguide.com/things-to-do/sunset-spots", "type": "本地指南" },
    { "title": "On the Rock 官方菜单 PDF（2026-12-01）", "url": "https://mangobayphuquoc.com/wp-content/uploads/2026/12/on-the-rock-menu-en-2026-12-01.pdf", "type": "官方菜单" },
    { "title": "Twobunny · On the Rock 实地攻略（2026-09）", "url": "https://twobunnytravel.tw/on-the-rock/", "type": "实地博客" },
    { "title": "Chuồn Chuồn 官网", "url": "https://chuonchuonbistrobar.com/", "type": "官方" },
    { "title": "Crab House 官方站", "url": "https://sinhaghephuquoc.com/", "type": "官方" },
    { "title": "Phu Quoc Times · Cua Lap 泥浆浴现况与 Galina 警示（2026-10）", "url": "https://phuquoctimes.com/en/things-to-do/wellness-and-spa/mud-bath", "type": "本地指南" },
    { "title": "Versailles 实地套餐与注意事项", "url": "https://veronikasadventure.com/versailles-mud-bath-spa-beach-club-in-cua-lap-central-phu-quoc/", "type": "套餐参考" },
    { "title": "HEYPHUQUOC · Versailles 泥浆浴价目", "url": "https://heyphuquoc.com/mud-bath/", "type": "价格参考" },
    { "title": "Versailles 官网", "url": "https://versaillesspa.vn/", "type": "官方" },
    { "title": "Radisson Blu 气候指南（长期月均值）", "url": "https://radissonbluresortphuquoc.com/phu-quoc-weather-best-time-to-visit", "type": "气候参考" },
    { "title": "Phu Quoc Island Guide · APEC 2027（11 月；施工与 T2）", "url": "https://phuquocislandguide.com/plan/apec-2027", "type": "本地指南" },
    { "title": "OpenStreetMap / Overpass · 全点坐标复核（2026-12-25）", "url": "https://overpass-api.de/", "type": "地图" },
    { "title": "OpenStreetMap copyright / ODbL", "url": "https://osm.org/copyright", "type": "底图授权" }
  ]
};
