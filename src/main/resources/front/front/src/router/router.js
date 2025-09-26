import VueRouter from 'vue-router'

//引入组件
import Index from '../pages'
import Home from '../pages/home/home'
import Login from '../pages/login/login'
import Register from '../pages/register/register'
import Center from '../pages/center/center'
import ExamPaper from '../pages/exam/examPaper'
import Exam from '../pages/exam/exam'
import ExamList from '../pages/exam/examList'
import ExamRecord from '../pages/exam/examRecord'
import Storeup from '../pages/storeup/list'
import News from '../pages/news/news-list'
import NewsDetail from '../pages/news/news-detail'
import payList from '../pages/pay'

import yonghuList from '../pages/yonghu/list'
import yonghuDetail from '../pages/yonghu/detail'
import yonghuAdd from '../pages/yonghu/add'
import jiaoshiList from '../pages/jiaoshi/list'
import jiaoshiDetail from '../pages/jiaoshi/detail'
import jiaoshiAdd from '../pages/jiaoshi/add'
import ziliaoleixingList from '../pages/ziliaoleixing/list'
import ziliaoleixingDetail from '../pages/ziliaoleixing/detail'
import ziliaoleixingAdd from '../pages/ziliaoleixing/add'
import xuexiziliaoList from '../pages/xuexiziliao/list'
import xuexiziliaoDetail from '../pages/xuexiziliao/detail'
import xuexiziliaoAdd from '../pages/xuexiziliao/add'
import kaoshixinxiList from '../pages/kaoshixinxi/list'
import kaoshixinxiDetail from '../pages/kaoshixinxi/detail'
import kaoshixinxiAdd from '../pages/kaoshixinxi/add'
import newstypeList from '../pages/newstype/list'
import newstypeDetail from '../pages/newstype/detail'
import newstypeAdd from '../pages/newstype/add'
import aboutusList from '../pages/aboutus/list'
import aboutusDetail from '../pages/aboutus/detail'
import aboutusAdd from '../pages/aboutus/add'
import systemintroList from '../pages/systemintro/list'
import systemintroDetail from '../pages/systemintro/detail'
import systemintroAdd from '../pages/systemintro/add'
import discussxuexiziliaoList from '../pages/discussxuexiziliao/list'
import discussxuexiziliaoDetail from '../pages/discussxuexiziliao/detail'
import discussxuexiziliaoAdd from '../pages/discussxuexiziliao/add'

const originalPush = VueRouter.prototype.push
VueRouter.prototype.push = function push(location) {
  return originalPush.call(this, location).catch(err => err)
}

//配置路由
export default new VueRouter({
  routes: [
    {
      path: '/',
      redirect: '/index/home',
    },
    {
      path: '/index',
      component: Index,
      children: [
        {
          path: 'home',
          component: Home,
        },
        {
          path: 'center',
          component: Center,
        },
        {
          path: 'pay',
          component: payList,
        },
        {
          path: 'examPaper',
          component: ExamPaper,
        },
        {
          path: 'examList',
          component: ExamList,
        },
        {
          path: 'examRecord/:type',
          component: ExamRecord,
        },
        {
          path: 'storeup',
          component: Storeup,
        },
        {
          path: 'news',
          component: News,
        },
        {
          path: 'newsDetail',
          component: NewsDetail,
        },
        {
          path: 'yonghu',
          component: yonghuList,
        },
        {
          path: 'yonghuDetail',
          component: yonghuDetail,
        },
        {
          path: 'yonghuAdd',
          component: yonghuAdd,
        },
        {
          path: 'jiaoshi',
          component: jiaoshiList,
        },
        {
          path: 'jiaoshiDetail',
          component: jiaoshiDetail,
        },
        {
          path: 'jiaoshiAdd',
          component: jiaoshiAdd,
        },
        {
          path: 'ziliaoleixing',
          component: ziliaoleixingList,
        },
        {
          path: 'ziliaoleixingDetail',
          component: ziliaoleixingDetail,
        },
        {
          path: 'ziliaoleixingAdd',
          component: ziliaoleixingAdd,
        },
        {
          path: 'xuexiziliao',
          component: xuexiziliaoList,
        },
        {
          path: 'xuexiziliaoDetail',
          component: xuexiziliaoDetail,
        },
        {
          path: 'xuexiziliaoAdd',
          component: xuexiziliaoAdd,
        },
        {
          path: 'kaoshixinxi',
          component: kaoshixinxiList,
        },
        {
          path: 'kaoshixinxiDetail',
          component: kaoshixinxiDetail,
        },
        {
          path: 'kaoshixinxiAdd',
          component: kaoshixinxiAdd,
        },
        {
          path: 'newstype',
          component: newstypeList,
        },
        {
          path: 'newstypeDetail',
          component: newstypeDetail,
        },
        {
          path: 'newstypeAdd',
          component: newstypeAdd,
        },
        {
          path: 'aboutus',
          component: aboutusList,
        },
        {
          path: 'aboutusDetail',
          component: aboutusDetail,
        },
        {
          path: 'aboutusAdd',
          component: aboutusAdd,
        },
        {
          path: 'systemintro',
          component: systemintroList,
        },
        {
          path: 'systemintroDetail',
          component: systemintroDetail,
        },
        {
          path: 'systemintroAdd',
          component: systemintroAdd,
        },
        {
          path: 'discussxuexiziliao',
          component: discussxuexiziliaoList,
        },
        {
          path: 'discussxuexiziliaoDetail',
          component: discussxuexiziliaoDetail,
        },
        {
          path: 'discussxuexiziliaoAdd',
          component: discussxuexiziliaoAdd,
        },
      ],
    },
    {
      path: '/login',
      component: Login,
    },
    {
      path: '/register',
      component: Register,
    },
    {
      path: '/exam',
      component: Exam,
    },
  ],
})
