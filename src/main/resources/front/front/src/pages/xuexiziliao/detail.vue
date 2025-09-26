<template>
<div>
	<!-- 返回按钮保留背景容器 -->
	<div :style='{"padding":"20px 20px 20px 15%","margin":"10px auto 0","borderRadius":"27px","background":"url(http://codegen.caihongy.cn/20240120/d40775f482fb4eaa8a715212bf1ab10f.png)","width":"100%","backgroundSize":"cover","backgroundPosition":"center","backgroundRepeat":"no-repeat"}'>
		<el-button
			:style='{
				"border":"0",
				"cursor":"pointer",
				"padding":"0 10px",
				"margin":"0 auto 10px",
				"outline":"none",
				"color":"#fff",
				"borderRadius":"10px",
				"background":"#FE6917",
				"width":"100px",
				"lineHeight":"40px",
				"fontSize":"14px",
				"height":"40px"
			}'
			type="warning"
			size="mini"
			@click="backClick"
			class="el-icon-back">返回</el-button>
	</div>

	<div class="detail-preview" :style='{"padding":"30px 22px","margin":"10px auto","flexWrap":"wrap","background":"#fff","display":"flex","width":"60%","position":"relative"}'>
		<div class="attr" :style='{"minHeight":"75px","padding":"0","background":"none","display":"flex","width":"55%","position":"relative","order":"2"}'>

			<div class="info" :style='{"padding":"10px","margin":"0 0 0 0","background":"#fff","flex":"1"}'>
				<div class="item" :style='{"padding":"10px","margin":"0 0 10px 0","alignItems":"center","background":"none","justifyContent":"space-between","display":"flex"}'>
					<div :style='{"color":"#000","fontSize":"18px","fontWeight":"bold"}'>
                    {{detail.ziliaomingcheng}}
                    </div>
					<div @click="storeup(1)" v-show="!isStoreup" :style='{"borderRadius":"20px","padding":"20px","background":"#FE6917"}'><i v-if="true" :style='{"color":"#fff","fontSize":"14px"}' class="el-icon-star-off"></i><span :style='{"color":"#fff","fontSize":"14px"}'>点我收藏({{detail.storeupnum}})</span></div>
					<div @click="storeup(-1)" v-show="isStoreup" :style='{"borderRadius":"20px","padding":"20px","background":"#FE6917"}'><i v-if="true" :style='{"color":"#fff","fontSize":"14px"}' class="el-icon-star-on"></i><span :style='{"color":"#fff","fontSize":"14px"}'>取消收藏({{detail.storeupnum}})</span></div>
				</div>
				<div class="item" :style='{"padding":"10px","margin":"0 0 10px 0","background":"#fff","justifyContent":"spaceBetween","display":"flex"}'>
					<div class="lable" :style='{"width":"102px","padding":"0 10px","fontSize":"14px","lineHeight":"24px","color":"#9e9e9e","textAlign":"right"}'>资料类型</div>
					<div  :style='{"padding":"0 10px","fontSize":"14px","lineHeight":"24px","color":"#3B2626","flex":"1"}'>{{detail.ziliaoleixing}}</div>
				</div>
				<div class="item" :style='{"padding":"10px","margin":"0 0 10px 0","background":"#fff","justifyContent":"spaceBetween","display":"flex"}'>
					<div class="lable" :style='{"width":"102px","padding":"0 10px","fontSize":"14px","lineHeight":"24px","color":"#9e9e9e","textAlign":"right"}'>简介</div>
					<div  :style='{"padding":"0 10px","fontSize":"14px","lineHeight":"24px","color":"#3B2626","flex":"1"}'>{{detail.jianjie}}</div>
				</div>
				<div class="item" :style='{"padding":"10px","margin":"0 0 10px 0","background":"#fff","justifyContent":"spaceBetween","display":"flex"}'>
					<div class="lable" :style='{"width":"102px","padding":"0 10px","fontSize":"14px","lineHeight":"24px","color":"#9e9e9e","textAlign":"right"}'>上传时间</div>
					<div  :style='{"padding":"0 10px","fontSize":"14px","lineHeight":"24px","color":"#3B2626","flex":"1"}'>{{detail.shangchuanshijian}}</div>
				</div>
				<div class="item" :style='{"padding":"10px","margin":"0 0 10px 0","background":"#fff","justifyContent":"spaceBetween","display":"flex"}'>
					<div class="lable" :style='{"width":"102px","padding":"0 10px","fontSize":"14px","lineHeight":"24px","color":"#9e9e9e","textAlign":"right"}'>教师账号</div>
					<div  :style='{"padding":"0 10px","fontSize":"14px","lineHeight":"24px","color":"#3B2626","flex":"1"}'>{{detail.jiaoshizhanghao}}</div>
				</div>
				<div class="item" :style='{"padding":"10px","margin":"0 0 10px 0","background":"#fff","justifyContent":"spaceBetween","display":"flex"}'>
					<div class="lable" :style='{"width":"102px","padding":"0 10px","fontSize":"14px","lineHeight":"24px","color":"#9e9e9e","textAlign":"right"}'>教师姓名</div>
					<div  :style='{"padding":"0 10px","fontSize":"14px","lineHeight":"24px","color":"#3B2626","flex":"1"}'>{{detail.jiaoshixingming}}</div>
				</div>
				<div class="item" :style='{"padding":"10px","margin":"0 0 10px 0","background":"#fff","justifyContent":"spaceBetween","display":"flex"}'>
					<div class="lable" :style='{"width":"102px","padding":"0 10px","fontSize":"14px","lineHeight":"24px","color":"#9e9e9e","textAlign":"right"}'>点击次数</div>
					<div  :style='{"padding":"0 10px","fontSize":"14px","lineHeight":"24px","color":"#3B2626","flex":"1"}'>{{detail.clicknum}}</div>
				</div>
				<div class="item" :style='{"padding":"10px","margin":"0 0 10px 0","background":"#fff","justifyContent":"spaceBetween","display":"flex"}'>
					<div class="lable" :style='{"width":"102px","padding":"0 10px","fontSize":"14px","lineHeight":"24px","color":"#9e9e9e","textAlign":"right"}'>资料下载</div>
					<el-button :style='{"padding":"0px 10px","margin":"0px","color":"#fff","borderRadius":"15px","textAlign":"center","background":"#FE6917","width":"140px","lineHeight":"40px","fontSize":"14px","textDecoration":"none","height":"40px"}' @click="download(detail.ziliaoxiazai)">点击下载</el-button>
				</div>
				<div class="btn" :style='{"padding":"10px 0","flexWrap":"wrap","display":"flex"}'>
					<el-button :style='{"border":"0","cursor":"pointer","padding":"0 10px","margin":"0 auto 10px","outline":"none","color":"#fff","borderRadius":"10px","background":"#3554A4","width":"40%","lineHeight":"40px","fontSize":"14px","height":"40px"}' v-if="btnAuth('xuexiziliao','修改')" @click="editClick">修改</el-button>
					<el-button :style='{"border":"0","cursor":"pointer","padding":"0 10px","margin":"0 auto 10px","outline":"none","color":"#000","borderRadius":"10px","background":"#FFC174","width":"40%","lineHeight":"40px","fontSize":"14px","height":"40px"}' v-if="btnAuth('xuexiziliao','删除')" @click="delClick">删除</el-button>
					<!-- hasChat 无 -->
				</div>
			</div>
		</div>
		
			<el-carousel v-if="detailBanner.length" :style='{"width":"45%","padding":"0","margin":"0","height":"400px","order":"1","position":"relative"}' trigger="click" indicator-position="inside" arrow="always" type="default" direction="horizontal" height="400px" :autoplay="false" :interval="3000" :loop="true">
				<el-carousel-item :style='{"borderRadius":"10px","width":"100%","height":"100%"}' v-for="item in detailBanner" :key="item.id">
					<img :style='{"objectFit":"contain","width":"100%","height":"100%","background":"#f5f5f5"}' :preview-src-list="[item]" v-if="item.substr(0,4)=='http'" :src="item" class="image">
					<img :style='{"objectFit":"contain","width":"100%","height":"100%","background":"#f5f5f5"}' :preview-src-list="[baseUrl + item]" v-else :src="baseUrl + item" class="image">
				</el-carousel-item>
			</el-carousel>


		

		
		<el-tabs class="detail" :style='{"border":"0","width":"100%","boxShadow":"none","background":"#F7F5F7","order":"4"}' v-model="activeName" type="border-card">
														<el-tab-pane label="资料内容" name="first">
				<div v-html="detail.ziliaoneirong"></div>
			</el-tab-pane>
																<el-tab-pane label="评论" name="second">
				<el-form class="add comment" :style='{"boxShadow":"none","padding":"15px","margin":"0 0 20px"}' :model="form" :rules="rules" ref="form">
					<el-form-item class="item" :style='{"width":"100%","display":"flex","height":"auto"}' label="评论" prop="content">
						<editor
						    :style='{"border":"0","boxShadow":"none","outline":"none","color":"#333","borderRadius":"4px","background":"#fff","width":"100%","lineHeight":"32px","fontSize":"14px"}'
						    v-model="form.content" 
						    class="editor" 
						    action="file/upload">
						</editor>
					</el-form-item>
					<el-form-item class="btn" :style='{"width":"100%","padding":"0 0 0 80px","margin":"10px 0 0","height":"auto"}'>
						<el-button :style='{"border":"0","cursor":"pointer","padding":"0","margin":"0 20px 0 0","outline":"none","color":"rgba(255, 255, 255, 1)","borderRadius":"4px","background":"#FE6917","width":"128px","lineHeight":"40px","fontSize":"14px","height":"40px"}' type="primary" @click="submitForm('form')">立即提交</el-button>
						<el-button :style='{"border":"0","cursor":"pointer","padding":"0","margin":"0 20px 0 0","outline":"none","color":"rgba(255, 255, 255, 1)","borderRadius":"4px","background":"#9E9E9E","width":"128px","lineHeight":"40px","fontSize":"14px","height":"40px"}' @click="resetForm('form')">重置</el-button>
					</el-form-item>
				</el-form>
				
				<div v-if="infoList.length" :style='{"boxShadow":"none","padding":"0"}' class="comment">
					<div :style='{"padding":"15px","margin":"0 0 20px","borderColor":"#999","alignItems":"center","borderWidth":"0","background":"#fff","width":"100%","borderStyle":"solid","height":"auto"}' v-for="item in infoList" :key="item.id" @mouseenter="discussEnter(item.id)"
						@mouseleave="discussLeave">
						<div class="user" :style='{"width":"100%","alignItems":"center","display":"flex","height":"auto"}'>
							<el-image v-if="item.avatarurl" :style='{"width":"40px","margin":"0 10px 0 0","borderRadius":"100%","objectFit":"cover","height":"40px"}' :size="50" :src="baseUrl + item.avatarurl"></el-image>
							<el-image v-if="!item.avatarurl" :style='{"width":"40px","margin":"0 10px 0 0","borderRadius":"100%","objectFit":"cover","height":"40px"}' :size="50" :src="require('@/assets/touxiang.png')"></el-image>
							<div :style='{"color":"#333","fontSize":"16px"}' class="name">{{item.nickname}}</div>
						</div>
						<div :style='{"padding":"8px","boxShadow":"none","margin":"10px 0px 0px","color":"#333","borderRadius":"4px","background":"none","wordWrap":"break-word","lineHeight":"30px","fontSize":"14px"}' class="content-block-ask">
							<div v-html="item.content"></div>
							<div class="btn" :style='{"width":"100%","margin":"8px 0 0 0","alignItems":"center","justifyContent":"flex-end","display":"flex","height":"30px"}'>
							  <!-- <el-button :style='{"border":"0","cursor":"pointer","padding":"0 20px","margin":"0 10px","outline":"none","color":"rgba(255, 255, 255, 1)","borderRadius":"30px","background":"#FE6917","width":"auto","lineHeight":"30px","fontSize":"14px","height":"30px"}'>回复</el-button> -->
							  <el-button v-if="showIndex==item.id&&userid==item.userid" @click="discussDel(item.id)" :style='{"border":"0","cursor":"pointer","padding":"0 20px","margin":"0 10px","outline":"none","color":"rgba(255, 255, 255, 1)","borderRadius":"30px","background":"#9E9E9E","width":"auto","lineHeight":"30px","fontSize":"14px","height":"30px"}'>删除</el-button>
							</div>
						</div>
						<div :style='{"padding":"8px","boxShadow":"none","margin":"10px 0px 0px","color":"#333","borderRadius":"4px","background":"none","wordWrap":"break-word","lineHeight":"30px","fontSize":"14px"}' class="content-block-reply" v-if="item.reply">
							回复：<span v-html="item.reply"></span>
						</div>
					</div>
				</div>
				
				<el-pagination
				  background
				  id="pagination" class="pagination"
				  :pager-count="7"
				  :page-size="pageSize"
				  :page-sizes="pageSizes"
				  prev-text="<"
				  next-text=">"
				  :hide-on-single-page="false"
				  :layout='["prev","pager","next"].join()'
				  :total="total"
				  :style='{"padding":"0","margin":"10px auto","whiteSpace":"nowrap","color":"#333","textAlign":"center","width":"100%","fontWeight":"500"}'
				  @current-change="curChange"
				  @prev-click="prevClick"
				  @next-click="nextClick"
				></el-pagination>
			</el-tab-pane>
		</el-tabs>
	</div>
	<div class="share_view" :style='{"boxShadow":"0 1px 6px rgba(53, 84, 164, .3)","borderRadius":"0 10px 10px 0","left":"0","bottom":"20%","background":"#fff","position":"fixed","zIndex":"11"}'>
	</div>
