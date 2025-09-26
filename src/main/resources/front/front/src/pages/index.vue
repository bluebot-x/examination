<template>
	<div class="main-containers">
		<div class="body-containers">
		<div class="top-container">
			<!-- info -->
			<div class="logo-section">
			  <el-image class="logo-image" src="http://codegen.caihongy.cn/20240120/58d4fa693d4f4c6587c4cf5ed0c320ef.png" fit="cover" />
			  <span class="logo-text">在线考试管理系统</span>
			</div>

			<div v-if="false" class="phone-number">0753-1234567</div>

			<div class="user-section">
				<img v-if="headportrait&&Token" class="user-avatar" :src="headportrait?baseUrl + headportrait:require('@/assets/avator.png')">
				<div v-if="Token" class="username-text">{{username}}</div>
				<div v-if="Token && notAdmin" class="personal-center-link" @click="goMenu('/index/center')">个人中心</div>
				<el-button v-if="!Token" @click="toLogin()" class="login-btn">登录</el-button>
				<el-button v-if="Token" @click="logout" class="logout-btn">退出</el-button>
			</div>
		</div>

			<div class="menu-preview">
			<el-scrollbar wrap-class="scrollbar-wrapper-horizontal">
				<el-menu class="el-menu-horizontal-demo" :default-active="activeMenu" :unique-opened="true" mode="horizontal" :router="true" @select="handleSelect">
					<div class="userinfo" :style='{"width":"84px","padding":"6px 10px 0","display":"none","height":"auto"}'>
					  <el-image :style='{"width":"100%","objectFit":"cover","borderRadius":"20px","display":"block","height":"32px"}' src="http://codegen.caihongy.cn/20201114/7856ba26477849ea828f481fa2773a95.jpg" fit="cover"></el-image>
					  <div :style='{"fontSize":"12px","lineHeight":"1.5","color":"#333","textAlign":"center"}'>nickname</div>
					</div>
					<el-menu-item class="item" v-for="(menu, index) in menuList" :index="menu.url" :key="index" @click.native="goMenu(menu.url)">
						<i class="menu-icon" :class="iconArr[index]"></i>
						<span class="menu-text">{{menu.name}}</span>
					</el-menu-item>
					<el-menu-item class="user" index="/index/center" v-if="Token && notAdmin" @click.native="goMenu('/index/center')">
						<span class="menu-icon icon iconfont icon-shouye-zhihui"></span>
						<span class="menu-text">个人中心</span>
					</el-menu-item>
				</el-menu>
			</el-scrollbar>
			</div>





			<router-view id="scrollView"></router-view>
			
			<div class="bottom-preview" :style='{"width":"100%","height":"auto"}'>
				<div :style='{"minHeight":"100px","width":"100%","padding":"20px","overflow":"hidden","background":"#000","height":"auto"}'><div v-html="bottomContent"></div></div>
			</div>
		</div>
		
	</div>
</template>

<script>
import Vue from 'vue'
import Swiper from "swiper";
import axios from 'axios'

