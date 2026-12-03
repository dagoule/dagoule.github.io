let language = 'zh';
try { language = localStorage.getItem('ytl-language') === 'en' ? 'en' : 'zh'; } catch {}
const app = document.querySelector('#app');
const choose = (zh, en) => language === 'zh' ? zh : en;

const projects = [
  {
    id: 'xinbao', image: 'xinbao-team', video: 'xinbao-team', videoTitle: ['匠心传承团队视频', 'Jiangxin Heritage team video'],
    label: ['共富工坊 · 品牌运营', 'COMMUNITY ENTERPRISE · BRAND OPERATIONS'],
    title: ['让村庄的好故事，走进日常生活', 'Bringing a village’s stories into everyday life'],
    name: ['新鲍村共富工坊', 'Xinbao Village Community Workshop'],
    summary: ['从茗山夜市的内容运营，到村庄资源调研与“新鲍好物”文创，参与地方品牌从想法到执行的过程。', 'From Mingshan Night Market content to village research and Xinbao product design, contributing to a local brand from planning through execution.'],
    date: ['2026.07 — 至今', 'JUL 2026 — PRESENT'],
    role: ['共富工坊项目运营专员', 'Community workshop project operations specialist'],
    tags: [['内容运营', '品牌策划', '文创设计'], ['Content operations', 'Brand planning', 'Creative design']],
    background: ['新鲍村共富工坊项目连接夜市经营、村庄品牌与地方资源。我的工作既涉及对外传播，也涉及线下运营方案和村庄资源的梳理。', 'The project connects night-market operations, village branding and local resources. My work spans communication, offline planning and research into village assets.'],
    actions: [['参与搭建小红书、抖音、微信公众号三个平台的宣传矩阵，并参与编写6条视频脚本。', '协同团队发布推广笔记<strong>31篇</strong>、短视频<strong>9条</strong>；团队累计浏览量<strong>超10万次</strong>、短视频播放量<strong>超50万次</strong>。', '参与夜市运营、游园会及调研接待方案，协助梳理闲置地块与老旧厂房。', '参与“新鲍好物”中秋礼盒包装、故事卡和圆形贴纸三类文创设计。'], ['Helped establish channels on Xiaohongshu, Douyin and WeChat, and contributed to six video scripts.', 'Worked with the team on <strong>31 promotional posts and nine videos</strong>; the team reported <strong>over 100,000 post views and 500,000 video views</strong>.', 'Contributed to market operations, event and reception plans, and research into underused land and buildings.', 'Contributed to Mid-Autumn gift packaging, story cards and round labels for Xinbao products.']],
    result: ['正式实习时间为2026年7月13日至9月13日，实习证明对工作表现给予肯定；此后继续参与项目。传播数据来自本人提供的求职简历，属于团队累计成果，不作为个人独立业绩。', 'The documented internship ran from 13 July to 13 September 2026, followed by continued project participation. Reach figures are cumulative team results reported in my supplied résumé, not individual outcomes.'],
    skills: ['多平台内容运营、品牌表达、活动策划、跨角色沟通与执行。', 'Multi-platform content, brand communication, event planning and collaborative delivery.']
  },
  {

    id: 'matou', image: 'matou', cover: 'matou-team-cover', label: ['乡村调研 · 文化活化', 'FIELD RESEARCH · LOCAL CULTURE'],
    title: ['从村民的故事里，寻找文化的新可能', 'Listening first. Reimagining local culture.'],
    name: ['马头村', 'Matou Village'],
    summary: ['走访村民与产业负责人，梳理布龙文化和闲置空间，把调研发现转化为具体的文化活化建议。', 'Listening to residents and local businesses, documenting cloth-dragon heritage and underused spaces, and turning field observations into cultural proposals.'],
    date: ['2026.03 — 2026.04', 'MAR — APR 2026'],
    role: ['乡村文化升级项目负责人', 'Village cultural-development project lead'],
    tags: [['实地调研', '资源梳理', '文化策划'], ['Field research', 'Resource mapping', 'Cultural planning']],
    background: ['马头村的布龙文化承载着地方记忆。项目从村民的真实需求出发，关注文化资源如何与公共空间、参与式活动和乡村发展相连接。', 'Cloth-dragon traditions carry the village’s collective memory. This project starts with residents’ needs and explores connections between local heritage, public space and participatory activities.'],
    actions: [['开展4次实地调研，走访12位村民及相关负责人。', '梳理6项本地文化资源，盘点3处闲置空间。', '形成1份资源清单与2项文化活化方案，围绕文化展示及互动体验提出项目建议。'], ['Conducted four field visits and interviewed 12 residents and local stakeholders.', 'Mapped six cultural resources and three underused spaces.', 'Developed one resource inventory and two cultural-activation proposals focused on interpretation and participation.']],
    result: ['马头村村民委员会向匠薪团队出具感谢信，肯定2026年3月25日的走访调研，以及文化资源梳理与活化建议。这是对团队项目的认可，不等同于个人获奖或方案已经落地。', 'The village committee issued a letter of appreciation to the Jiangxin team, recognizing its 25 March 2026 field visit, cultural research and proposals. This recognizes the team’s work; it does not imply an individual award or completed implementation.'],
    skills: ['访谈沟通、田野调查、文化资源整合与方案策划。', 'Interviewing, field research, cultural resource mapping and proposal development.']
  },
  {
    id: 'yue-opera', image: 'yue-opera', video: 'water-sleeves', videoTitle: ['水袖寄寓，山海知音', 'Water Sleeves, Distant Shores: The Voice of Yue Opera'],
    label: ['双语影像 · 戏曲传播', 'BILINGUAL FILM · OPERA'],
    title: ['水袖寄寓，山海知音', 'Water Sleeves, Distant Shores'],
    name: ['越海越剧团跨文化宣传', 'Yuehai Yue Opera Troupe'],
    summary: ['用双语短片呈现台州越海越剧团的排练、演出和水袖教学，让海外观众看懂水袖里藏着的情感。', 'A bilingual film introduces international audiences to Yue opera through rehearsals, performances and a hands-on lesson in water sleeves.'],
    date: ['2024.01 — 2024.03', 'JAN — MAR 2024'],
    role: ['跨文化双语短视频项目负责人', 'Cross-cultural bilingual short-film lead'],
    tags: [['越剧', '双语脚本', '跨文化传播'], ['Yue opera', 'Bilingual script', 'Cross-cultural communication']],
    background: ['水袖动作承载着越剧表演的情绪与节奏。短片从一位摩洛哥留学生观演的视角出发，串联舞台片段、台下交流与动作体验。', 'Water sleeves convey emotion and rhythm in Yue opera. The film follows a Moroccan student from watching the performance to talking with a performer and trying the movements herself.'],
    actions: [['负责跨文化双语短视频项目，组织排练与演出片段的叙事。', '围绕水袖动作与文化含义组织中英表达，将技艺演示融入故事。'], ['Led the bilingual short-film project and organized rehearsal and performance footage into a narrative.', 'Developed bilingual explanations of the movements and their cultural meaning, using a demonstration as part of the story.']],
    result: ['项目成果为双语短片《水袖寄寓，山海知音》，可在本页观看。', 'The project produced the bilingual short film Water Sleeves, Distant Shores, available on this page.'],
    skills: ['双语脚本、戏曲文化转译与影像叙事。', 'Bilingual scriptwriting, interpretation of performing arts and visual storytelling.']
  },
  {
    id: 'longguan', image: 'longguan', video: 'longguan', videoTitle: ['龙观乡幼儿园双语宣传成片', 'Longguan Kindergarten bilingual film'], label: ['双语影像 · 教育传播', 'BILINGUAL FILM · EDUCATION'],
    title: ['让乡野童声，被更多人听见', 'A village childhood, told in two languages'],
    name: ['龙观乡幼儿园', 'Longguan Kindergarten'],
    summary: ['用双语短视频记录校园教学与生态育人日常，把地方教育的温度，转译为可被理解的故事。', 'A bilingual short film documenting everyday learning and nature-based education, sharing the character of a local kindergarten with a wider audience.'],
    date: ['2025.11 — 2025.12', 'NOV — DEC 2025'],
    role: ['双语短视频项目负责人', 'Bilingual short-film project lead'],
    tags: [['双语表达', '影像叙事', '教育传播'], ['Bilingual storytelling', 'Film', 'Education']],
    background: ['幼儿园以“乡野童声”为特色，校园教学与自然环境相互连接。这个项目关注如何通过双语影像，让观众理解其中的教育理念，而不只看到校园画面。', 'The kindergarten connects everyday learning with its rural surroundings. The project explores how bilingual film can communicate the educational approach behind the images.'],
    actions: [['围绕校园教学与生态育人日常组织双语短视频内容。', '将本地教育表达转化为便于跨语言理解的叙事。', '以成片呈现项目成果，保留真实场景与教育语境。'], ['Organized bilingual film content around daily learning and nature-based education.', 'Translated local educational ideas into a narrative accessible across languages.', 'Presented the work as a complete film grounded in real settings.']],
    result: ['已完成双语宣传成片。这里直接展示作品，不使用缺少统计依据的传播增幅作为成果。', 'A completed bilingual promotional film. The film itself is presented as the outcome; unverified audience-growth percentages are not used.'],
    skills: ['双语内容组织、文化语境转译、影像叙事与项目执行。', 'Bilingual content development, cultural translation, visual storytelling and project delivery.']
  },
  {

    id: 'wuyou-market', image: 'wuyou-market',
    label: ['社区市集 · 非遗体验', 'COMMUNITY MARKET · HERITAGE'],
    title: ['把非遗拓印带到社区市集', 'Bringing heritage rubbing to a community market'],
    name: ['欢乐海岸社区「五友集市」', 'Wuyou Market at Huanle Hai’an Community'],
    summary: ['负责非遗拓印摊位，用讲解、示范和动手体验，让居民带着自己的拓印作品回家。', 'I ran a heritage rubbing booth where residents learned the technique and made prints to take home.'],
    date: ['2026.01 起', 'FROM JAN 2026'],
    role: ['非遗拓印摊位负责人', 'Heritage rubbing booth lead'],
    tags: [['社区服务', '非遗拓印', '现场运营'], ['Community service', 'Heritage rubbing', 'On-site operations']],
    background: ['宁波市鄞州区欢乐海岸社区在迎新春市集中设置非遗体验，邀请居民亲手完成拓印。', 'Huanle Hai’an Community in Yinzhou, Ningbo, offered hands-on heritage rubbing at its Lunar New Year market.'],
    actions: [['负责拓印摊位的组织与现场运营。', '向居民介绍拓印技艺，示范操作并指导完成作品。'], ['Organized and ran the rubbing booth.', 'Introduced the technique, demonstrated it and guided residents through making their own prints.']],
    result: ['按简历记录，摊位累计服务居民<strong>132人次</strong>，指导完成<strong>97件拓印作品</strong>。', 'My résumé records <strong>132 resident visits</strong> to the booth and <strong>97 prints</strong> completed with guidance.'],
    skills: ['社区活动组织、技艺讲解与现场协调。', 'Community event organization, hands-on instruction and on-site coordination.']
  },
  {
    id: 'tiaozhai', image: 'tiaozhai',
    label: ['奉化布龙 · 非遗传承', 'FENGHUA CLOTH DRAGON · HERITAGE'],
    title: ['龙舞新生：条宅村布龙文化传承', 'A New Life for the Dragon Dance'],
    name: ['奉化区条宅村布龙文化传承', 'Cloth-Dragon Heritage in Tiaozhai, Fenghua'],
    summary: ['走访条宅村布龙传承基地，记录布龙工艺与访谈现场，并在“龙舞新生”项目中探索非遗演艺与跨文化传播。', 'Fieldwork at Tiaozhai’s cloth-dragon heritage center documented the craft and informed a project on performance and cross-cultural outreach.'],
    date: ['2025.11 — 2026.06', 'NOV 2025 — JUN 2026'],
    role: ['“龙舞新生”项目负责人', 'Project lead, A New Life for the Dragon Dance'],
    tags: [['非遗调研', '布龙文化', '项目策划'], ['Heritage research', 'Cloth-dragon culture', 'Project planning']],
    background: ['条宅村的布龙馆和传承基地保留了当地布龙制作和舞龙实践。团队以实地走访为起点，了解这门技艺如何传承，以及如何向更多观众介绍奉化布龙。', 'Tiaozhai’s cloth-dragon museum and heritage center are places where local dragon-making and dance traditions are practiced and passed on. The team visited to explore how the tradition could reach wider audiences.'],
    actions: [['参与条宅村布龙传承基地调研，与团队访谈陈亮亮老师。', '记录龙具成品、制作环境和传承现场。', '担任“龙舞新生”项目负责人，围绕布龙非遗演艺、品牌运营和跨文化传播整理项目方案。'], ['Visited the Tiaozhai heritage center and joined the team’s interview with Chen Liangliang.', 'Documented finished cloth dragons, the workshop and the field visit.', 'Led project planning for heritage performances, brand development and cross-cultural outreach.']],
    result: ['形成“龙舞新生”项目计划书，探索奉化布龙演艺与品牌传播的路径。相关美术作品《龙脉》《源·祭》《绸龙起·浙东舞》均已完成版权登记。', 'The team developed a project plan for Fenghua cloth-dragon performances and outreach. Three related artworks have registered copyrights.'],
    skills: ['实地访谈、非遗记录与文化项目策划。', 'Field interviewing, heritage documentation and cultural project planning.'],
    photos: [
      ['tiaozhai-team', '匠薪团队在奉化布龙传承基地合影', 'The Jiangxin team at the Fenghua cloth-dragon heritage center'],
      ['tiaozhai-interview', '团队与陈亮亮老师交流', 'The team interviews Chen Liangliang']
    ],
    related: ['copyright', '查看三项作品版权登记', 'View the three copyright registrations']
  }
];
const mediaReports = [
  ['2026.09.03', '三下乡网', 'Sanxiaxiang', '匠薪团队', 'Jiangxin Team'],
  ['2026.08.07', '甬派', 'Yongpai', '匠心传承团队', 'Jiangxin Heritage Team'],
  ['2026.07.23', '中华网', 'China.com', '匠心传承团队', 'Jiangxin Heritage Team'],
  ['2026.07.20', '三下乡网', 'Sanxiaxiang', '匠心传承团队', 'Jiangxin Heritage Team'],
  ['2026.01.30', '甬派', 'Yongpai', '匠薪团队', 'Jiangxin Team'],
  ['2025.11.15', '鄞响客户端', 'Yinxiang News', '匠薪团队', 'Jiangxin Team'],
  ['2025.07.03', '中国教育在线', 'China Education Online', '乡音团队', 'Xiangyin Team'],
  ['2025.07.03', '甬派', 'Yongpai', '乡音团队', 'Xiangyin Team'],
  ['2025.07.03', '浙江教育', 'Zhejiang Education', '乡音团队', 'Xiangyin Team'],
  ['2025.07.03', '宁波城事', 'Ningbo City News', '乡音团队', 'Xiangyin Team'],
  ['2025.07.01', '海曙APP', 'Haishu News', '乡音团队', 'Xiangyin Team'],
  ['2024.11.14', '光明日报', 'Guangming Daily', '乡音团队', 'Xiangyin Team']
].map(([date, zh, en, subZh, subEn], index) => ({
  id: `report-${index + 1}`, date, zh, en, subZh, subEn,
  statusZh: '团队报道', statusEn: 'Team coverage'
}));
const translated = value => value[language === 'zh' ? 0 : 1];
const image = (name, alt, extra = '') => `<img src="assets/${name}.webp" alt="${alt}" loading="lazy" decoding="async" ${extra}>`;
const mobileArtwork = '(max-width: 680px)';
const coverName = project => project.cover ?? project.image;