</div>
</template>

<script>
  import CountDown from '@/components/CountDown';
  import axios from 'axios'
  import Swiper from "swiper";
  
  export default {
    //数据集合
    data() {
      return {
        tablename: 'xuexiziliao',
        baseUrl: '',
        breadcrumbItem: [
          {
            name: '学习资料'
          }
        ],
        title: '',
        detailBanner: [],
		id: 0,
        detail: {},
        activeName: 'second',
		userid: localStorage.getItem('frontUserid'),
        form: {
          content: '',
          userid: localStorage.getItem('frontUserid'),
          nickname: localStorage.getItem('username'),
          avatarurl: '',
        },
		showIndex: -1,
        infoList: [],
        rules: {
          content: [
            { required: true, message: '请输入内容', trigger: 'blur' }
          ],
        },
        total: 1,
        pageSize: 5,
		pageSizes: [10,20,30,50],
        totalPage: 1,
        storeupParams: {
          name: '',
          picture: '',
          refid: 0,
          tablename: 'xuexiziliao',
          userid: localStorage.getItem('frontUserid')
        },
        isStoreup: false,
        storeupInfo: {},
        buynumber: 1,
		centerType: false,
		shareUrl: location.href,
      }
    },
    created() {
		if(this.$route.query.centerType) {
			this.centerType = true
		}
		
        this.init();
    },
	mounted() {
	},
    //方法集合
    methods: {
        init() {
		  this.id = this.$route.query.id
          this.baseUrl = this.$config.baseUrl;
          this.$http.get(this.tablename + '/detail/'  + this.id, {}).then(res => {
            if (res.data.code == 0) {
              this.detail = res.data.data;
              this.title = this.detail.ziliaomingcheng;
              this.detailBanner = this.detail.fengmian ? this.detail.fengmian.split(",") : [];
              this.$forceUpdate();

			  this.getDiscussList(1);
				if(localStorage.getItem('frontToken')){
					this.getStoreupStatus();
				}

            }
          });
        },
      storeup(type) {
        if (type == 1 && !this.isStoreup) {
          this.storeupParams.name = this.title;
          this.storeupParams.picture = this.detailBanner[0];
          this.storeupParams.refid = this.detail.id;
          this.storeupParams.type = type;
          this.$http.post('storeup/add', this.storeupParams).then(res => {
            if (res.data.code == 0) {
              this.isStoreup = true;
			  this.detail.storeupnum++
			  this.$http.post('xuexiziliao/update', this.detail).then(res => {});
              this.$message({
                type: 'success',
                message: '收藏成功!',
                duration: 1500,
              });
            }
          });
        }
        if (type == -1 && this.isStoreup) {
          this.$http.get('storeup/list', {params: {page: 1, limit: 1, type: 1, refid: this.detail.id, tablename: 'xuexiziliao', userid: localStorage.getItem('frontUserid')}}).then(res => {
            if (res.data.code == 0 && res.data.data.list.length > 0) {
              this.isStoreup = true;
              this.storeupInfo = res.data.data.list[0];
              let delIds = new Array();
              delIds.push(this.storeupInfo.id);
              this.$http.post('storeup/delete', delIds).then(res => {
                if (res.data.code == 0) {
                  this.isStoreup = false;
				  this.detail.storeupnum--
				  this.$http.post('xuexiziliao/update', this.detail).then(res => {});
                  this.$message({
                    type: 'success',
                    message: '取消成功!',
                    duration: 1500,
                  });
                }
              });
            }
          });
        }
      },
      getStoreupStatus(){
        if(localStorage.getItem("frontToken")) {
            this.$http.get('storeup/list', {params: {page: 1, limit: 1, type: 1, refid: this.detail.id, tablename: 'xuexiziliao', userid: localStorage.getItem('frontUserid')}}).then(res => {
              if (res.data.code == 0 && res.data.data.list.length > 0) {
                this.isStoreup = true;
                this.storeupInfo = res.data.data.list[0];
              }
            });
        }
      },
      curChange(page) {
        this.getDiscussList(page);
      },
      prevClick(page) {
        this.getDiscussList(page);
      },
      nextClick(page) {
        this.getDiscussList(page);
      },
		// 返回按钮
		backClick(){
			history.back()
		},
		// 下载
		download(file){
			if(!file) {
				this.$message({
				  type: 'error',
				  message: '文件不存在',
				  duration: 1500,
				});
				return;
			}
		  let arr = file.replace(new RegExp('upload/', "g"), "")
		  axios.get(this.baseUrl + '/file/download?fileName=' + arr, {
		  	headers: {
		  		token: localStorage.getItem("frontToken")
		  	},
		  	responseType: "blob"
		  }).then(({
		  	data
		  }) => {
		  	const binaryData = [];
		  	binaryData.push(data);
		  	const objectUrl = window.URL.createObjectURL(new Blob(binaryData, {
		  		type: 'application/pdf;chartset=UTF-8'
		  	}))
		  	const a = document.createElement('a')
		  	a.href = objectUrl
		  	a.download = arr
		  	// a.click()
		  	// 下面这个写法兼容火狐
		  	a.dispatchEvent(new MouseEvent('click', {
		  		bubbles: true,
		  		cancelable: true,
		  		view: window
		  	}))
		  	window.URL.revokeObjectURL(data)
		  },err=>{
			  axios.get((location.href.split(this.$config.name).length>1 ? location.href.split(this.$config.name)[0] :'') + this.$config.name + '/file/download?fileName=' + arr, {
			  	headers: {
			  		token: localStorage.getItem("frontToken")
			  	},
			  	responseType: "blob"
			  }).then(({
			  	data
			  }) => {
			  	const binaryData = [];
			  	binaryData.push(data);
			  	const objectUrl = window.URL.createObjectURL(new Blob(binaryData, {
			  		type: 'application/pdf;chartset=UTF-8'
			  	}))
			  	const a = document.createElement('a')
			  	a.href = objectUrl
			  	a.download = arr
			  	// a.click()
			  	// 下面这个写法兼容火狐
			  	a.dispatchEvent(new MouseEvent('click', {
			  		bubbles: true,
			  		cancelable: true,
			  		view: window
			  	}))
			  	window.URL.revokeObjectURL(data)
			  })
		  })
      },
      getDiscussList(page) {
        this.$http.get('discussxuexiziliao/list', {params: {page, limit: this.pageSize, refid: this.detail.id}}).then(res => {
          if (res.data.code == 0) {
            this.infoList = res.data.data.list;
            this.total = res.data.data.total;
            this.pageSize = res.data.data.pageSize;this.pageSizes = [this.pageSize, this.pageSize*2, this.pageSize*3, this.pageSize*5];
            this.totalPage = res.data.data.totalPage;
          }
        });
      },
	  discussEnter(index){
		  this.showIndex = index
	  },
	  discussLeave(){
		  this.showIndex = -1
	  },
	  discussDel(id){
		  this.$confirm('是否删除此评论？')
		    .then(_ => {
		      this.$http.post('discussxuexiziliao/delete',[id]).then(res=>{
				  if(res.data&&res.data.code==0){
					  this.addDiscussNum(1)
					  this.$message({
					    type: 'success',
					    message: '删除成功!',
					    duration: 1500,
						onClose: () => {
							this.getDiscussList(1);
						}
					  });
				  }
			  })
		    }).catch(_ => {});
	  },
      submitForm(formName) {
        let sensitiveWords = "";
        let sensitiveWordsArr = [];
        if(sensitiveWords) {
            sensitiveWordsArr = sensitiveWords.split(",");
        }
        for(var i=0; i<sensitiveWordsArr.length; i++){
            //全局替换
            var reg = new RegExp(sensitiveWordsArr[i],"g");
            //判断内容中是否包括敏感词
            if (this.form.content.indexOf(sensitiveWordsArr[i]) > -1) {
                // 将敏感词替换为 **
                this.form.content = this.form.content.replace(reg,"**");
            }
        }
        this.$refs[formName].validate((valid) => {
          if (valid) {
            this.form.refid = this.detail.id;
            this.form.avatarurl = localStorage.getItem('frontHeadportrait')?localStorage.getItem('frontHeadportrait'):'';
            this.$http.post('discussxuexiziliao/add', this.form).then(res => {
              if (res.data.code == 0) {
                this.form.content = '';
				this.addDiscussNum(2)
                this.getDiscussList(1);
                this.$message({
                  type: 'success',
                  message: '评论成功!',
                  duration: 1500,
                });
              }
            });
          } else {
            return false;
          }
        });
      },
      resetForm(formName) {
        this.$refs[formName].resetFields();
      },
	  addDiscussNum(type){
		  if(type==2){
			  this.detail.discussnum++
		  }else if(type==1){
			  if(this.detail.discussnum!=0){
				  this.detail.discussnum--
			  }else{
				  this.detail.discussnum = 0
			  }
		  }
		  this.$http.post('xuexiziliao/update',this.detail).then(res=>{
			  
		  })
	  },


		// 权限判断
		btnAuth(tableName,key){
			if(this.centerType){
				return this.isBackAuth(tableName,key)
			}else{
				return this.isAuth(tableName,key)
			}
		},
		// 修改
		editClick(){
			this.$router.push(`/index/xuexiziliaoAdd?type=edit&&id=${this.detail.id}`);
		},
		// 删除
		delClick(){
			this.$confirm('是否删除此学习资料？')
			  .then(_ => {
			    this.$http.post('xuexiziliao/delete', [this.detail.id]).then(res => {
			      if (res.data.code == 0) {
			        this.$message({
			          type: 'success',
			          message: '删除成功!',
			          duration: 1500,
					  onClose: () => {
						  history.back()
					  }
			        });
			      }
			    });
			  }).catch(_ => {});
		},
    },
    components: {
      CountDown
    }
  }
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
	.editor ::v-deep .avatar-uploader {
		height: 0;
		line-height: 0;
	}
	
	.detail-preview {
	
	  .attr {
	    .el-carousel ::v-deep .el-carousel__indicator button {
	      width: 0;
	      height: 0;
	      display: none;
	    }
	
	    .el-input-number__decrease:hover:not(.is-disabled)~.el-input .el-input__inner:not(.is-disabled), .el-input-number__increase:hover:not(.is-disabled)~.el-input .el-input__inner:not(.is-disabled) {
	      border-color: none;
	    }
	  }
	
	  .detail {
	    & ::v-deep .el-tabs__header .el-tabs__nav-wrap {
	      margin-bottom: 0;
	    }
	
	    & .add .el-textarea {
	      width: auto;
	    }
	  }
	}
	
	.attr .el-carousel ::v-deep .el-carousel__container .el-carousel__arrow--left {
		width: 36px !important;
		font-size: 12px !important;
		height: 36px !important;
		position: absolute !important;
		top: 50% !important;
		left: 15px !important;
		transform: translateY(-50%) !important;
		background: rgba(0,0,0,0.5) !important;
		border-radius: 50% !important;
		color: white !important;
		z-index: 999 !important;
		display: flex !important;
		align-items: center !important;
		justify-content: center !important;
		border: none !important;
		outline: none !important;
		box-shadow: none !important;
		cursor: pointer !important;
	}

	.attr .el-carousel ::v-deep .el-carousel__container .el-carousel__arrow--left:hover {
		background: #FE6917 !important;
		transform: translateY(-50%) !important;
		outline: none !important;
		box-shadow: none !important;
	}

	.attr .el-carousel ::v-deep .el-carousel__container .el-carousel__arrow--right {
		width: 36px !important;
		font-size: 12px !important;
		height: 36px !important;
		position: absolute !important;
		top: 50% !important;
		right: 15px !important;
		transform: translateY(-50%) !important;
		background: rgba(0,0,0,0.5) !important;
		border-radius: 50% !important;
		color: white !important;
		z-index: 999 !important;
		display: flex !important;
		align-items: center !important;
		justify-content: center !important;
		border: none !important;
		outline: none !important;
		box-shadow: none !important;
		cursor: pointer !important;
	}

	.attr .el-carousel ::v-deep .el-carousel__container .el-carousel__arrow--right:hover {
		background: #FE6917 !important;
		transform: translateY(-50%) !important;
		outline: none !important;
		box-shadow: none !important;
	}

	// 确保轮播图容器定位正确
	.attr .el-carousel ::v-deep .el-carousel__container {
		position: relative !important;
		height: 100% !important;
	}

	// 强制箭头显示和定位
	.attr .el-carousel ::v-deep .el-carousel__arrow {
		position: absolute !important;
		display: flex !important;
		visibility: visible !important;
		opacity: 1 !important;
		-webkit-tap-highlight-color: transparent !important;
		-webkit-touch-callout: none !important;
		-webkit-user-select: none !important;
		-khtml-user-select: none !important;
		-moz-user-select: none !important;
		-ms-user-select: none !important;
		user-select: none !important;
	}

	.attr .el-carousel ::v-deep .el-carousel__indicators {
		padding: 0;
		margin: 0;
		z-index: 2;
		position: absolute;
		list-style: none;
	}
	
	.attr .el-carousel ::v-deep .el-carousel__indicators li {
		padding: 0;
		margin: 0 4px;
		background: #fff;
		display: inline-block;
		width: 12px;
		opacity: 0.4;
		transition: 0.3s;
		height: 12px;
	}
	
	.attr .el-carousel ::v-deep .el-carousel__indicators li:hover {
		padding: 0;
		margin: 0 4px;
		background: #FE6917;
		display: inline-block;
		width: 24px;
		opacity: 0.7;
		height: 12px;
	}
	
	.attr .el-carousel ::v-deep .el-carousel__indicators li.is-active {
		padding: 0;
		margin: 0 4px;
		background: #FE6917;
		display: inline-block;
		width: 24px;
		opacity: 1;
		height: 12px;
	}
	
	.attr .el-input-number ::v-deep .el-input-number__decrease {
		cursor: pointer;
		z-index: 1;
		display: flex;
		border-color: #DCDFE6;
		border-radius: 4px 0 0 4px;
		top: 1px;
		left: 1px;
		background: #000;
		width: 40px;
		justify-content: center;
		border-width: 0 1px 0 0;
		align-items: center;
		position: absolute;
		border-style: solid;
		text-align: center;
		height: 38px;
	}
	
	.attr .el-input-number ::v-deep .el-input-number__decrease i {
		color: #fff;
		font-size: 14px;
	}

	.attr .el-input-number ::v-deep .el-input-number__increase {
		cursor: pointer;
		z-index: 1;
		display: flex;
		border-color: #DCDFE6;
		right: 1px;
		border-radius: 0 4px 4px 0;
		top: 1px;
		background: #000;
		width: 40px;
		justify-content: center;
		border-width: 0 0 0 1px;
		align-items: center;
		position: absolute;
		border-style: solid;
		text-align: center;
		height: 38px;
	}
	
	.attr .el-input-number ::v-deep .el-input-number__increase i {
		color: #fff;
		font-size: 14px;
	}
	
	.attr .el-input-number ::v-deep .el-input .el-input__inner {
		border: 1px solid #000;
		border-radius: 4px;
		padding: 0 40px;
		outline: none;
		color: #000;
		background: #FFF;
		display: inline-block;
		width: 100%;
		font-size: 15px;
		line-height: 40px;
		text-align: center;
		height: 40px;
	}
	
	.detail-preview .detail.el-tabs ::v-deep .el-tabs__header {
		margin: 0;
		background: none;
		border-color: #FE6917;
		border-width: 20px 0 0;
		border-style: solid;
	}
	
	.detail-preview .detail.el-tabs ::v-deep .el-tabs__header .el-tabs__item {
		border: 0;
		padding: 0 20px;
		margin: 0 10px;
		color: #fff;
		font-weight: 500;
		display: inline-block;
		font-size: 14px;
		line-height: 40px;
		border-radius: 0 0 20px 20px;
		background: #9E9E9E;
		position: relative;
		list-style: none;
		height: 40px;
	}
	
	.detail-preview .detail.el-tabs ::v-deep .el-tabs__header .el-tabs__item:hover {
		border: 0;
		border-radius: 0 0 20px 20px;
		margin: 0 10px;
		color: #fff;
		background: #3554A4;
	}
	
	.detail-preview .detail.el-tabs ::v-deep .el-tabs__header .el-tabs__item.is-active {
		border: 0;
		border-radius: 0 0 20px 20px;
		margin: 0 10px;
		color: #fff;
		background: #3554A4;
	}
	
	.detail-preview .detail.el-tabs ::v-deep .el-tabs__content {
		padding: 15px;
	}
	
	.detail-preview .detail.el-tabs .add ::v-deep .el-form-item__label {
		padding: 0 10px 0 0;
		color: #666;
		width: 80px;
		font-size: 14px;
		line-height: 40px;
		text-align: right;
	}
	
	.detail-preview .detail.el-tabs .add ::v-deep .el-textarea__inner {
	}
	
	.breadcrumb-preview .el-breadcrumb ::v-deep .el-breadcrumb__separator {
		margin: 0 9px;
		color: #ccc;
		font-weight: 500;
	}
	
	.breadcrumb-preview .el-breadcrumb .item1 ::v-deep .el-breadcrumb__inner a {
		color: #000;
		display: inline-block;
	}
	
	.breadcrumb-preview .el-breadcrumb .item2 ::v-deep .el-breadcrumb__inner a {
		color: #000;
		display: inline-block;
	}
		
	.breadcrumb-preview .el-breadcrumb .item3 ::v-deep .el-breadcrumb__inner a {
		color: #000;
		display: inline-block;
	}
	
	#pagination.el-pagination ::v-deep .el-pagination__total {
		margin: 0 10px 0 0;
		color: #666;
		font-weight: 400;
		display: inline-block;
		vertical-align: top;
		font-size: 13px;
		line-height: 28px;
		height: 28px;
	}
	
	#pagination.el-pagination ::v-deep .btn-prev {
		border: none;
		border-radius: 30px;
		padding: 0;
		margin: 0 5px;
		color: #fff;
		background: #3554A4;
		display: inline-block;
		vertical-align: top;
		font-size: 13px;
		line-height: 28px;
		min-width: 35px;
		height: 28px;
	}
	
	#pagination.el-pagination ::v-deep .btn-next {
		border: none;
		border-radius: 30px;
		padding: 0;
		margin: 0 5px;
		color: #fff;
		background: #3554A4;
		display: inline-block;
		vertical-align: top;
		font-size: 13px;
		line-height: 28px;
		min-width: 35px;
		height: 28px;
	}
	
	#pagination.el-pagination ::v-deep .btn-prev:disabled {
		border: none;
		cursor: not-allowed;
		border-radius: 30px;
		padding: 0;
		margin: 0 5px;
		color: #C0C4CC;
		background: #666;
		display: inline-block;
		vertical-align: top;
		font-size: 13px;
		line-height: 28px;
		height: 28px;
	}
	
	#pagination.el-pagination ::v-deep .btn-next:disabled {
		border: none;
		cursor: not-allowed;
		border-radius: 30px;
		padding: 0;
		margin: 0 5px;
		color: #C0C4CC;
		background: #666;
		display: inline-block;
		vertical-align: top;
		font-size: 13px;
		line-height: 28px;
		height: 28px;
	}
	
	#pagination.el-pagination ::v-deep .el-pager {
		padding: 0;
		margin: 0;
		display: inline-block;
		vertical-align: top;
	}
	
	#pagination.el-pagination ::v-deep .el-pager .number {
		cursor: pointer;
		padding: 0 4px;
		margin: 0 5px;
		color: #000;
		display: inline-block;
		vertical-align: top;
		font-size: 13px;
		line-height: 28px;
		border-radius: 30px;
		background: #CBCBCB;
		text-align: center;
		min-width: 30px;
		height: 28px;
	}
	
	#pagination.el-pagination ::v-deep .el-pager .number:hover {
		cursor: pointer;
		padding: 0 4px;
		margin: 0 5px;
		color: #fff;
		display: inline-block;
		vertical-align: top;
		font-size: 13px;
		line-height: 28px;
		border-radius: 30px;
		background: #FE6917;
		text-align: center;
		min-width: 30px;
		height: 28px;
}

