import React from "react";
import {ResumeFieldWidth, ResumeModule, ResumeModuleItem, ResumeModuleType} from "@/app/resume/components/types";
import {create} from "zustand/react";
import {arrayMove} from "@dnd-kit/sortable";
import type {UniqueIdentifier} from "@dnd-kit/core/dist/types";
import {immer} from "zustand/middleware/immer";
import {Direction} from "@/app/resume/components/panel/ui/types";
import { v4 as uuid } from "uuid";

export interface ResumeFormDataStore {
  resumeFormData: ResumeModule[];
  setResumeFormData: (dataSource: ResumeModule[]) => void;
  updateNameByKey: (key: React.Key, name: string) => void;
  updateEnabledByKey: (key: React.Key, enabled: boolean) => void;
  updateContentByKey: (key: React.Key, content: string) => void;
  addModule: (module: ResumeModule) => void;
  removeModuleByKey: (key: React.Key) => void;
  moveModule: (activeId: UniqueIdentifier, overId?: UniqueIdentifier) => void;
  updateItemByKey: (modKey: React.Key, itemKey: string, prop: string, value: string) => void;
  addItemByKey: (modKey: React.Key, itemKey: string, newInstance: () => ResumeModuleItem) => void;
  moveItemByKey: (modKey: React.Key, itemKey: string, direction: Direction) => void;
  removeItemByKey: (modKey: React.Key, itemKey: string) => void;
  updateMetaByKey: (modKey: React.Key, prop: string, value: any) => void;
}

export const useResumeFormDataStore = create<ResumeFormDataStore>()(
    immer((set) => ({
        resumeFormData: null,
        setResumeFormData: (dataSource: ResumeModule[]) => {
          set((state) => {
            state.resumeFormData = dataSource;
          })
        },
        addModule: (module: ResumeModule) => {
          set((state) => {
            state.resumeFormData.push(module);
          })
        },
        removeModuleByKey: (key: React.Key) => {
          set((state) => {
            state.resumeFormData = state.resumeFormData.filter((item) => item.key != key);
          })
        },
        moveModule: (activeId: UniqueIdentifier, overId?: UniqueIdentifier) => {
          set((state) => {
            const activeIndex = state.resumeFormData.findIndex((i) => i.key === activeId);
            const overIndex = state.resumeFormData.findIndex((i) => i.key === overId);
            state.resumeFormData = arrayMove(state.resumeFormData, activeIndex, overIndex);
          });
        },
        updateNameByKey: (key: React.Key, name: string)=> {
          set((state) => {
            state.resumeFormData.find((item) => item.key === key).name = name;
          })
        },
        updateEnabledByKey: (key: React.Key, enabled: boolean) => {
          set((state) => {
            state.resumeFormData.find((item) => item.key === key).enabled = enabled;
          })
        },
        updateContentByKey: (key: React.Key, content: string) => {
          set((state) => {
            state.resumeFormData.find((item) => item.key === key).content = content;
          })
        },
        updateItemByKey: (modKey: React.Key, itemKey: string, prop: string, value: string)=> {
          set((state) => {
            state.resumeFormData
                .find((item) => item.key === modKey)
                .items
                .find((item) => item.key === itemKey)[prop] = value;
          })
        },
        addItemByKey: (modKey: React.Key, itemKey: string, newInstance: () => ResumeModuleItem) => {
          set((state) => {
            const mod = state.resumeFormData.find((mod) => mod.key === modKey)
            mod.items.splice(mod.items.findIndex((item) => item.key === itemKey) + 1, 0, newInstance());
          })
        },
        moveItemByKey: (modKey: React.Key, itemKey: string, direction: Direction)=> {
          set((state) => {
            const mod = state.resumeFormData.find((mod) => mod.key === modKey)
            const itemIndex = mod.items.findIndex((item) => item.key === itemKey)
            switch (direction) {
              case Direction.Up:
                [mod.items[itemIndex - 1], mod.items[itemIndex]] = [mod.items[itemIndex], mod.items[itemIndex - 1]]
                break;
              case Direction.Down:
                [mod.items[itemIndex], mod.items[itemIndex + 1]] = [mod.items[itemIndex + 1], mod.items[itemIndex]]
                break;
            }
          })
        },
        removeItemByKey: (modKey: React.Key, itemKey: string) => {
          set((state) => {
            const mod = state.resumeFormData.find((mod) => mod.key === modKey)
            mod.items.splice(mod.items.findIndex((item) => item.key === itemKey), 1);
          })
        },
        updateMetaByKey: (modKey: React.Key, prop: string, value: any) => {
          set((state) => {
            const mod = state.resumeFormData
                .find((item) => item.key === modKey);
            if (! mod.meta) {
              mod.meta = {};
            }
            mod.meta[prop] = value;
          })
        }
      })
    )
)