function projectCover(project) {
  const name = coverName(project);
  return `<picture>
    <source media="${mobileArtwork}" srcset="assets/${name}-mobile.webp">
    ${image(name, translated(project.name))}
  </picture>`;
}
const heading = (label, title, description = '') => `<div class="section-heading"><div><div class="eyebrow">${label}</div><h2>${title}</h2></div>${description ? `<p>${description}</p>` : ''}</div>`;
function chrome(isEntrance) {
  document.documentElement.lang = choose('zh-CN', 'en');
  document.title = choose('印天乐 · 个人主页', 'Yin Tianle · Portfolio');
  document.body.classList.toggle('countryside-home', isEntrance);
  document.querySelector('#language').textContent = choose('中文', 'EN');
  document.querySelector('#language').setAttribute('aria-label', choose('Switch to English', '切换为中文'));
  document.querySelector('#footer').hidden = isEntrance;
  document.querySelector('#footer').textContent = `© 2026 ${choose('印天乐', 'Yin Tianle')}`;
  document.querySelector('.skip').textContent = choose('跳过场景，查看个人简介', 'Skip to the portfolio');
}
function portfolio() {
  return `<div class="wrap portfolio" id="portfolio">
    <div class="story-opening">
      <p>${choose('印天乐的成长故事', 'Yin Tianle’s journey')}</p>
      <h1>${choose('让乡村的故事，<br>被听见，也被看见。', 'Helping local stories<br>be heard and seen.')}</h1>
      <p>${choose('从一段双语影像，到一次田野访谈，再到一个走进生活的文化项目。', 'From a bilingual film to a field interview, and to cultural projects in everyday life.')}</p>
      <ol><li>${choose('走进现场', 'In the field')}</li><li>${choose('长出能力', 'Skills through practice')}</li><li>${choose('留下成果', 'Work and evidence')}</li><li>${choose('与人同行', 'A shared journey')}</li></ol>
    </div>
    <section class="about-panel" id="about" tabindex="-1">${image('portrait-citrus', choose('印天乐手捧带叶橘子', 'Yin Tianle holding mandarins on leafy branches'), 'class="about-photo about-photo-citrus"')}<div class="about-copy"><div class="eyebrow">ABOUT</div><h2>${choose('从语言出发，走进乡野', 'From language to local life')}</h2><p>${choose('我是印天乐，就读于宁波财经学院英语专业。我的兴趣在语言与实际项目的交汇处：用双语影像讲述地方故事，在村庄里做调研，在活动现场协调沟通，也参与品牌从内容到运营的细节。', 'I study English at Ningbo University of Finance & Economics. My interests sit where language meets practice: telling local stories through bilingual film, researching villages, coordinating on site, and contributing to brands through content and operations.')}</p><p class="story-origin">${choose('在越剧和幼儿园的双语短片里，我学习如何让故事被理解。走进村庄后，我开始倾听居民、接触非遗，再把观察带进市集和品牌运营。语言、调研和执行，逐渐成为同一条路上的能力。', 'Bilingual films taught me to make stories understood. Village visits led me to listening, heritage research, community events and brand operations. Language, research and delivery gradually became parts of the same journey.')}</p><ul class="profile-facts">
        <li>${choose('英语本科', 'BA in English')}</li>
        <li>3.73 / 5.0</li>
        <li>${choose('专业第二','No. 2 in major')}</li>
      </ul><div class="skills">${[
      ['双语叙事', '越剧：把水袖里的情感讲给海外观众', 'Bilingual storytelling', 'Yue opera · Explaining emotion across languages'],
      ['影像表达', '龙观乡：用镜头呈现乡野教育', 'Visual communication', 'Longguan · Sharing rural education through film'],
      ['田野调研', '马头村：从访谈走向文化活化建议', 'Field research', 'Matou · From interviews to cultural proposals'],
      ['活动运营', '五友集市：让居民亲手体验非遗', 'Event operations', 'Wuyou · Making heritage a hands-on experience'],
      ['品牌实践', '新鲍村：连接内容、产品与夜市', 'Brand development', 'Xinbao · Connecting content, products and markets'],
      ['文化创新', '条宅村：从技艺记录走向项目策划', 'Cultural innovation', 'Tiaozhai · From documentation to project planning']
    ].map(([zh, subZh, en, subEn]) => `<div class="skill">${choose(zh, en)}<small>${choose(subZh, subEn)}</small></div>`).join('')}</div></div></section>
    <section class="section" id="projects">${heading('PROJECTS', choose('在现场，找到自己的方向', 'Finding my direction through practice'), choose('六段实践，连接语言、文化与乡村。每走进一个现场，就多学会一种把想法变成行动的方法。', 'Six experiences connect language, culture and local communities. Each place has taught me another way to put an idea into practice.'))}<div class="project-grid">${projects.map(project => `<a class="project-card" href="#project/${project.id}"><div class="project-image">${projectCover(project)}</div><div class="project-kicker">${translated(project.label)}</div><h3>${translated(project.name)}</h3><p>${translated(project.summary)}</p><div class="tags">${translated(project.tags).map(tag => `<span>${tag}</span>`).join('')}</div></a>`).join('')}</div>
    </section>
    <section class="section" id="achievements">
      ${heading('RECOGNITION', choose('让行动留下成果', 'Work that leaves a record'), choose('经历沉淀为论文、创作与知识产权，也在竞赛中接受检验。点击证书，了解这些积累。', 'Research, creative work and intellectual property preserve what I have learned. Competitions offer another test of that work.'))}
      ${[
        ['honors', '竞赛荣誉', 'Competition honors'],
        ['papers', '论文', 'Papers'],
        ['ip', '专利软著', 'Patents & software copyrights'],
        ['copyright', '作品版权登记', 'Artwork copyright registrations'],
        ['media', '一起见证成长的伙伴', 'Those who have followed our journey']
      ].map(([type, zh, en]) => `<div class="recognition-group" id="${type}">
        <h3>${choose(zh, en)}</h3>
        ${type === 'media' ? `<p>${choose('这些平台记录了我和团队走过的现场。感谢他们的关注，让村庄里的故事被更多人听见，也让成长有了同行者。', 'These platforms document the work my teams and I have done, helping local stories reach more people. Thank you for following our journey.')}</p>` : ''}
        ${recordCards(type)}
      </div>`).join('')}
    </section>
    <section class="contact" id="contact">
      <div><div class="eyebrow">CONTACT</div><h2>${choose('期待在未来，与你相遇', 'I look forward to meeting you')}</h2><p>${choose('谢谢你走进我的世界。如果你也关心乡村、文化与传播，欢迎来信，一起讨论下一段实践。', 'Thank you for visiting my world. If you share an interest in communities, culture and communication, let’s talk about what we could do next.')}</p></div>
      <a class="email" href="mailto:Yintianle2005@outlook.com">Yintianle2005@outlook.com</a>
    </section>
  </div>`;
}
const records = {
  media: mediaReports,
  copyright: [
    {id:'eastern-zhejiang',date:'2026.03.27',zh:'绸龙起·浙东舞',en:'Silk Dragon Rising · Eastern Zhejiang Dance',subZh:'美术作品 · 作品登记证书',subEn:'Artwork · Copyright certificate',statusZh:'已登记',statusEn:'Registered',original:'assets/copyright/eastern-zhejiang.pdf'},
    {id:'dragon-vein',date:'2026.03.05',zh:'龙脉',en:'Dragon Vein',subZh:'美术作品 · 作品登记证书',subEn:'Artwork · Copyright certificate',statusZh:'已登记',statusEn:'Registered',original:'assets/copyright/dragon-vein.pdf'},
    {id:'origin-ritual',date:'2026.03.05',zh:'源·祭',en:'Origins · Ritual',subZh:'美术作品 · 作品登记证书',subEn:'Artwork · Copyright certificate',statusZh:'已登记',statusEn:'Registered',original:'assets/copyright/origin-ritual.pdf'}
  ],
  honors: [
    {id:'lscat-hy-2026-06',date:'2026.06.29',zh:'第十一届浙江省笔译大赛 · 汉译英本科组',en:'11th Zhejiang Translation Competition · Chinese to English',subZh:'省级个人奖项',subEn:'Provincial individual award',statusZh:'二等奖',statusEn:'Second prize',original:'assets/awards/lscat-hy-2026-06.pdf'},
    {id:'lscat-yh-2026-06',date:'2026.06.29',zh:'第十一届浙江省笔译大赛 · 英译汉本科组',en:'11th Zhejiang Translation Competition · English to Chinese',subZh:'省级个人奖项',subEn:'Provincial individual award',statusZh:'三等奖',statusEn:'Third prize',original:'assets/awards/lscat-yh-2026-06.pdf'},
    {id:'lscat-zy-2026-06',date:'2026.06.29',zh:'第十一届浙江省笔译大赛 · 中译德本科组',en:'11th Zhejiang Translation Competition · Chinese to German',subZh:'省级个人奖项',subEn:'Provincial individual award',statusZh:'三等奖',statusEn:'Third prize',original:'assets/awards/lscat-zy-2026-06.pdf'},
    {id:'lscat-dy-2026-06',date:'2026.06.29',zh:'第十一届浙江省笔译大赛 · 德译中本科组',en:'11th Zhejiang Translation Competition · German to Chinese',subZh:'省级个人奖项',subEn:'Provincial individual award',statusZh:'三等奖',statusEn:'Third prize',original:'assets/awards/lscat-dy-2026-06.pdf'},
    {id:'challenge-2026-05',date:'2026.06',zh:'浙江省第十五届“挑战杯”大学生创业计划竞赛',en:'15th Zhejiang Challenge Cup · Entrepreneurship Competition',subZh:'团队作品《蒸心实意》',subEn:'Team project “Zheng Xin Shi Yi”',statusZh:'铜奖',statusEn:'Bronze',original:'assets/awards/challenge-2026-05.pdf'},
    {id:'challenge-red-2025-05',date:'2025.05',zh:'浙江省第十九届“挑战杯”红色专项赛',en:'19th Zhejiang Challenge Cup · Red-themed Research Track',subZh:'乡村精神文化需求与赋能创新研究',subEn:'Research on rural cultural needs and empowerment',statusZh:'银奖',statusEn:'Silver',original:'assets/awards/challenge-red-2025-05.pdf'},
    {id:'century-2025-05',date:'2025.05',zh:'第30届“21世纪杯”全国英语演讲比赛校赛',en:'30th “21st Century Cup” English Speaking Competition',subZh:'校级个人奖项',subEn:'University-level individual award',statusZh:'二等奖',statusEn:'Second prize'},
    {id:'china-story-2025-03',date:'2025.03',zh:'“用英语讲中国故事”大会',en:'Stories of China Retold in English',subZh:'市级个人奖项',subEn:'Municipal individual award',statusZh:'优胜奖',statusEn:'Merit award'},
    {id:'ecology-2024-11',date:'2024.11',zh:'浙江省第七届大学生环境生态科技创新大赛',en:'7th Zhejiang Collegiate Environmental & Ecological Innovation Competition',subZh:'自主赛道（理念、实物类）· 团队奖项',subEn:'Open track · Team award',statusZh:'二等奖',statusEn:'Second prize',original:'assets/awards/ecology-2024-11.pdf'},
    {id:'bisheng-2023-12',date:'2023.12',zh:'宁波财经学院“毕昇印杯”商业模式设计大赛',en:'NCC “Bishengyin Cup” Business Model Design Competition',subZh:'项目《乐农一线》· 校级团队奖项',subEn:'Project “Lenong Frontline” · University-level team award',statusZh:'三等奖',statusEn:'Third prize'},
    
  ],
  papers: [
    {id:'bulong-ip-2026-04',date:'2026.04',zh:'布龙非遗演艺IP的产业化运营与品牌构建研究',en:'Commercial Operations and Branding of Cloth-Dragon Heritage Performances',subZh:'《文化时代》· 论文扫描件',subEn:'Culture Times · Scanned paper',statusZh:'论文',statusEn:'Paper',original:'assets/papers/bulong-ip-2026-04.pdf'},
    {id:'bulong-value-2026-04',date:'2026.04',zh:'非遗产业化背景下布龙文化的社会赋能与价值实现研究',en:'Social Empowerment and Value Creation Through Cloth-Dragon Heritage',subZh:'《民族文汇》· 论文扫描件',subEn:'Minzu Wenhui · Scanned paper',statusZh:'论文',statusEn:'Paper',original:'assets/papers/bulong-value-2026-04.pdf'},
    {id:'old-money-2026-01',date:'2026.01',zh:'论“老钱”：社会语言学视角下的阶级话语策略分析',en:'“Old Money”: Class Discourse Strategies from a Sociolinguistic Perspective',subZh:'《文化时代》· 论文扫描件',subEn:'Culture Times · Scanned paper',statusZh:'论文',statusEn:'Paper',original:'assets/papers/old-money-2026-01.pdf'},
    {id:'rural-culture-2025-05',date:'2025.05',zh:'文化资本视域下乡村文化赋能的内在逻辑与实践路径',en:'Rural Cultural Empowerment Through the Lens of Cultural Capital',subZh:'《大河报》· 论文扫描件',subEn:'Dahe Daily · Scanned paper',statusZh:'论文',statusEn:'Paper',original:'assets/papers/rural-culture-2025-05.pdf'},
    {id:'ancient-books-2024-09',date:'2024.09',zh:'古籍智能监控系统的经济效益与社会效益分析',en:'Economic and Social Benefits of Intelligent Monitoring for Ancient Books',subZh:'《美丽中国》· 论文扫描件',subEn:'Beautiful China · Scanned paper',statusZh:'论文',statusEn:'Paper',original:'assets/papers/ancient-books-2024-09.pdf'},
    {id:'pride-prejudice-2024-03',date:'2024.03',zh:'傲慢与偏见：十九世纪英国社会风俗的再现',en:'Pride and Prejudice: Representing Social Customs in Nineteenth-Century Britain',subZh:'《探索科学》· 论文扫描件',subEn:'Exploring Science · Scanned paper',statusZh:'论文',statusEn:'Paper',original:'assets/papers/pride-prejudice-2024-03.pdf'}
  ],
  ip: [
    {id:'enzyme-2026-04',date:'2026.04',zh:'一种三酶一靶向复合酶制剂',en:'A targeted three-enzyme compound preparation',subZh:'发明专利申请 · 受理通知书',subEn:'Invention patent application · Acceptance notice',statusZh:'已受理',statusEn:'Accepted',original:'assets/ip/enzyme-2026-04.pdf'},
    {id:'huamo-2026-04',date:'2026.04',zh:'一种基于“三维九法”的花馍工业化标准制作工艺',en:'A standardized industrial process for decorative steamed buns',subZh:'发明专利申请 · 受理通知书',subEn:'Invention patent application · Acceptance notice',statusZh:'已受理',statusEn:'Accepted'},
    {id:'urban-rural-2025-12',date:'2025.12',zh:'城乡智慧管理一体化平台系统',en:'Integrated Urban–Rural Smart Management Platform',subZh:'计算机软件著作权登记证书',subEn:'Computer software copyright certificate',statusZh:'已登记',statusEn:'Registered',original:'assets/ip/urban-rural-2025-12.pdf'},
    {id:'dragon-connector-2025-12',date:'2025.12',zh:'一种布龙龙身快速衔接件',en:'A quick connector for cloth-dragon body sections',subZh:'实用新型专利申请 · 受理通知书',subEn:'Utility model patent application · Acceptance notice',statusZh:'已受理',statusEn:'Accepted',original:'assets/ip/dragon-connector-2025-12.pdf'},
    {id:'dragon-frame-2025-12',date:'2025.12',zh:'一种轻量化奉化布龙骨架',en:'A lightweight Fenghua cloth-dragon framework',subZh:'实用新型专利申请 · 受理通知书',subEn:'Utility model patent application · Acceptance notice',statusZh:'已受理',statusEn:'Accepted',original:'assets/ip/dragon-frame-2025-12.pdf'},
    {id:'transcreation-2025-09',date:'2025.09',zh:'HI+AI+BI驱动的品牌译创管理系统',en:'HI+AI+BI Brand Transcreation Management System',subZh:'计算机软件著作权登记证书',subEn:'Computer software copyright certificate',statusZh:'已登记',statusEn:'Registered',original:'assets/ip/transcreation-2025-09.pdf'},
    {id:'yue-2025-04',date:'2025.04',zh:'相越在浙里——跨文化沉浸式越韵数字文旅服务体验系统',en:'Cross-cultural Yue Opera Digital Tourism Experience System',subZh:'计算机软件著作权登记证书',subEn:'Computer software copyright certificate',statusZh:'已登记',statusEn:'Registered',original:'assets/ip/yue-2025-04.pdf'},
    {id:'seed-2024-12',date:'2024.12',zh:'种子载体形态变化分析系统 V1.0',en:'Seed Carrier Morphology Analysis System V1.0',subZh:'计算机软件著作权登记证书',subEn:'Computer software copyright certificate',statusZh:'已登记',statusEn:'Registered',original:'assets/ip/seed-2024-12.pdf'},
    {id:'ancient-env-2024-11',date:'2024.11',zh:'古籍保存环境监控管理系统',en:'Ancient-book Preservation Environment Monitoring System',subZh:'计算机软件著作权登记证书',subEn:'Computer software copyright certificate',statusZh:'已登记',statusEn:'Registered',original:'assets/ip/ancient-env-2024-11.pdf'},
    {id:'ancient-iot-2024-11',date:'2024.11',zh:'基于物联网的古籍保存智能监控软件',en:'IoT-based Ancient-book Preservation Monitoring Software',subZh:'计算机软件著作权登记证书',subEn:'Computer software copyright certificate',statusZh:'已登记',statusEn:'Registered',original:'assets/ip/ancient-iot-2024-11.pdf'}
  ]
};
function recordCards(type) {
  const folder = type === 'honors' ? 'awards' : type;
  const ordered = [...records[type]].sort((a, b) => b.date.localeCompare(a.date));
  const action = {
    honors: choose('查看奖状', 'View certificate'),
    papers: choose('查看论文扫描件', 'View scanned paper'),
    ip: choose('查看证书或受理通知书', 'View document'),
    copyright: choose('查看作品登记证书', 'View copyright certificate'),
    media: choose('查看报道截图', 'View coverage screenshot')
  }[type];
  return `<div class="recognition-grid">${ordered.map(item => `<article class="recognition-card">
    <button class="recognition-preview" type="button" data-record="${item.id}" data-record-tab="${type}" aria-label="${action} · ${choose(item.zh, item.en)}">
      <img src="assets/${folder}/${item.id}-thumb.webp" alt="" width="88" height="75" loading="lazy" decoding="async">
    </button>
    <div class="recognition-copy">
      <div class="recognition-meta">
        ${type === 'honors'
          ? `<strong class="award-rank">${choose(item.statusZh, item.statusEn)}</strong><time>${item.date}</time>`
          : `<time>${item.date}</time><span>${choose(item.statusZh, item.statusEn)}</span>`}
      </div>
      <h4>${choose(item.zh, item.en)}</h4>
      ${type === 'media' ? '' : `<p>${choose(item.subZh, item.subEn)}</p>`}
    </div>
  </article>`).join('')}</div>`;
}
function openRecord(tab,id){
  const item=records[tab]?.find(entry=>entry.id===id);
  if(!item)return;
  const folder=tab==='honors'?'awards':tab;
  document.querySelector('#award-dialog')?.remove();
  const dialog=document.createElement('dialog');
  dialog.id='award-dialog';dialog.className='award-dialog';
  if (tab === 'media') dialog.classList.add('media-dialog');
  dialog.innerHTML=`<div class="award-dialog-bar"><div><time>${item.date}</time><h2>${choose(item.zh,item.en)}</h2></div><button type="button" class="award-close" aria-label="${choose('关闭','Close')}">×</button></div><img src="assets/${folder}/${item.id}.webp" alt="${choose(item.zh,item.en)}">${item.original?`<a class="award-original" href="${item.original}" target="_blank" rel="noopener">${tab==='papers'?choose('打开完整论文 PDF','Open complete paper PDF'):choose('打开 PDF 原件','Open original PDF')} ↗</a>`:''}`;
  document.body.append(dialog);
  dialog.querySelector('.award-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
  dialog.addEventListener('close',()=>dialog.remove(),{once:true});
  dialog.showModal();
}
function detail(project) {
  const index = projects.indexOf(project);
  const metrics = project.id === 'matou' ? [['4','实地调研','Field visits'],['12','走访对象','Interviewees'],['2','文化活化方案','Cultural proposals']] : project.id === 'xinbao' ? [['3','传播平台','Social platforms'],['31','团队推广笔记','Team posts'],['9','团队短视频','Team videos']] : [];
  const nextProject = projects[(index + 1) % projects.length];
  const media = project.video
    ? `<video controls playsinline preload="none" poster="assets/${project.image}.webp" aria-label="${translated(project.videoTitle)}"><source src="assets/${project.video}.mp4" type="video/mp4">${choose('浏览器不支持视频播放。', 'Your browser does not support video playback.')}</video>`
    : image(project.image, translated(project.name), 'class="detail-media"');
  const photos = project.photos ? `<div class="detail-project-photos">
    ${project.photos.map(([slug, zh, en]) => `<figure>
      <a href="assets/${slug}.webp" target="_blank" rel="noopener">
        ${image(slug, choose(zh, en))}
      </a>
      <figcaption>${choose(zh, en)}</figcaption>
    </figure>`).join('')}
  </div>` : '';
  const related = project.related ? `<p><a class="detail-related" href="#${project.related[0]}">
    ${choose(project.related[1], project.related[2])}
  </a></p>` : '';
  return `<div class="wrap detail"><a class="back-link" href="#projects">← ${choose('返回项目', 'All projects')}</a><div class="detail-header"><div class="eyebrow">0${index+1} / ${translated(project.label)}</div><h1>${translated(project.title)}</h1><p>${translated(project.summary)}</p></div><dl class="detail-meta"><div><dt>${choose('项目', 'PROJECT')}</dt><dd>${translated(project.name)}</dd></div><div><dt>${choose('我的角色', 'MY ROLE')}</dt><dd><strong>${translated(project.role)}</strong></dd></div><div><dt>${choose('时间', 'PERIOD')}</dt><dd>${translated(project.date)}</dd></div></dl>${media}<div class="detail-body"><h2>${choose('从什么问题出发', 'The context')}</h2><p>${translated(project.background)}</p><h2>${choose('我具体做了什么', 'My contribution')}</h2><ul>${translated(project.actions).map(action=>`<li>${action}</li>`).join('')}</ul>${metrics.length?`<div class="metric-row">${metrics.map(([value,zh,en])=>`<div><b>${value}</b><span>${choose(zh,en)}</span></div>`).join('')}</div>`:''}<h2>${choose('成果与佐证', 'Outcomes & evidence')}</h2><p>${translated(project.result)}</p>${photos}${related}${project.id==='matou'?`<blockquote class="quote">${choose('“为我们今后推进乡村文化振兴提供了有益的参考。”','“Provided useful reference for future work on rural cultural revitalization.”')}<p class="fine-print">${choose('— 马头村村民委员会致匠薪团队感谢信（节选）','— Village committee letter to the Jiangxin team (translated excerpt)')}</p></blockquote>${image('matou-team',choose('马头村项目团队记录','Matou project team'))}`:''}<h2>${choose('这段经历沉淀的能力', 'What this experience developed')}</h2><p>${translated(project.skills)}</p><div class="tags">${translated(project.tags).map(tag=>`<span>${tag}</span>`).join('')}</div></div><div class="detail-next"><a href="#projects">← ${choose('全部项目', 'All projects')}</a><a href="#project/${nextProject.id}">${choose('下一段实践', 'Next project')} · ${translated(nextProject.name)} ↗</a></div></div>`;
}
function entrance() {
  return `<section class="countryside-entry is-loading" aria-label="${choose('乡野入口', 'Countryside entrance')}">
    <picture class="countryside-picture">
      <source media="${mobileArtwork}" srcset="assets/countryside-entrance-mobile.webp">
      <img class="countryside-art" src="assets/countryside-entrance.webp" fetchpriority="high" alt="${choose('印天乐的卡通形象在乡间小路旁挥手，远处是田野和村庄。','An illustrated Yin Tianle waves beside a path overlooking fields and a village.')}">
    </picture>
    <div class="countryside-loader" role="status">
      <div class="countryside-loader-label">
        <span>${choose('正在走进乡野…', 'A moment in the countryside…')}</span>
        <span class="countryside-loader-track" aria-hidden="true"></span>
      </div>
    </div>
    <a class="countryside-enter" href="#room">
      <strong>${choose('欢迎来到我的世界', 'Welcome to my world')}</strong>
    </a>
  </section>`;
}

let projectCoversWarmed = false;
function warmFeaturedCovers() {
  if (projectCoversWarmed || navigator.connection?.saveData ||
      ['slow-2g', '2g'].includes(navigator.connection?.effectiveType)) return;
  projectCoversWarmed = true;
  const suffix = matchMedia(mobileArtwork).matches ? '-mobile' : '';
  for (const project of projects.slice(0, 2)) {
    const cover = new Image();
    cover.fetchPriority = 'low';
    cover.src = `assets/${coverName(project)}${suffix}.webp`;
  }
}

async function revealEntrance(stage) {
  const cover = stage.querySelector('.countryside-art');
  let timeout;
  const ready = await Promise.race([
    cover.decode().then(() => true, () => false),
    new Promise(resolve => { timeout = setTimeout(() => resolve(false), 4000); })
  ]);
  clearTimeout(timeout);
  if (!stage.isConnected) return;
  stage.classList.remove('is-loading');
  stage.querySelector('.countryside-loader').setAttribute('aria-hidden', 'true');
  if (ready) setTimeout(warmFeaturedCovers, 300);
}

let revealObserver;
function animateContent() {
  revealObserver?.disconnect();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  revealObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('has-arrived');
      revealObserver.unobserve(entry.target);
    }
  }, { threshold: .08 });
  for (const element of app.querySelectorAll('.section-heading, .project-card, .recognition-group, .contact, .detail-header, .detail-project-photos')) {
    const rect = element.getBoundingClientRect();
    if (rect.top < innerHeight && rect.bottom > 0) continue;
    element.classList.add('will-arrive');
    revealObserver.observe(element);
  }
}