#pagination.el-pagination ::v-deep .el-pager .number.active {
		cursor: default;
		padding: 0 4px;
		margin: 0 5px;
		color: #FFF;
		display: inline-block;
		vertical-align: top;
		font-size: 13px;
		line-height: 28px;
		border-radius: 30px;
		background: #FE6917;
		text-align: center;
		min-width: 30px;
		height: 28px;
	}
	
	#pagination.el-pagination ::v-deep .el-pagination__sizes {
		display: inline-block;
		vertical-align: top;
		font-size: 13px;
		line-height: 28px;
		height: 28px;
	}
	
	#pagination.el-pagination ::v-deep .el-pagination__sizes .el-input {
		margin: 0 5px;
		width: 100px;
		position: relative;
	}
	
	#pagination.el-pagination ::v-deep .el-pagination__sizes .el-input .el-input__inner {
		border: 1px solid #DCDFE6;
		cursor: pointer;
		padding: 0 25px 0 8px;
		color: #606266;
		display: inline-block;
		font-size: 13px;
		line-height: 28px;
		border-radius: 3px;
		outline: 0;
		background: #FFF;
		width: 100%;
		text-align: center;
		height: 28px;
	}
	
	#pagination.el-pagination ::v-deep .el-pagination__sizes .el-input span.el-input__suffix {
		top: 0;
		position: absolute;
		right: 0;
		height: 100%;
	}
	
	#pagination.el-pagination ::v-deep .el-pagination__sizes .el-input .el-input__suffix .el-select__caret {
		cursor: pointer;
		color: #C0C4CC;
		width: 25px;
		font-size: 14px;
		line-height: 28px;
		text-align: center;
	}

	#pagination.el-pagination ::v-deep .el-pagination__jump {
		margin: 0 0 0 24px;
		color: #606266;
		display: inline-block;
		vertical-align: top;
		font-size: 13px;
		line-height: 28px;
		height: 28px;
	}
	
	#pagination.el-pagination ::v-deep .el-pagination__jump .el-input {
		border-radius: 3px;
		padding: 0 2px;
		margin: 0 2px;
		display: inline-block;
		width: 50px;
		font-size: 14px;
		line-height: 18px;
		position: relative;
		text-align: center;
		height: 28px;
	}
	
	#pagination.el-pagination ::v-deep .el-pagination__jump .el-input .el-input__inner {
		border: 1px solid #DCDFE6;
		cursor: pointer;
		padding: 0 3px;
		color: #606266;
		display: inline-block;
		font-size: 14px;
		line-height: 28px;
		border-radius: 3px;
		outline: 0;
		background: #FFF;
		width: 100%;
		text-align: center;
		height: 28px;
	}
	.share_view{
		position: fixed;
		right:0;
		bottom: 20%;
		background: #fff;
		box-shadow: 0 4px 6px rgba(0,0,0,.1);
		.share{
			width: 40px;
			height: 40px;
			display: flex;
			align-items: center;
			justify-content: center;
			border-bottom: 1px solid #eee;
			cursor: pointer;
		}
		.share:last-of-type{
			border:none;
		}
	}


	.detail-preview .el-rate ::v-deep .el-rate__item {
				cursor: pointer;
				display: inline-block;
				vertical-align: middle;
				font-size: 0;
				position: relative;
			}
	
	.detail-preview .el-rate ::v-deep .el-rate__item .el-rate__icon {
				margin: 0 3px;
				display: block;
				font-size: 18px;
				position: relative;
				transition: .3s;
			}

	// 移动端适配
	@media (max-width: 768px) {
		// 通用图标适配
		.iconfont {
			font-size: 18px;
			display: inline-flex;
			align-items: center;
			justify-content: center;
		}

		// 返回按钮容器优化 - 修复背景图片显示和高度
		div[style*="padding:20px 20px 20px 15%"][style*="border-radius:27px"] {
			width: 100% !important;
			padding: 15px 4vw !important;
			margin: 10px 0 !important;
			background-size: cover !important;
			background-position: center !important;
			background-repeat: no-repeat !important;
			border-radius: 15px !important;
			min-height: 80px !important;
		}

		// 返回按钮样式优化
		.el-button.el-icon-back {
			width: 80px !important;
			height: 36px !important;
			line-height: 36px !important;
			font-size: 13px !important;
		}

		// 主容器适配
		.detail-preview {
			width: 100% !important;
			padding: 0 4vw !important;
			margin: 0 !important;
			flex-direction: column !important;
			position: relative !important;
		}

		.detail-preview .attr {
			width: 100% !important;
			min-height: auto !important;
			order: 2 !important;
			padding: 20px !important;
		}

		.detail-preview .attr .info .item {
			flex-direction: column !important;
			align-items: flex-start !important;
			padding: 15px 0 !important;
			border-bottom: 1px solid #f0f0f0;
		}

		.detail-preview .attr .info .item:first-child {
			align-items: center !important;
			flex-direction: column !important;
			padding: 25px 15px !important;
			border-radius: 15px !important;
			margin-bottom: 20px !important;
		}

		.detail-preview .attr .info .item:first-child > div:first-child {
			font-size: 24px !important;
			font-weight: bold !important;
			text-align: center !important;
			margin-bottom: 15px !important;
		}

		.detail-preview .attr .info .item .lable {
			width: 100% !important;
			text-align: left !important;
			margin-bottom: 8px;
			font-weight: 600;
			color: #3554A4 !important;
			font-size: 15px !important;
		}

		.detail-preview .attr .info .item > div:not(.lable):not([style*="收藏"]) {
			color: #666 !important;
			font-size: 14px !important;
			line-height: 1.6 !important;
		}

		.detail-preview .attr .info .item > div[style*="收藏"] {
			padding: 12px 20px !important;
			margin-top: 15px;
			border-radius: 25px !important;
			background: linear-gradient(45deg, #FE6917, #ff8a50) !important;
			box-shadow: 0 4px 15px rgba(254, 105, 23, 0.3) !important;
			transition: all 0.3s ease !important;
		}

		.detail-preview .attr .info .btn {
			flex-direction: row !important;
			gap: 10px;
			margin-top: 20px !important;
		}

		.detail-preview .attr .info .btn .el-button {
			flex: 1 !important;
			margin: 0 !important;
			border-radius: 25px !important;
			padding: 12px 0 !important;
			font-weight: 600 !important;
		}

		// 轮播图适配 - 专门修复图片尺寸问题
		.el-carousel {
			width: 100% !important;
			height: 50vw !important;
			max-height: 300px !important;
			min-height: 200px !important;
			order: 1 !important;
			padding: 0 !important;
			margin: 0 0 20px 0 !important;
			border-radius: 12px !important;
			overflow: hidden !important;
		}

		.el-carousel .el-carousel-item {
			border-radius: 12px !important;
			overflow: hidden !important;
			width: 100% !important;
			height: 100% !important;
		}

		.el-carousel .el-carousel-item img {
			width: 100% !important;
			height: 100% !important;
			object-fit: cover !important;
			object-position: center !important;
			display: block !important;
		}

		// 轮播图控制按钮适配 - 强制在移动端显示左右箭头
		.el-carousel ::v-deep .el-carousel__arrow {
			width: 36px !important;
			height: 36px !important;
			background: rgba(0, 0, 0, 0.6) !important;
			border: none !important;
			border-radius: 50% !important;
			color: white !important;
			font-size: 18px !important;
			display: flex !important;
			align-items: center !important;
			justify-content: center !important;
			opacity: 1 !important;
			visibility: visible !important;
			z-index: 999 !important;
			position: absolute !important;
			top: 50% !important;
			transform: translateY(-50%) !important;
			-webkit-tap-highlight-color: transparent !important;
			-webkit-touch-callout: none !important;
			-webkit-user-select: none !important;
			-khtml-user-select: none !important;
			-moz-user-select: none !important;
			-ms-user-select: none !important;
			user-select: none !important;
			outline: none !important;
			box-shadow: none !important;
		}

		.el-carousel ::v-deep .el-carousel__arrow--left {
			left: 10px !important;
			display: flex !important;
		}

		.el-carousel ::v-deep .el-carousel__arrow--right {
			right: 10px !important;
			display: flex !important;
		}

		// 移动端移除hover效果，避免触摸后粘住

		.el-carousel ::v-deep .el-carousel__arrow i {
			color: white !important;
			font-size: 16px !important;
		}

		// 强制显示箭头（覆盖Element UI默认隐藏行为）
		.el-carousel[data-arrow="always"] ::v-deep .el-carousel__arrow {
			display: flex !important;
		}

		// 轮播图指示器适配
		.el-carousel ::v-deep .el-carousel__indicators {
			bottom: 10px !important;
		}

		.el-carousel ::v-deep .el-carousel__indicator {
			width: 30px !important;
			height: 6px !important;
		}

		.el-carousel ::v-deep .el-carousel__indicator button {
			width: 100% !important;
			height: 100% !important;
			border-radius: 3px !important;
			background: rgba(255, 255, 255, 0.4) !important;
		}

		.el-carousel ::v-deep .el-carousel__indicator.is-active button {
			background: #FE6917 !important;
		}

		// 移动端强制显示左右箭头
		.el-carousel ::v-deep .el-carousel__arrow--left,
		.el-carousel ::v-deep .el-carousel__arrow--right {
			display: flex !important;
			opacity: 1 !important;
			visibility: visible !important;
		}

		// 收藏按钮强制适配
		div[style*="收藏"] {
			width: 100% !important;
			padding: 12px 20px !important;
			margin: 15px 0 0 0 !important;
			border-radius: 25px !important;
			background: linear-gradient(45deg, #FE6917, #ff8a50) !important;
			box-shadow: 0 4px 15px rgba(254, 105, 23, 0.3) !important;
			text-align: center !important;
			min-height: 44px !important;
			display: flex !important;
			align-items: center !important;
			justify-content: center !important;
		}

		// 下载按钮适配
		div[style*="点击下载"] .el-button {
			width: 100% !important;
			padding: 12px 20px !important;
			min-height: 44px !important;
			border-radius: 25px !important;
			font-size: 16px !important;
		}

		// 强制覆盖内联样式
		div[style*="width:60%"] {
			width: 100% !important;
		}

		div[style*="width:55%"] {
			width: 100% !important;
		}

		div[style*="width:45%"] {
			width: 100% !important;
		}

		div[style*="width:80%"] {
			width: 100% !important;
			padding: 0 4vw !important;
		}

		// Tab选项卡强制适配
		.detail.el-tabs {
			width: 100% !important;
			order: 3 !important;
			background: white !important;
			margin: 20px 0 !important;
			border-radius: 12px !important;
			box-shadow: 0 2px 8px rgba(0,0,0,0.08) !important;
		}

		.detail.el-tabs ::v-deep .el-tabs__header {
			margin-bottom: 0 !important;
		}

		.detail.el-tabs ::v-deep .el-tabs__header .el-tabs__item {
			padding: 0 25px !important;
			font-size: 16px !important;
			line-height: 50px !important;
			height: 50px !important;
			border-radius: 0 !important;
			font-weight: 600 !important;
		}

		// 针对具体HTML结构的移动端优化
		.detail.el-tabs ::v-deep .el-tabs__content {
			padding: 5px !important;
		}

		// 评论表单容器 - 覆盖内联样式
		.detail.el-tabs .add.comment {
			padding: 8px !important;
			margin: 0 !important;
		}

		// 表单项容器 - 覆盖内联display:flex
		.detail.el-tabs .add .item {
			display: flex !important;
			flex-direction: column !important;
			width: 100% !important;
			height: auto !important;
		}

		// 按钮容器 - 覆盖内联padding，确保一行显示
		.detail.el-tabs .add .btn {
			padding: 0 !important;
			margin: 15px 0 0 0 !important;
			display: flex !important;
			flex-direction: row !important;
			gap: 15px !important;
			justify-content: center !important;
			width: 100% !important;
		}

		// 移动端按钮容器内容区域
		.detail.el-tabs .add .btn ::v-deep .el-form-item__content {
			display: flex !important;
			justify-content: flex-start !important;
			align-items: center !important;
			width: 100% !important;
			padding: 10px 0 !important;
			gap: 15px !important;
			flex-wrap: nowrap !important;
		}

		// 按钮样式调整 - 确保两个按钮能在一行显示
		.detail.el-tabs .add .btn ::v-deep .el-button {
			flex: none !important;
			width: calc(50% - 10px) !important;
			min-width: 100px !important;
			margin: 0 5px 0 0 !important;
			padding: 12px 10px !important;
			border-radius: 25px !important;
			font-size: 14px !important;
			line-height: 1.2 !important;
			height: 40px !important;
		}

		// 最后一个按钮去掉右边距
		.detail.el-tabs .add .btn ::v-deep .el-button:last-child {
			margin-right: 0 !important;
		}

		.detail.el-tabs .add ::v-deep .el-form-item__label {
			width: 100% !important;
			text-align: left !important;
			margin-bottom: 8px !important;
			font-weight: 600 !important;
			color: #3554A4 !important;
			padding: 0 !important;
		}

		.detail.el-tabs .add ::v-deep .el-form-item {
			flex-direction: column !important;
			align-items: flex-start !important;
			margin-bottom: 15px !important;
		}

		.detail.el-tabs .add ::v-deep .el-form-item__content {
			width: 100% !important;
			margin-left: 0 !important;
		}

		// 富文本编辑器(Quill)移动端适配 - 重新优化
		.detail.el-tabs .add ::v-deep .editor {
			width: 100% !important;
			border-radius: 8px !important;
			overflow: hidden !important;
		}

		.detail.el-tabs .add ::v-deep .editor .ql-container {
			height: 250px !important;
			font-size: 16px !important;
		}

		.detail.el-tabs .add ::v-deep .editor .ql-editor {
			min-height: 200px !important;
			font-size: 16px !important;
			line-height: 1.6 !important;
			padding: 16px !important;
		}

		.detail.el-tabs .add ::v-deep .editor .ql-toolbar {
			border-bottom: 1px solid #ddd !important;
			padding: 12px 8px !important;
			background: #f8f9fa !important;
			display: flex !important;
			flex-wrap: wrap !important;
			gap: 4px !important;
		}

		.detail.el-tabs .add ::v-deep .editor .ql-toolbar .ql-formats {
			margin: 0 !important;
			display: flex !important;
			flex-wrap: wrap !important;
			gap: 2px !important;
		}

		// 工具栏按钮适中尺寸 - 减小占用空间
		.detail.el-tabs .add ::v-deep .editor .ql-toolbar button {
			width: 32px !important;
			height: 32px !important;
			padding: 0 !important;
			margin: 1px !important;
			border-radius: 4px !important;
			border: 1px solid transparent !important;
			background: transparent !important;
			display: flex !important;
			align-items: center !important;
			justify-content: center !important;
			font-size: 14px !important;
		}

		.detail.el-tabs .add ::v-deep .editor .ql-toolbar button:hover {
			background: #e9ecef !important;
		}

		.detail.el-tabs .add ::v-deep .editor .ql-toolbar button.ql-active {
			background: #007bff !important;
			color: white !important;
		}

		// 下拉选择器适中尺寸
		.detail.el-tabs .add ::v-deep .editor .ql-toolbar .ql-picker {
			height: 32px !important;
			line-height: 32px !important;
			min-width: 80px !important;
			border: 1px solid #dee2e6 !important;
			border-radius: 4px !important;
			background: white !important;
		}

		.detail.el-tabs .add ::v-deep .editor .ql-toolbar .ql-picker-label {
			padding: 0 8px !important;
			font-size: 12px !important;
			height: 30px !important;
			line-height: 30px !important;
		}

		.detail.el-tabs .add ::v-deep .editor .ql-toolbar .ql-picker-options {
			max-height: 200px !important;
			overflow-y: auto !important;
			border-radius: 6px !important;
			box-shadow: 0 4px 12px rgba(0,0,0,0.15) !important;
		}

		.detail.el-tabs .add .btn {
			padding: 0 !important;
			display: flex !important;
			flex-direction: row !important;
			gap: 15px !important;
			justify-content: center !important;
		}

		.detail.el-tabs .add .btn .el-button {
			flex: none !important;
			width: auto !important;
			min-width: 100px !important;
			margin: 0 !important;
			border-radius: 25px !important;
			padding: 12px 20px !important;
			font-weight: 600 !important;
			text-align: center !important;
			display: flex !important;
			align-items: center !important;
			justify-content: center !important;
		}

		.comment > div {
			padding: 20px !important;
			margin: 0 0 15px !important;
			border-radius: 12px !important;
			background: white !important;
			box-shadow: 0 2px 8px rgba(0,0,0,0.08) !important;
		}

		.comment .user {
			margin-bottom: 15px !important;
		}

		.comment .user .el-image {
			width: 40px !important;
			height: 40px !important;
			margin-right: 12px !important;
		}

		.comment .user .name {
			font-weight: 600 !important;
			color: #3554A4 !important;
		}

		.comment .content-block-ask, .comment .content-block-reply {
			padding: 15px !important;
			background: #f8f9fa !important;
			border-radius: 8px !important;
			font-size: 14px !important;
			line-height: 1.6 !important;
		}

		.comment .content-block-reply {
			background: #e3f2fd !important;
			border-left: 4px solid #2196f3 !important;
		}

		#pagination {
			width: 100% !important;
			padding: 20px 4vw !important;
			background: white !important;
			border-radius: 12px !important;
			box-shadow: 0 2px 8px rgba(0,0,0,0.08) !important;
			margin: 20px 0 !important;
		}

		// 触摸优化
		.el-button:active,
		div[style*="收藏"]:active,
		div[style*="点击下载"]:active {
			transform: scale(0.98) !important;
			transition: transform 0.1s ease !important;
		}

		// 防止页面缩放
		input, select, textarea {
			font-size: 16px !important;
		}

		// 滚动优化
		.detail-preview {
			-webkit-overflow-scrolling: touch;
		}

		// 固定元素适配
		.share_view {
			right: 4vw !important;
			bottom: 15% !important;
			z-index: 999 !important;
		}
	}

	@media (max-width: 480px) {
		div[style*="padding:20px 20px 20px 15%"][style*="border-radius:27px"] {
			padding: 12px 20px !important;
			border-radius: 10px !important;
			min-height: 60px !important;
			background-size: cover !important;
		}

		.el-button.el-icon-back {
			width: 70px !important;
			height: 32px !important;
			line-height: 32px !important;
			font-size: 12px !important;
		}

		.detail-preview .attr {
			padding: 15px !important;
		}

		// 超小屏幕轮播图优化
		.el-carousel {
			height: 60vw !important;
			max-height: 250px !important;
			min-height: 180px !important;
			margin: 0 0 15px 0 !important;
		}

		// 轮播图控制按钮在小屏幕上调整
		.el-carousel ::v-deep .el-carousel__arrow {
			width: 30px !important;
			height: 30px !important;
			position: absolute !important;
			top: 50% !important;
			transform: translateY(-50%) !important;
			background: rgba(0, 0, 0, 0.6) !important;
			border-radius: 50% !important;
			z-index: 999 !important;
			display: flex !important;
			align-items: center !important;
			justify-content: center !important;
			border: none !important;
			outline: none !important;
			box-shadow: none !important;
			-webkit-tap-highlight-color: transparent !important;
			-webkit-touch-callout: none !important;
			-webkit-user-select: none !important;
			-khtml-user-select: none !important;
			-moz-user-select: none !important;
			-ms-user-select: none !important;
			user-select: none !important;
		}

		.el-carousel ::v-deep .el-carousel__arrow--left {
			left: 8px !important;
		}

		.el-carousel ::v-deep .el-carousel__arrow--right {
			right: 8px !important;
		}

		// 移动端移除hover效果，避免触摸后粘住

		// 指示器在小屏幕上调整
		.el-carousel ::v-deep .el-carousel__indicator {
			width: 20px !important;
			height: 4px !important;
		}

		.detail-preview .attr .info .item:first-child {
			padding: 20px 15px !important;
		}

		.detail-preview .attr .info .item:first-child > div:first-child {
			font-size: 20px !important;
		}

		.detail-preview .attr .info .item > div[style*="收藏"] {
			padding: 10px 15px !important;
			font-size: 13px !important;
		}

		.detail-preview .attr .info .item > div[style*="收藏"] span {
			font-size: 13px !important;
		}

		.el-carousel {
			height: 240px !important;
		}

		.detail.el-tabs ::v-deep .el-tabs__header .el-tabs__item {
			padding: 0 20px !important;
			font-size: 14px !important;
			line-height: 45px !important;
			height: 45px !important;
		}

		.detail.el-tabs ::v-deep .el-tabs__content {
			padding: 15px !important;
		}

		.detail.el-tabs .add .btn .el-button {
			padding: 10px 0 !important;
			line-height: 35px !important;
			height: 35px !important;
			font-size: 14px !important;
		}

		.comment > div {
			padding: 15px !important;
		}

		.comment .user {
			flex-direction: row !important;
			align-items: center !important;
		}

		.comment .user .el-image {
			width: 35px !important;
			height: 35px !important;
			margin-right: 10px !important;
			margin-bottom: 0 !important;
		}

		.comment .content-block-ask .btn {
			flex-direction: row !important;
			align-items: center !important;
			justify-content: flex-end !important;
		}

		.comment .content-block-ask .btn .el-button {
			margin: 0 0 0 10px !important;
			width: auto !important;
			line-height: 28px !important;
			height: 28px !important;
			font-size: 12px !important;
			padding: 0 15px !important;
		}

		#pagination {
			padding: 15px !important;
		}
	}
</style>