export const newResumeFormData = (): ResumeModule[] => [
  { key: uuid(), name: '基本信息', enabled: true, type: ResumeModuleType.FIELD, items: [
      { key: uuid(), label: '姓名', value: '李逍遥', width: ResumeFieldWidth.HALF },
      { key: uuid(), label: '性别', value: '男', width: ResumeFieldWidth.HALF },
      { key: uuid(), label: '年龄', value: '29岁', width: ResumeFieldWidth.HALF },
      { key: uuid(), label: '工作年限', value: 'X年 应届生可不用', width: ResumeFieldWidth.HALF },
      { key: uuid(), label: '学历', value: '专科 | 本科 | 硕士', width: ResumeFieldWidth.HALF },
      { key: uuid(), label: '毕业院校', value: '蜀山修仙学院', width: ResumeFieldWidth.HALF },
      { key: uuid(), label: '专业', value: '道士', width: ResumeFieldWidth.HALF },
      { key: uuid(), label: '政治面貌', value: '群众 | 预备党员 | 党员', width: ResumeFieldWidth.HALF },
      { key: uuid(), label: '电话号码', value: '19999999999', width: ResumeFieldWidth.HALF },
      { key: uuid(), label: '邮箱', value: '9999999@email.com', width: ResumeFieldWidth.HALF },
      { key: uuid(), label: '居住地址', value: '蜀山道观镇妖殿', width: ResumeFieldWidth.HALF },
      { key: uuid(), label: '微信', value: '微信号xxx', width: ResumeFieldWidth.HALF },
    ], meta: {
      title: '个人简历',
      avatar: '',
      enabled: true,
    },
  },
  { key: uuid(), name: '求职意向', enabled: true, type: ResumeModuleType.FIELD, items: [
      { key: uuid(), label: '意向岗位', value: '捉妖道士', width: ResumeFieldWidth.HALF },
      { key: uuid(), label: '期望薪酬', value: '6000元/月', width: ResumeFieldWidth.HALF },
      { key: uuid(), label: '到岗时间', value: '随时｜一周内｜一月内', width: ResumeFieldWidth.HALF },
      { key: uuid(), label: '当前状态', value: '离职｜在职｜在校生｜应届生｜往届生', width: ResumeFieldWidth.HALF },
    ] },
  { key: uuid(), name: '自我介绍', enabled: true, type: ResumeModuleType.CONTENT, content: '<p>我自幼父母双亡，由婶婶抚养长大，婶婶在余杭镇开了家缘来客栈，我每天帮婶婶张罗生意、招待客人。有一天，有个老酒鬼前来买酒，因掏不出酒钱，便顺口说我骨骼精奇天灵盖闪过一道灵光，是天生练武的奇才。我一高兴便和他唠嗑，你一句我一句又聊了会儿，老酒鬼故作神秘，说他有一本叫《醉仙望月步》的武功秘籍，世间仅此一本，见我和他甚是投缘，便说要赠予我。我哪好意思白要，见是好东西，欣喜若狂的我拿出所有银子买了下来。闲暇之余便苦心钻研，数日后，自我感觉略有小成。又过了几天，店里来了一伙恶人吃霸王餐，我一改往日窝囊软弱的作风，只呵呵一笑，腰弓盘马，竖掌当胸，大喝一声你们都来吧！众恶立即将我团团围住，稍后便将我打得满脸桃花开。原来老酒鬼是个骗子，所谓秘籍还不如王八拳管用。由于我没有钱医治被揍的伤，囊中羞涩的我只好出来打工了。</p>' },
  { key: uuid(), name: '教育经历', enabled: true, type: ResumeModuleType.CARD, items: [
      { key: uuid(), startTime: '20xx-09', endTime: '20xx-06', title: '蜀山修仙学院', subtitle: '道士', content: '<p>我学习了飞剑斩，三清符法、万剑归宗、闪电五连鞭、混元十三刀等，也辅修了御剑飞行方便赶路。在校期间，我加入了学生斩妖会，常下山帮老百姓调查灵异怪事，多次荣获学院年度斩妖士勋章。</p>' },
    ] },
  { key: uuid(), name: '实习经历', enabled: true, type: ResumeModuleType.CARD, items: [
      { key: uuid(), startTime: '20xx-01', endTime: '20xx-12', title: '南诏国捉妖司', subtitle: '捉妖术士', content: '<p>我从蜀山修仙学院毕业后，受邀到南诏国捉妖司当一名见习捉妖术士，在那里我发现了一个大美人-赵灵儿。心猿意马的我整天不务正业，都把心思花在了如何追求赵灵儿的事上，捉妖业绩因此惨不忍睹，但我毫不介意。因为就算作出了成绩，那也是领导的，只有找人背锅的时候才会想到我。一年后南诏国突发叛乱，拜月教主袭杀巫后、蛊惑百姓、软禁皇帝。我一看情势不妙，赶紧脚底抹油开溜，带着赵灵儿一溜烟逃回了蜀山，实习也就结束了。除了业绩不好，其余可谓收获满满。</p>' },
    ] },
  { key: uuid(), name: '工作经历', enabled: true, type: ResumeModuleType.CARD, items: [
      { key: uuid(), startTime: '20xx-09', endTime: '至今', title: '蜀山道观考古降妖分观', subtitle: '捉妖考古师', content: '<p>从南诏国逃回后，为了给灵儿买包包，囊中又羞涩的我找到道观话事人独孤剑圣，送了只烧鸡和一壶老白干给他。老登呼哧呼哧啃完烧鸡，又多要了一条烟，才勉强答应帮我谋个在蜀山道观考古分观打杂的活。于是我一边下山接外包捉妖赚私钱，一边因工作需要，在道观后山的乱葬岗挖祖师爷的坟。有一天，因为风水穴口和明器安置问题，年轻气盛的我和现场的一位老员工发生了激烈争论，吵累了，中途我点了支烟，不忘提醒他要把文物交给国家，我真是太高尚了。</p>' },
    ] },
  { key: uuid(), name: '项目经验', enabled: true, type: ResumeModuleType.CARD, items: [
      { key: uuid(), startTime: '20xx-01', endTime: '至今', title: '道士下山之正义降临', subtitle: '蜀山道士代表', content: '<p>在蜀山道观做了数年道士后，由于我行事乖张，渐渐有了名气，慕名前来拜师的人络绎不绝。我把当年在老酒鬼手里买的《醉仙望月步》复印了许多本并精美装裱，每每有人前（钱）来拜师，我熟练的摸了摸他/她的后脑勺，又故作惊讶的说哎呀徒儿你骨骼惊奇天灵盖闪过一道灵光，是天生的练武奇才，为师一向崇尚无为而治，你拿着这本失传的《真·醉仙望月步》秘籍，下山好生研究去吧。又仗着资历，收受了不少徒弟孝敬我的礼品、学费等。钱包一鼓有些膨胀，顺手给灵儿买了新的包包、洛丽塔裙子和化妆品。又帮婶婶的客栈升级了豪华装修，请了长工帮婶婶分担生活的重担。正当岁月静好怡然自得之时，有个徒弟上山找我，说被山下一个强卖切糕的人给打了，我本想忽悠了事，但为了维持为师的人设，于是假惺惺振臂一呼，众徒上前八抬大轿接我下山找回场子，沿途大弟子摘星子非常灵性，带头高呼："蜀山老仙，法驾人间，神通广大，法力无边！"，众徒纷纷响应，前呼后拥声势浩大宛如天降正义。沿途人山人海观战者不计其数，到了山下，我不屑地撇了一眼卖切糕的小子，预估他体重大概七十多公斤。于是我大喝一声，上来就一个右鞭腿，一个左正蹬！显然我是有备而来。但都没有打实，因为传统功夫点到为止，他已经输了，更何况我还有闪电五连鞭神技傍身，如果我这一拳发力，一拳就把他鼻子打骨折了。没想到这小子突然发难，一拳打在我左眼眶上，我大意了啊，没有闪，当时就流眼泪了，隔了两分钟，我缓了过来。我愤恨地数落他年轻人不讲武德，来骗！来偷袭～我一个29岁的老同志，这好吗？这不好！我劝！年轻人耗子尾汁，好好反思！不要再耍这样的聪明，小聪明啊。大弟子摘星子一看我如此不堪，赶紧跟我划清界限："老贼！我与你誓不两立！"，说吧拔腿就跑。众徒也皆作鸟兽散。为了掩饰尴尬，我赶紧溜上了山，从此人设崩塌，再也不敢下山了，门派也树倒猢狲散。</p>' },
    ] },
  { key: uuid(), name: '资质证书', enabled: true, type: ResumeModuleType.CONTENT, content: '<p>高级降妖师职称、高级考古专家</p>' },
  { key: uuid(), name: '语言能力', enabled: true, type: ResumeModuleType.CONTENT, content: '<p>甲骨文略懂、秦小篆将就、文言文熟练、白话文满级、口水话超级</p>' },
  { key: uuid(), name: '个人作品', enabled: true, type: ResumeModuleType.CONTENT, content: '<p>我综合多年修仙经验，著有呕血之作：《御剑飞行术》、《真·醉仙望月步》、《三清培元术》等</p>' },
  { key: uuid(), name: '兴趣爱好', enabled: true, type: ResumeModuleType.CONTENT, content: '<p>吃饭、睡觉、啃老、摆烂、躺平</p>' },
]