function render({ preserveScroll = false } = {}) {
  const scroll = window.scrollY;
  const route = location.hash.slice(1);
  const isEntrance = route === '' || route === 'home';
  const project = projects.find(item => route === `project/${item.id}`);
  const section = route === 'experience' ? 'projects' :
    ['about', 'projects', 'achievements', 'papers', 'copyright', 'contact'].includes(route) ? route : '';
  document.querySelector('#award-dialog')?.close();
  chrome(isEntrance);
  app.innerHTML = project ? detail(project) : isEntrance ? entrance() : portfolio();
  if (isEntrance) void revealEntrance(app.firstElementChild);
  if (preserveScroll) {
    window.scrollTo({ top: scroll, behavior: 'instant' });
  } else if (section) {
    document.getElementById(section)?.scrollIntoView({ behavior: 'instant' });
  } else {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (!isEntrance && !project) document.getElementById('about')?.focus({ preventScroll: true });
  }
  animateContent();
}

app.addEventListener('click', event => {
  const preview = event.target.closest('button[data-record]');
  if (preview) openRecord(preview.dataset.recordTab, preview.dataset.record);
});
window.addEventListener('hashchange', () => render());
document.querySelector('#language').addEventListener('click', () => {
  language = language === 'zh' ? 'en' : 'zh';
  try { localStorage.setItem('ytl-language', language); } catch {}
  render({ preserveScroll: true });
});
render();