export default {
    data() {
		return {
            activeIndex: '0',
			roleMenus: [{"backMenu":[{"child":[{"allButtons":["新增","查看","修改","删除"],"appFrontIcon":"cuIcon-pay","buttons":["新增","查看","修改","删除"],"menu":"用户","menuJump":"列表","tableName":"yonghu"}],"menu":"用户管理"},{"child":[{"allButtons":["新增","查看","修改","删除"],"appFrontIcon":"cuIcon-vipcard","buttons":["新增","查看","修改","删除"],"menu":"教师","menuJump":"列表","tableName":"jiaoshi"}],"menu":"教师管理"},{"child":[{"allButtons":["新增","查看","修改","删除"],"appFrontIcon":"cuIcon-copy","buttons":["新增","查看","修改","删除"],"menu":"资料类型","menuJump":"列表","tableName":"ziliaoleixing"}],"menu":"资料类型管理"},{"child":[{"allButtons":["新增","查看","修改","删除","查看评论"],"appFrontIcon":"cuIcon-wenzi","buttons":["新增","查看","修改","删除","查看评论"],"menu":"学习资料","menuJump":"列表","tableName":"xuexiziliao"}],"menu":"学习资料管理"},{"child":[{"allButtons":["新增","查看","修改","删除"],"appFrontIcon":"cuIcon-addressbook","buttons":["新增","查看","修改","删除"],"menu":"考试信息","menuJump":"列表","tableName":"kaoshixinxi"}],"menu":"考试信息管理"},{"child":[{"allButtons":["新增","查看","修改","删除","导出","打印"],"appFrontIcon":"cuIcon-rank","buttons":["新增","查看","修改","删除"],"menu":"试题管理","tableName":"examquestion"}],"menu":"试题管理"},{"child":[{"allButtons":["新增","查看","修改","删除","导出","打印"],"appFrontIcon":"cuIcon-addressbook","buttons":["新增","查看","修改","删除"],"menu":"试题库管理","tableName":"examquestionbank"}],"menu":"试题库管理"},{"child":[{"allButtons":["新增","查看","修改","删除","组卷","调查统计"],"appFrontIcon":"cuIcon-copy","buttons":["新增","查看","修改","删除","组卷","调查统计"],"menu":"在线考试管理","tableName":"exampaper"}],"menu":"在线考试管理"},{"child":[{"allButtons":["查看","修改"],"appFrontIcon":"cuIcon-explore","buttons":["查看","修改"],"menu":"系统简介","tableName":"systemintro"},{"allButtons":["新增","查看","修改","删除"],"appFrontIcon":"cuIcon-flashlightopen","buttons":["新增","查看","修改","删除"],"menu":"轮播图管理","tableName":"config"},{"allButtons":["新增","查看","修改","删除"],"appFrontIcon":"cuIcon-news","buttons":["新增","查看","修改","删除"],"menu":"通知公告","tableName":"news"},{"allButtons":["新增","查看","修改","删除"],"appFrontIcon":"cuIcon-news","buttons":["新增","查看","修改","删除"],"menu":"通知公告分类","tableName":"newstype"},{"allButtons":["查看","修改"],"appFrontIcon":"cuIcon-qrcode","buttons":["查看","修改"],"menu":"关于我们","tableName":"aboutus"}],"menu":"系统管理"},{"child":[{"allButtons":["新增","查看","修改","删除","导出","打印","批卷"],"appFrontIcon":"cuIcon-pic","buttons":["查看","批卷"],"menu":"考试记录","tableName":"examrecord"},{"allButtons":["新增","查看","修改","删除"],"appFrontIcon":"cuIcon-explore","buttons":["查看"],"menu":"错题本","tableName":"examfailrecord"}],"menu":"考试管理"}],"frontMenu":[{"child":[{"allButtons":["新增","查看","修改","删除","查看评论"],"appFrontIcon":"cuIcon-pic","buttons":["查看","查看评论"],"menu":"学习资料列表","menuJump":"列表","tableName":"xuexiziliao"}],"menu":"学习资料模块"},{"child":[{"allButtons":["新增","查看","修改","删除"],"appFrontIcon":"cuIcon-similar","buttons":["查看"],"menu":"考试信息列表","menuJump":"列表","tableName":"kaoshixinxi"}],"menu":"考试信息模块"}],"hasBackLogin":"是","hasBackRegister":"否","hasFrontLogin":"否","hasFrontRegister":"否","roleName":"管理员","tableName":"users"},{"backMenu":[],"frontMenu":[{"child":[{"allButtons":["新增","查看","修改","删除","查看评论"],"appFrontIcon":"cuIcon-pic","buttons":["查看","查看评论"],"menu":"学习资料列表","menuJump":"列表","tableName":"xuexiziliao"}],"menu":"学习资料模块"},{"child":[{"allButtons":["新增","查看","修改","删除"],"appFrontIcon":"cuIcon-similar","buttons":["查看"],"menu":"考试信息列表","menuJump":"列表","tableName":"kaoshixinxi"}],"menu":"考试信息模块"}],"hasBackLogin":"否","hasBackRegister":"否","hasFrontLogin":"是","hasFrontRegister":"是","roleName":"用户","tableName":"yonghu"},{"backMenu":[{"child":[{"allButtons":["新增","查看","修改","删除"],"appFrontIcon":"cuIcon-vipcard","buttons":["查看"],"menu":"教师","menuJump":"列表","tableName":"jiaoshi"}],"menu":"教师管理"},{"child":[{"allButtons":["新增","查看","修改","删除"],"appFrontIcon":"cuIcon-copy","buttons":["新增","查看","修改","删除"],"menu":"资料类型","menuJump":"列表","tableName":"ziliaoleixing"}],"menu":"资料类型管理"},{"child":[{"allButtons":["新增","查看","修改","删除","查看评论"],"appFrontIcon":"cuIcon-wenzi","buttons":["新增","查看","修改","删除","查看评论"],"menu":"学习资料","menuJump":"列表","tableName":"xuexiziliao"}],"menu":"学习资料管理"},{"child":[{"allButtons":["新增","查看","修改","删除"],"appFrontIcon":"cuIcon-addressbook","buttons":["查看"],"menu":"考试信息","menuJump":"列表","tableName":"kaoshixinxi"}],"menu":"考试信息管理"},{"child":[{"allButtons":["新增","查看","修改","删除","组卷","调查统计"],"appFrontIcon":"cuIcon-copy","buttons":["新增","查看","修改","删除","组卷"],"menu":"在线考试管理","tableName":"exampaper"}],"menu":"在线考试管理"},{"child":[{"allButtons":["新增","查看","修改","删除","导出","打印"],"appFrontIcon":"cuIcon-rank","buttons":["新增","查看","修改","删除"],"menu":"试题管理","tableName":"examquestion"}],"menu":"试题管理"},{"child":[{"allButtons":["新增","查看","修改","删除","导出","打印"],"appFrontIcon":"cuIcon-addressbook","buttons":["新增","查看","修改","删除"],"menu":"试题库管理","tableName":"examquestionbank"}],"menu":"试题库管理"},{"child":[{"allButtons":["新增","查看","修改","删除"],"appFrontIcon":"cuIcon-news","buttons":["查看"],"menu":"通知公告","tableName":"news"},{"allButtons":["新增","查看","修改","删除"],"appFrontIcon":"cuIcon-news","buttons":["查看"],"menu":"通知公告分类","tableName":"newstype"},{"allButtons":["查看","修改"],"appFrontIcon":"cuIcon-qrcode","buttons":["查看"],"menu":"关于我们","tableName":"aboutus"},{"allButtons":["查看","修改"],"appFrontIcon":"cuIcon-explore","buttons":["查看"],"menu":"系统简介","tableName":"systemintro"}],"menu":"系统管理"},{"child":[{"allButtons":["新增","查看","修改","删除","导出","打印","批卷"],"appFrontIcon":"cuIcon-pic","buttons":["查看","批卷"],"menu":"考试记录","tableName":"examrecord"},{"allButtons":["新增","查看","修改","删除"],"appFrontIcon":"cuIcon-explore","buttons":["查看"],"menu":"错题本","tableName":"examfailrecord"}],"menu":"考试管理"}],"frontMenu":[{"child":[{"allButtons":["新增","查看","修改","删除","查看评论"],"appFrontIcon":"cuIcon-pic","buttons":["查看","查看评论"],"menu":"学习资料列表","menuJump":"列表","tableName":"xuexiziliao"}],"menu":"学习资料模块"},{"child":[{"allButtons":["新增","查看","修改","删除"],"appFrontIcon":"cuIcon-similar","buttons":["查看"],"menu":"考试信息列表","menuJump":"列表","tableName":"kaoshixinxi"}],"menu":"考试信息模块"}],"hasBackLogin":"是","hasBackRegister":"是","hasFrontLogin":"否","hasFrontRegister":"否","roleName":"教师","tableName":"jiaoshi"}],
			baseUrl: '',
			carouselList: [],
			menuList: [],
			form: {
				ask: '',
				userid: localStorage.getItem('frontUserid')
			},
			headportrait: localStorage.getItem('frontHeadportrait')?localStorage.getItem('frontHeadportrait'):'',
			Token: localStorage.getItem('frontToken'),
            username: localStorage.getItem('username'),
            notAdmin: localStorage.getItem('frontSessionTable')!='"users"',
			timer: '',
			iconArr: [
				'el-icon-star-off',
				'el-icon-goods',
				'el-icon-warning',
				'el-icon-question',
				'el-icon-info',
				'el-icon-help',
				'el-icon-picture-outline-round',
				'el-icon-camera-solid',
				'el-icon-video-camera-solid',
				'el-icon-video-camera',
				'el-icon-bell',
				'el-icon-s-cooperation',
				'el-icon-s-order',
				'el-icon-s-platform',
				'el-icon-s-operation',
				'el-icon-s-promotion',
				'el-icon-s-release',
				'el-icon-s-ticket',
				'el-icon-s-management',
				'el-icon-s-open',
				'el-icon-s-shop',
				'el-icon-s-marketing',
				'el-icon-s-flag',
				'el-icon-s-comment',
				'el-icon-s-finance',
				'el-icon-s-claim',
				'el-icon-s-opportunity',
				'el-icon-s-data',
				'el-icon-s-check'
			],
			bottomContent: '',
		}
    },
    created() {
		this.baseUrl = this.$config.baseUrl;
		this.menuList = this.$config.indexNav;
		this.getCarousel();
        if(localStorage.getItem('frontToken') && localStorage.getItem('frontToken')!=null) {
			this.getSession()
        }
    },
    mounted() {
        this.activeIndex = localStorage.getItem('keyPath') || '0';



    },
    computed: {
		activeMenu() {
			const route = this.$route
			const {
				meta,
				path
			} = route
			// if st path, the sidebar will highlight the path you sete
			if (meta.activeMenu) {
				return meta.activeMenu
			}
			return path
		},
    },
    watch: {
        $route(newValue) {
            let that = this
            let url = window.location.href
            let arr = url.split('#')
            for (let x in this.menuList) {
                if (newValue.path == this.menuList[x].url) {
                    this.activeIndex = x
                }
            }
            this.Token = localStorage.getItem('frontToken')
            if(arr[1]!='/index/home'){
            	var element = document.getElementById('scrollView');
            	var distance = element.offsetTop;
            	window.scrollTo( 0, distance )
            }else{
            	window.scrollTo( 0, 0 )
            }
        },
		headportrait(){
			this.$forceUpdate()
		},
    },
    methods: {

		async getSession() {
			await this.$http.get(`${localStorage.getItem('UserTableName')}/session`, {emulateJSON: true}).then(async res => {
				if (res.data.code == 0) {
					localStorage.setItem('sessionForm',JSON.stringify(res.data.data))
					localStorage.setItem('frontUserid', res.data.data.id);
					if(res.data.data.vip) {
						localStorage.setItem('vip', res.data.data.vip);
					}
					if(res.data.data.touxiang) {
						this.headportrait = res.data.data.touxiang
						localStorage.setItem('frontHeadportrait', res.data.data.touxiang);
					} else if(res.data.data.headportrait) {
						this.headportrait = res.data.data.headportrait
						localStorage.setItem('frontHeadportrait', res.data.data.headportrait);
					}
				}
			});
		},
        handleSelect(keyPath) {
            if (keyPath) {
                localStorage.setItem('keyPath', keyPath)
            }
        },
		toLogin() {
		  this.$router.push('/login');
		},
        logout() {
            localStorage.clear();
            Vue.http.headers.common['Token'] = "";
            this.$router.push('/login');
            this.activeIndex = '0'
            localStorage.setItem('keyPath', this.activeIndex)
            this.Token = ''
            this.$forceUpdate()
            this.$message({
                message: '登出成功',
                type: 'success',
                duration: 1000,
            });
        },
		getCarousel() {
			this.$http.get('config/list', {params: { page: 1, limit: 3 }}).then(res => {
				if (res.data.code == 0) {
					this.carouselList = res.data.data.list;
				}
			});
		},
		// 轮播图跳转
		carouselClick(url) {
			if (url) {
				if (url.indexOf('https') != -1) {
					window.open(url)
				} else {
					this.$router.push(url)
				}
			}
		},
		goBackend() {
			localStorage.setItem('Token', localStorage.getItem('frontToken'));
			localStorage.setItem('role', localStorage.getItem('frontRole'));
			localStorage.setItem('sessionTable', localStorage.getItem('frontSessionTable'));
			localStorage.setItem('headportrait', localStorage.getItem('frontHeadportrait'));
			localStorage.setItem('userid', localStorage.getItem('frontUserid'));
			window.open(`${this.$config.baseUrl}admin/dist/index.html`, "_blank");
		},
		goMenu(path) {
            this.$router.push(path);
		},
    }
}
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
	// 基础布局样式
	.body-containers {
		min-height: 100vh;
		padding: 104px 0 0;
		margin: 0;
		position: relative;
		background: #F7F5F7;
	}

	.top-container {
		box-shadow: 0px 4px 10px 0px rgba(0,0,0,0.3);
		padding: 0 15px;
		align-items: center;
		display: flex;
		justify-content: space-between;
		overflow: hidden;
		top: 0;
		left: 0;
		background: #ffffff;
		width: 100%;
		position: fixed;
		height: 60px;
		z-index: 1002;
	}

	.logo-section {
		align-items: center;
		display: flex;
		height: 60px;
		flex: 1;
	}

	.logo-image {
		width: 40px;
		object-fit: cover;
		border-radius: 0;
		height: 30px;
	}

	.logo-text {
		padding: 0 0 0 8px;
		line-height: 1.2;
		font-size: 16px;
		color: #4261A6;
		font-weight: bold;
	}

	.phone-number {
		color: #666;
		margin: 0 10px;
		font-size: 14px;
	}

	.user-section {
		align-items: center;
		display: flex;
		height: 60px;
	}

	.user-avatar {
		width: 32px;
		margin: 0 8px;
		border-radius: 50%;
		height: 32px;
	}

	.username-text {
		font-size: 14px;
		color: #3554A4;
		max-width: 80px;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.personal-center-link {
		font-size: 12px;
		color: #3554A4;
		cursor: pointer;
		margin: 0 0 0 8px;
	}

	.login-btn, .logout-btn {
		border: none;
		padding: 0 8px;
		color: #3554A4;
		border-radius: 4px;
		background: none;
		font-size: 14px;
		height: 32px;
	}

	.menu-preview {
		padding: 0 10px;
		border-color: #efefef;
		top: 60px;
		left: 0;
		background: #ffffff;
		border-width: 0;
		width: 100%;
		position: fixed;
		border-style: solid;
		height: auto;
		z-index: 1004;

		.el-menu-horizontal-demo {
			border: 0;
			padding: 8px 0;
			list-style: none;
			margin: 0;
			background: #FFF;
			display: flex;
			position: relative;
			justify-content: flex-start;
			height: 44px;
		}
	}

	.menu-icon {
		margin: 0 3px 0 0;
		color: inherit;
		width: 12px;
		line-height: 44px;
		font-size: 12px;
		height: 44px;
	}

	.menu-text {
		line-height: 44px;
		font-size: 13px;
		color: inherit;
		height: 44px;
		white-space: nowrap;
	}

	.menu-preview {
	  .el-scrollbar {
	    height: 100%;

	    & ::v-deep .scrollbar-wrapper-vertical {
	      overflow-x: hidden;
	    }

	    & ::v-deep .scrollbar-wrapper-horizontal {
	      overflow-y: hidden;

	      .el-scrollbar__view {
	        white-space: nowrap;
	      }
	    }
	  }
	}


	.menu-preview .el-menu-horizontal-demo .el-menu-item.home {
				cursor: pointer;
				border: 0;
				padding: 0 5px 0 20px;
				color: #000;
				white-space: nowrap;
				display: flex;
				font-size: 18px;
				line-height: 36px;
				background: none;
				align-items: center;
				position: relative;
				list-style: none;
				height: 36px;
			}

	.menu-preview .el-menu-horizontal-demo .el-menu-item.home:hover {
				color: #FE6917;
				background: none;
			}

	.menu-preview .el-menu-horizontal-demo .el-menu-item.home.is-active {
				color: #FE6917;
				background: none;
				font-weight: bold;
			}

	.menu-preview .el-menu-horizontal-demo .el-menu-item.user {
				cursor: pointer;
				border: 0;
				padding: 0 20px;
				color: #333;
				white-space: nowrap;
				display: none;
				font-size: 14px;
				line-height: 56px;
				background: #fff;
				align-items: center;
				position: relative;
				list-style: none;
				height: 56px;
			}

	.menu-preview .el-menu-horizontal-demo .el-menu-item.user:hover {
				color: #fff;
				background: red;
			}

	.menu-preview .el-menu-horizontal-demo .el-menu-item.user.is-active {
				color: #fff;
				background: blue;
			}

	.menu-preview .el-menu-horizontal-demo .el-menu-item.service {
				cursor: pointer;
				border: 0;
				padding: 0 20px;
				color: #333;
				white-space: nowrap;
				display: none;
				font-size: 14px;
				line-height: 56px;
				background: #fff;
				align-items: center;
				position: relative;
				list-style: none;
				height: 56px;
			}

	.menu-preview .el-menu-horizontal-demo .el-menu-item.service:hover {
				color: #fff;
				background: red;
			}

	.menu-preview .el-menu-horizontal-demo .el-menu-item.service.is-active {
				color: #fff;
				background: blue;
			}

	.menu-preview .el-menu-horizontal-demo .el-menu-item.shop {
				cursor: pointer;
				border: 1px solid #000;
				padding: 0 5px;
				color: #000;
				white-space: nowrap;
				display: flex;
				font-size: 18px;
				line-height: 36px;
				background: none;
				border-width: 0 0 0 2px;
				align-items: center;
				position: relative;
				list-style: none;
				height: 36px;
			}

	.menu-preview .el-menu-horizontal-demo .el-menu-item.shop:hover {
				color: #FE6917;
				background: none;
				font-weight: bold;
				border-color: #FE6917;
			}

	.menu-preview .el-menu-horizontal-demo .el-menu-item.shop.is-active {
				color: #FE6917;
				background: none;
				font-weight: bold;
				border-color: #FE6917;
			}

	.menu-preview .el-menu-horizontal-demo .el-menu-item.back {
				cursor: pointer;
				border: 1px solid #000;
				padding: 0 5px;
				color: #000;
				white-space: nowrap;
				display: flex;
				font-size: 18px;
				line-height: 36px;
				background: none;
				border-width: 0 0 0 2px;
				align-items: center;
				position: relative;
				list-style: none;
				height: 36px;
			}

	.menu-preview .el-menu-horizontal-demo .el-menu-item.back:hover {
				color: #FE6917;
				background: none;
				font-weight: bold;
				border-color: #FE6917;
			}

	.menu-preview .el-menu-horizontal-demo .el-menu-item.back.is-active {
				color: #FE6917;
				background: none;
				font-weight: bold;
				border-color: #FE6917;
			}

	.menu-preview .el-menu-horizontal-demo .el-menu-item.item {
				cursor: pointer;
				border: 1px solid #000;
				padding: 0 5px;
				color: #000;
				white-space: nowrap;
				display: flex;
				font-size: 18px;
				line-height: 1;
				background: none;
				border-width: 0 0 0 2px;
				align-items: center;
				position: relative;
				list-style: none;
				height: 36px;
			}

	.menu-preview .el-menu-horizontal-demo .el-menu-item.item:hover {
				color: #FE6917;
				background: none;
				font-weight: bold;
				border-color: #FE6917;
			}

	.menu-preview .el-menu-horizontal-demo .el-menu-item.item.is-active {
				color: #FE6917;
				background: none;
				font-weight: bold;
				border-color: #FE6917;
			}

	.banner-preview {
	  .el-carousel ::v-deep .el-carousel__indicator button {
	    width: 0;
	    height: 0;
	    display: none;
	  }
	}

	.banner-preview .el-carousel ::v-deep .el-carousel__container .el-carousel__arrow--left {
		width: 36px;
		font-size: 12px;
		height: 36px;
	}

	.banner-preview .el-carousel ::v-deep .el-carousel__container .el-carousel__arrow--left:hover {
		background: red;
	}

	.banner-preview .el-carousel ::v-deep .el-carousel__container .el-carousel__arrow--right {
		width: 36px;
		font-size: 12px;
		height: 36px;
	}

	.banner-preview .el-carousel ::v-deep .el-carousel__container .el-carousel__arrow--right:hover {
		background: red;
	}

	.banner-preview .el-carousel ::v-deep .el-carousel__indicators {
		padding: 0;
		margin: 0;
		z-index: 2;
		position: absolute;
		list-style: none;
	}

	.banner-preview .el-carousel ::v-deep .el-carousel__indicators li {
		padding: 0;
		margin: 0 4px;
		background: #3554A4;
		display: inline-block;
		width: 12px;
		opacity: 0.8;
		transition: 0.3s;
		height: 12px;
	}

	.banner-preview .el-carousel ::v-deep .el-carousel__indicators li:hover {
		padding: 0;
		margin: 0 4px;
		background: #FE6917;
		display: inline-block;
		width: 24px;
		opacity: 0.7;
		height: 12px;
	}

	.banner-preview .el-carousel ::v-deep .el-carousel__indicators li.is-active {
		padding: 0;
		margin: 0 4px;
		background: #FE6917;
		display: inline-block;
		width: 24px;
		opacity: 1;
		height: 12px;
	}

    .chat-content {
        padding-bottom: 20px;
        width: 100%;
        margin-bottom: 10px;
        max-height: 300px;
        height: 300px;
        overflow-y: scroll;
        border: 1px solid #eeeeee;
        background: #fff;

        .left-content {
            float: left;
            margin-bottom: 10px;
            padding: 10px;
            max-width: 80%;
        }

        .right-content {
            float: right;
            margin-bottom: 10px;
            padding: 10px;
            max-width: 80%;
        }
    }

    .clear-float {
        clear: both;
    }

	// -------- search --------
	.main-containers .search .select ::v-deep .el-input__inner {
				border: 0;
				border-radius: 4px;
				padding: 0 30px 0 10px;
				box-shadow: 0 0 6px rgba(64, 158, 255, .3);
				outline: none;
				color: rgba(64, 158, 255, 1);
				width: 180px;
				font-size: 14px;
				height: 44px;
			}

	.main-containers .search .input ::v-deep .el-input__inner {
				border: 0;
				border-radius: 4px;
				padding: 0 10px;
				box-shadow: 0 0 6px rgba(64, 158, 255, .3);
				outline: none;
				color: rgba(64, 158, 255, 1);
				width: 180px;
				font-size: 14px;
				height: 44px;
			}
	// -------- search --------

	.main-containers .btn-service {
				border: 0;
				padding: 0;
				margin: 0 10px;
				color: #3554A4;
				background: none;
				width: auto;
				font-size: 16px;
				line-height: 90px;
				height: 90px;
				order: 4;
			}

	.main-containers .btn-service:hover {
				opacity: 0.8;
			}

	.main-containers .btn-shop {
				border: 0;
				padding: 0;
				margin: 0 10px;
				color: #3554A4;
				background: none;
				display: none;
				width: auto;
				font-size: 16px;
				line-height: 90px;
				height: 90px;
			}

	.main-containers .btn-shop:hover {
				opacity: 0.8;
			}

	// 移动端H5适配 - 优化版
	@media (max-width: 768px) {
		.body-containers {
			padding: 110px 0 0 !important;
			min-height: calc(100vh - 110px) !important;
		}

		.top-container {
			height: 50px !important;
			padding: 0 4vw !important;
			box-shadow: 0px 2px 8px 0px rgba(0,0,0,0.2) !important;
		}

		.logo-section {
			height: 50px !important;
			flex: 1 !important;
		}

		.logo-image {
			width: 32px !important;
			height: 24px !important;
		}

		.logo-text {
			font-size: 14px !important;
			padding: 0 0 0 6px !important;
			font-weight: 600 !important;
		}

		.user-section {
			height: 50px !important;
			gap: 4px;
		}

		.user-avatar {
			width: 28px !important;
			height: 28px !important;
			margin: 0 4px !important;
		}

		.username-text {
			font-size: 12px !important;
			max-width: 50px !important;
			font-weight: 500;
		}

		.personal-center-link {
			font-size: 10px !important;
			margin: 0 0 0 4px !important;
		}

		.login-btn, .logout-btn {
			font-size: 12px !important;
			height: 32px !important;
			padding: 0 8px !important;
			min-width: 44px !important;
		}

		.menu-preview {
			top: 50px !important;
			padding: 0 2vw !important;
			box-shadow: 0px 2px 4px 0px rgba(0,0,0,0.1) !important;
			height: 60px !important;

			.el-menu-horizontal-demo {
				height: 60px !important;
				padding: 8px 0 !important;
			}

			// 添加滚动指示器
			&::after {
				content: '';
				position: absolute;
				right: 0;
				top: 50%;
				transform: translateY(-50%);
				width: 20px;
				height: 30px;
				background: linear-gradient(to right, transparent, rgba(255,255,255,0.8));
				pointer-events: none;
				z-index: 1;
			}
		}

		.menu-icon {
			font-size: 14px !important;
			width: 14px !important;
			height: 60px !important;
			line-height: 60px !important;
			margin: 0 4px 0 0 !important;
		}

		.menu-text {
			font-size: 13px !important;
			height: 60px !important;
			line-height: 60px !important;
			font-weight: 500 !important;
		}

		.menu-preview .el-menu-horizontal-demo .el-menu-item.item {
			padding: 0 12px !important;
			font-size: 13px !important;
			height: 44px !important;
			min-width: 80px !important;
			border-radius: 6px !important;
			margin: 8px 4px !important;
			transition: all 0.2s ease !important;
			background: rgba(255,255,255,0.9) !important;
			border: 1px solid #e0e0e0 !important;

			&:hover, &:active {
				background: #f0f7ff !important;
				border-color: #409eff !important;
				transform: scale(1.02) !important;
			}

			&.is-active {
				background: #409eff !important;
				color: white !important;
				border-color: #409eff !important;

				.menu-icon, .menu-text {
					color: white !important;
				}
			}
		}

		.menu-preview .el-menu-horizontal-demo .el-menu-item.user {
			padding: 0 12px !important;
			font-size: 13px !important;
			height: 44px !important;
			min-width: 80px !important;
			margin: 8px 4px !important;
			border-radius: 6px !important;
			background: rgba(255,255,255,0.9) !important;
			border: 1px solid #e0e0e0 !important;

			.menu-icon, .menu-text {
				font-size: 13px !important;
				height: 44px !important;
				line-height: 44px !important;
				font-weight: 500 !important;
			}

			&:hover, &:active {
				background: #f0f7ff !important;
				border-color: #409eff !important;
				transform: scale(1.02) !important;
			}

			&.is-active {
				background: #409eff !important;
				color: white !important;
				border-color: #409eff !important;

				.menu-icon, .menu-text {
					color: white !important;
				}
			}
		}

		// 内容区域适配
		#scrollView {
			padding: 10px 2vw !important;
			min-height: calc(100vh - 154px) !important;
		}

		// 底部区域适配
		.bottom-preview {
			margin-top: 40px !important;

			> div {
				min-height: 80px !important;
				padding: 15px !important;
				font-size: 12px !important;
				line-height: 1.6 !important;
			}
		}
	}

	@media (max-width: 480px) {
		.body-containers {
			padding: 98px 0 0 !important;
		}

		.top-container {
			padding: 0 3vw !important;
		}

		.logo-text {
			display: none !important;
		}

		.username-text {
			max-width: 40px !important;
		}

		.personal-center-link {
			font-size: 10px !important;
			margin: 0 0 0 4px !important;
		}

		.menu-preview {
			padding: 0 1vw !important;
			height: 54px !important;

			.el-menu-horizontal-demo {
				height: 54px !important;
				padding: 5px 0 !important;
				justify-content: flex-start !important;
				overflow-x: auto !important;
				scrollbar-width: none !important;
				-ms-overflow-style: none !important;

				&::-webkit-scrollbar {
					display: none !important;
				}
			}

			// 强化滚动指示器
			&::after {
				width: 25px !important;
				height: 35px !important;
				background: linear-gradient(to right, transparent, rgba(255,255,255,0.9)) !important;
			}
		}

		.menu-preview .el-menu-horizontal-demo .el-menu-item.item {
			padding: 0 8px !important;
			min-width: 70px !important;
			max-width: 85px !important;
			font-size: 11px !important;
			flex-shrink: 0 !important;
			height: 40px !important;
			margin: 2px 2px !important;
			border-radius: 20px !important;

			&:hover, &:active {
				transform: scale(1.05) !important;
			}
		}

		.menu-text {
			font-size: 10px !important;
			height: 40px !important;
			line-height: 40px !important;
			white-space: nowrap !important;
			overflow: hidden !important;
			text-overflow: ellipsis !important;
		}

		.menu-icon {
			font-size: 10px !important;
			width: 10px !important;
			height: 40px !important;
			line-height: 40px !important;
			margin: 0 2px 0 0 !important;
		}

		#scrollView {
			padding: 8px 3vw !important;
		}
	}

	// 超小屏适配
	@media (max-width: 360px) {
		.top-container {
			padding: 0 2vw !important;
		}

		.user-section {
			.login-btn, .logout-btn {
				font-size: 11px !important;
				padding: 0 6px !important;
				min-width: 40px !important;
			}
		}

		.menu-preview .el-menu-horizontal-demo .el-menu-item.item {
			padding: 0 3px !important;
			min-width: 50px !important;
		}
	}

</style>
