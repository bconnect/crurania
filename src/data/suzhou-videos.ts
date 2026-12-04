// 苏州影像档案 · 六十一段视频归位表
// spot 键 = src/content/suzhou 条目 id；hub-* 进苏州主页「影像长物」区，按 theme 分组
export interface SuzhouVideo { src: string; poster: string; title: string; theme: string; }

const V = (name: string, title: string, theme: string): SuzhouVideo => ({
  src: `/media/suzhou/${name}.mp4`,
  poster: `/media/suzhou/posters/${name}.jpg`,
  title, theme,
});

export const SPOT_VIDEOS: Record<string, SuzhouVideo[]> = {
  'place-huqiu': [
    V('huqiu-jianchi-01', '剑池 · 風壑雲泉摩崖', '虎丘'),
    V('huqiu-jianchi-02', '剑池峡谷 · 石桥深潭', '虎丘'),
    V('huqiu-jianchi-03', '剑池山门 · 虎丘剑池石刻', '虎丘'),
    V('huqiu-erxianting', '二仙亭 · 千人坐', '虎丘'),
    V('huqiu-hanhanquan', '憨憨泉 · 憨憨大师传说', '虎丘'),
    V('huqiu-wanjingshanzhuang', '万景山庄 · 盆景园门楼', '虎丘'),
  ],
  'garden-liuyuan': [
    V('liuyuan-guanyunfeng', '冠云峰 · 江南名石', '留园'),
    V('liuyuan-beilang', '碑廊 · 留园法帖书条石', '留园'),
  ],
  'garden-zhuozhengyuan': [
    V('zhuozhengyuan-xiangzhou', '香洲 · 荷塘石舫', '拙政园'),
  ],
  'garden-shizilin': [
    V('shizilin-huajiepudi', '花街铺地 · 五福捧寿', '狮子林'),
  ],
  'garden-ouyuan': [
    V('ouyuan-mingshi', '耦园 · 园名石', '耦园'),
  ],
};

export const HUB_THEMES: Record<string, string> = {
  fangtan: '访谈',
  zaoyuan: '造园纪',
  chashi: '茶事空间',
  shixiang: '赏石',
  shuixiang: '水乡街巷',
  guihua: '桂花',
  zawu: '杂录',
};

export const HUB_VIDEOS: SuzhouVideo[] = [
  V('hub-zaoyuan-01', '古井探看', 'zaoyuan'),
  V('hub-zaoyuan-02', '园林全景 · 亭石池', 'zaoyuan'),
  V('hub-zaoyuan-03', '园中草木 · 闻叶', 'zaoyuan'),
  V('hub-zaoyuan-04', '修枝日常', 'zaoyuan'),
  V('hub-zaoyuan-05', '游廊庭院', 'zaoyuan'),
  V('hub-zaoyuan-06', '飞檐仰拍', 'zaoyuan'),
  V('hub-zaoyuan-07', '园工除草', 'zaoyuan'),
  V('hub-zaoyuan-08', '雨穿竹林', 'zaoyuan'),
  V('hub-zaoyuan-09', '造园手谈 · 院墙高低之理', 'zaoyuan'),
  V('hub-fangtan-01', '园居访谈 · 一', 'fangtan'),
  V('hub-fangtan-02', '赏石访谈 · 女士谈供石', 'fangtan'),
  V('hub-fangtan-03', '对谈 · 一', 'fangtan'),
  V('hub-fangtan-04', '庭院访谈', 'fangtan'),
  V('hub-fangtan-05', '茶座对谈 · 文人空间与吃面', 'fangtan'),
  V('hub-fangtan-06', '古村庭院访谈', 'fangtan'),
  V('hub-fangtan-07', '碧螺春茶叙', 'fangtan'),
  V('hub-fangtan-08', '厅堂手谈 · 高墙如画纸', 'fangtan'),
  V('hub-fangtan-09', '室内访谈', 'fangtan'),
  V('hub-fangtan-10', '花窗前的访谈', 'fangtan'),
  V('hub-fangtan-11', '宅第访谈 · 木柱之制', 'fangtan'),
  V('hub-fangtan-12', '漫谈紫金庵', 'fangtan'),
  V('hub-fangtan-13', '谈寺院', 'fangtan'),
  V('hub-fangtan-14', '茶室对谈', 'fangtan'),
  V('hub-fangtan-15', '赏石配座之谈', 'fangtan'),
  V('hub-fangtan-16', '访谈 · 寿字纹样', 'fangtan'),
  V('hub-fangtan-17', '厅堂三人对谈 · 古代没有空调', 'fangtan'),
  V('hub-fangtan-18', '谈石', 'fangtan'),
  V('hub-fangtan-19', '漏窗前的访谈', 'fangtan'),
  V('hub-fangtan-20', '茶室往事', 'fangtan'),
  V('hub-fangtan-21', '明式椅上的茶叙', 'fangtan'),
  V('hub-chashi-01', '园林餐厅 · 临水楼阁', 'chashi'),
  V('hub-chashi-02', '枯山水庭院', 'chashi'),
  V('hub-chashi-03', '湖景茶空间', 'chashi'),
  V('hub-chashi-04', '竹径品茶 · 疑沧浪亭', 'chashi'),
  V('hub-chashi-05', '村口古樟茶座', 'chashi'),
  V('hub-chashi-06', '新中式花艺空间', 'chashi'),
  V('hub-shixiang-01', '竹丛太湖石', 'shixiang'),
  V('hub-shixiang-02', '雨珠假山石', 'shixiang'),
  V('hub-shixiang-03', '墙下立峰 · 讲解', 'shixiang'),
  V('hub-shixiang-04', '厅堂前的名石', 'shixiang'),
  V('hub-shuixiang-01', '水乡老宅 · 红灯笼巷', 'shuixiang'),
  V('hub-shuixiang-02', '雨巷 · 油纸伞', 'shuixiang'),
  V('hub-shuixiang-03', '石桥 · 梦里水乡', 'shuixiang'),
  V('hub-guihua-01', '古桂 · 曾装点天安门', 'guihua'),
  V('hub-guihua-02', '桂叶细看', 'guihua'),
  V('hub-zawu-01', '苏州织造府 · 瑞云峰', 'zawu'),
  V('hub-zawu-02', '桃花坞年画访谈', 'zawu'),
  V('hub-zawu-03', '木格窗 · 小吃配料之谈', 'zawu'),
  V('hub-zawu-04', '雕花楼砖雕门楼', 'zawu'),
  V('hub-zawu-05', '串场 · 飞来峰之问', 'zawu'),
];
