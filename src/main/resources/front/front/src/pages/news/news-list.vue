<template>
<div>

	
	<div class="news-preview-pv news-container" :style='{"margin":"10px auto","position":"relative","background":"none"}'>
		<el-form :inline="true" :model="formSearch" class="list-form-pv search-form" :style='{"border":"4px solid rgba(254, 105, 23, 1)","padding":"0","boxShadow":"0 4px 10px rgba(0,0,0,.3)","margin":"10px auto","alignItems":"center","borderRadius":"30px","flexWrap":"wrap","background":"#fff","display":"flex","justifyContent":"center","height":"auto"}'>
			<el-form-item class="search-input" :style='{"margin":"0 10px","flex":"1"}'>
				<el-input v-model="title" placeholder="标题"></el-input>
			</el-form-item>
			<el-form-item class="search-btn">
				<el-button type="primary" @click="getNewsList(1)" :style='{"cursor":"pointer","border":"0","padding":"0px 15px","margin":"0","outline":"none","color":"#fff","borderRadius":"30px","background":"#FE6917","width":"auto","fontSize":"14px","lineHeight":"52px","height":"52px"}'>
					<span class="icon iconfont icon-chakan14" :style='{"color":"#fff","margin":"0 10px 0 0","fontSize":"14px"}'></span>
					搜索
				</el-button>
			</el-form-item>
		</el-form>
		
		<!-- category -->
		<div class="category category-mobile" :style='{"border":"1px solid #FE6917","padding":"0 0 20px","background":"none","borderWidth":"15px 0 0","display":"flex","width":"100%","height":"auto"}'>
		  <div class="item" @click="categoryClick(0)" :class="categoryIndex == 0 ? 'active' : ''">全部</div>
		  <div v-for="(item,index) in categoryList" @click="categoryClick(index+1)" :key="index" class="item" :class="categoryIndex == index+1 ? 'active' : ''">{{item.typename}}</div>
		</div>



				<!-- 样式三 -->
		<div class="list3 index-pv1 news-list-mobile" :style='{"width":"100%","height":"auto"}'>
			<div class="list-item news-item animation-box" v-for="item in newsList" :key="item.id" @click="toNewsDetail(item)">
				<div class="news-image">
					<img :src="baseUrl + item.picture" :alt="item.title">
				</div>
				<div class="news-content">
					<div class="title news-title">{{item.title}}</div>
					<div class="introduction news-intro">{{item.introduction}}</div>
					<div class="news-meta">
						<div class="meta-item">
						  <span class="icon iconfont icon-shijian21"></span>
						  <span>{{item.addtime}}</span>
						</div>
						<div class="meta-item">
						  <span class="icon iconfont icon-geren16"></span>
						  <span>{{item.name}}</span>
						</div>
						<div class="meta-item">
						  <span class="icon iconfont icon-zan10"></span>
						  <span>{{item.thumbsupnum}}</span>
						</div>
						<div class="meta-item">
						  <span class="icon iconfont icon-chakan9"></span>
						  <span>{{item.clicknum}}</span>
						</div>
					</div>
				</div>
				<div class="tags news-tag">新闻动态</div>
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

		<!-- 热门信息 -->
		<div class="hot hot-section" :style='{"border":"1px solid #FE6917","boxShadow":"none","top":"0","background":"#fff","borderWidth":"15px 0 0","width":"150px","position":"absolute","right":"-160px","height":"auto"}'>
		  <div class="hot-title" :style='{"color":"#FFC174","borderRadius":"0 0 20px 20px","textAlign":"center","background":"#3554A4","width":"100%","lineHeight":"50px","fontSize":"16px"}'>热门信息</div>
		  <div class="hot-content" :style='{"width":"100%","padding":"0 0 5px 0","background":"#fff","height":"auto"}'>
		    <div v-for="item in hotList" :key="item.id" :style='{"border":"2px solid #3554A4","width":"100%","padding":"5px 5px 0","margin":"10px 0 0","background":"#fff","height":"auto"}' @click="toNewsDetail(item)">
		      <img :style='{"width":"100%","objectFit":"cover","display":"block","height":"100px"}' :src="baseUrl + item.picture" alt="">
		      <div :style='{"padding":"4px 5px 0","lineHeight":"1.5","fontSize":"15px","color":"#3554A4","textAlign":"center","fontWeight":"bold"}'>{{ item.title }}</div>
		      <div :style='{"padding":"0 5px","lineHeight":"1.5","fontSize":"12px","color":"#3554A4","textAlign":"center"}'>{{item.addtime}}</div>
		    </div>
		  </div>
		</div>
		<!-- 最新动态 -->
		<div class="news latest-news" :style='{"border":"1px solid #FE6917","flexWrap":"wrap","background":"none","borderWidth":"15px 0 0 ","display":"flex","width":"100%","height":"auto"}'>
		  <div class="latest-title" :style='{"padding":"0 40px","color":"#fff","borderRadius":"0 0 20px 20px","background":"#3554A4","width":"auto","lineHeight":"60px","fontSize":"18px"}'>最新动态</div>
		  <div class="latest-content" :style='{"padding":"20px 0","margin":"10px 0 0","background":"none","display":"flex","width":"100%","justifyContent":"space-between","height":"auto"}'>
		    <div class="latest-item" v-for="item in recommendList" :key="item.id" :style='{"width":"24%","padding":"10px","background":"#fff","height":"auto"}' @click="toNewsDetail(item)">
		      <img class="latest-image" :style='{"width":"100%","objectFit":"cover","display":"block","height":"200px"}' :src="baseUrl + item.picture" alt="">
		      <div class="latest-item-title" :style='{"padding":"0 10px","lineHeight":"32px","fontSize":"16px","color":"#000000","textAlign":"center","fontWeight":"bold"}'>{{ item.title }}</div>
		      <div class="latest-item-date" :style='{"padding":"0 10px","lineHeight":"12px","fontSize":"14px","color":"#000","textAlign":"center"}'>{{item.addtime}}</div>
		    </div>
		  </div>
		</div>
	</div>
</div>
</template>

<script>
	export default {
		//数据集合
		data() {
			return {
				baseUrl: this.$config.baseUrl,
				breadcrumbItem: [
				  {
					name: '通知公告'
				  }
				],
				newsList: [],
				total: 1,
				pageSize: 10,
				pageSizes: [10,20,30,50],
				totalPage: 1,
				layouts: '',
				title: '',
				categoryIndex: 0,
				categoryList: [],
				hotList: [],
				recommendList: [],
			}
		},
		created() {
			this.getCategoryList()
			this.getNewsList(1);
			this.getHotList()
			this.getRecommendList()
		},
		//方法集合
		methods: {
			getCategoryList(){
				this.$http.get('newstype/list', {}).then(res => {
					if (res.data.code == 0) {
						this.categoryList = res.data.data.list
					}
				});
			},
			categoryClick(index) {
				this.categoryIndex = index
				this.getNewsList()
			},
			getNewsList(page) {
				let params = {page, limit: this.pageSize,sort:'addtime',order:'desc'};
				let searchWhere = {};
				if(this.title != '') searchWhere.title = '%' + this.title + '%';
				if(this.categoryIndex!=0){
					searchWhere.typename = this.categoryList[this.categoryIndex - 1].typename
				}
				this.$http.get('news/list', {params: Object.assign(params, searchWhere)}).then(res => {
					if (res.data.code == 0) {
						this.newsList = res.data.data.list;
						this.total = res.data.data.total;
						this.pageSize = Number(res.data.data.pageSize);
						this.pageSizes = [this.pageSize, this.pageSize*2, this.pageSize*3, this.pageSize*5];
						this.totalPage = res.data.data.totalPage;
					}
				});
			},
			getHotList(){
				let params = {page:1, limit: 4,sort:'addtime',order:'desc'};
				this.$http.get('news/autoSort', {params: params}).then(res => {
					if (res.data.code == 0) {
						this.hotList = res.data.data.list;
					}
				});
			},
			getRecommendList(){
				let url = 'news/autoSort'
				if(localStorage.getItem('frontToken')){
					url = 'news/autoSort2'
				}
				let params = {page:1, limit: 4,sort:'addtime',order:'desc'};
				this.$http.get(url, {params: params}).then(res => {
					if (res.data.code == 0) {
						this.recommendList = res.data.data.list;
					}
				});
			},
			curChange(page) {
				this.getNewsList(page);
			},
			prevClick(page) {
				this.getNewsList(page);
			},
			nextClick(page) {
				this.getNewsList(page);
			},
			toNewsDetail(item) {
				this.$router.push({path: '/index/newsDetail', query: {id: item.id}});
			}
		}
	}
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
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
	
	.news-wrap {
	  width: 1000px;
	  margin: 0 auto;
	}
	.news-item {
	  height: 200px;
	  width: auto;
	  margin-bottom: 30px;
	  cursor: pointer;
	}
	.news-item-text {
	  width: calc(100% - 215px);
	  display: inline-block;
	  vertical-align: top;
	  margin-left: 15px;
	}
	.news-item-text-title {
	  font-size: 16px;
	  margin-bottom: 15px;
	}
	.news-item-text-intro {
	  font-size: 14px;
	  color: #666;
	}
	
	.hide1 {
		text-overflow: ellipsis;
		display: -webkit-box;
		-webkit-line-clamp: 1;
		-webkit-box-orient: vertical;
		overflow:hidden;
		text-overflow:ellipsis;
	}
	.hide2 {
		text-overflow: ellipsis;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow:hidden;
		text-overflow:ellipsis;
	}
	.hide3 {
		text-overflow: ellipsis;
		display: -webkit-box;
		-webkit-line-clamp: 3;
		-webkit-box-orient: vertical;
		overflow:hidden;
		text-overflow:ellipsis;
	}
	
	.index-pv1 .animation-box {
		transform: rotate(0deg) scale(1) skew(0deg, 0deg) translate3d(0px, 0px, 0px);
		z-index: initial;
	}
	
	.index-pv1 .animation-box:hover {
				transform: rotate(0deg) scale(1.1) skew(0deg, 0deg) translate3d(0px, 0px, 0px);
				-webkit-perspective: 1000px;
				color: #fff !important;
				background: #FE691780 !important;
				perspective: 1000px;
				transition: 0.3s;
				z-index: 1;
	}
	
	.index-pv1 .animation-box img {
		transform: rotate(0deg) scale(1) skew(0deg, 0deg) translate3d(0px, 0px, 0px);
	}
	
	.index-pv1 .animation-box img:hover {
				transform: rotate(0deg) scale(1) skew(0deg, 0deg) translate3d(0px, 0px, 0px);
				-webkit-perspective: 1000px;
				perspective: 1000px;
				transition: 0.3s;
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
	
	.news-preview-pv .el-input ::v-deep .el-input__inner {
				border: 0;
				border-radius: 8px;
				padding: 0 10px;
				margin: 0;
				outline: none;
				color: #333;
				width: 100%;
				font-size: 14px;
				line-height: 42px;
				height: 42px;
			}
	
	.news-preview-pv .category .item {
				cursor: pointer;
				border-radius: 0 0 20px 20px;
				padding: 0 30px;
				margin: 0 10px 0 0;
				color: #fff;
				background: #9E9E9E;
				width: auto;
				font-size: 14px;
				line-height: 36px;
				text-align: center;
			}
	
	.news-preview-pv .category .item:hover {
				color: #fff;
				background: #3554A4;
			}
	
	.news-preview-pv .category .item.active {
				color: #fff;
				background: #3554A4;
			}
	
	.news-preview-pv .list9 .item .image {
				object-fit: cover;
				display: block;
				width: 100%;
				transition: 0.3s;
				height: 100%;
			}
	
	.news-preview-pv .list9 .item:hover .image {
				transform: scale(1.1);
			}
	
	.news-preview-pv .list9 .item .info {
				padding: 10px;
				left: 0;
				bottom: -100%;
				background: rgba(0,0,0,.5);
				width: 100%;
				position: absolute;
				transition: 0.3s;
				height: 100%;
			}
	
	.news-preview-pv .list9 .item:hover .info {
				bottom: 0;
			}

	/* 新闻列表默认样式 */
	.news-item {
		padding: 20px;
		margin: 0 0 15px;
		color: #000;
		background: #fff;
		display: flex;
		width: 100%;
		position: relative;
		height: auto;
		border-radius: 8px;
		box-shadow: 0 2px 8px rgba(0,0,0,0.1);
		flex-direction: row;
		align-items: flex-start;
		cursor: pointer;
		gap: 20px;
	}

	.news-image {
		flex-shrink: 0;
		width: 200px;
		height: 140px;
		border-radius: 8px;
		overflow: hidden;
	}

	.news-image img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
	}

	.news-content {
		flex: 1;
		display: flex;
		flex-direction: column;
		min-height: 140px;
		justify-content: space-between;
	}

	.news-title {
		line-height: 1.4;
		font-size: 16px;
		font-weight: bold;
		color: inherit;
		margin-bottom: 8px;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.news-intro {
		line-height: 1.5;
		font-size: 14px;
		color: #666;
		margin-bottom: 12px;
		flex: 1;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.news-meta {
		display: flex;
		flex-wrap: wrap;
		gap: 15px;
		align-items: center;
	}

	.meta-item {
		display: inline-flex;
		align-items: center;
		font-size: 13px;
		color: #666;
	}

	.meta-item .icon {
		margin: 0 5px 0 0;
		font-size: 12px;
	}

	.news-tag {
		position: absolute;
		top: 20px;
		right: 20px;
		padding: 4px 12px;
		color: #fff;
		text-align: center;
		background: #FE6917;
		font-size: 11px;
		border-radius: 12px;
	}

	// 桌面端搜索表单 - 圆角卡片包裹样式
	.search-form {
		display: flex !important;
		align-items: center !important;
		gap: 12px !important;
		background: #fff !important;
		border: 2px solid #FE6917 !important;
		border-radius: 16px !important;
		padding: 8px 16px !important;
		box-shadow: 0 2px 8px rgba(0,0,0,0.1) !important;
		margin: 16px auto !important;
		max-width: 600px !important;

		.search-input {
			flex: 1 !important;
			min-width: 0 !important;
			margin: 0 !important;

			::v-deep .el-form-item__content {
				width: 100% !important;
			}

			.el-input {
				width: 100% !important;

				.el-input__inner {
					width: 100% !important;
					border: none !important;
					background: transparent !important;
					padding: 8px 12px !important;
					font-size: 14px !important;

					&:focus {
						border: none !important;
						box-shadow: none !important;
					}
				}
			}
		}

		.search-btn {
			flex-shrink: 0 !important;
			margin: 0 !important;

			::v-deep .el-button {
				border-radius: 10px !important;
				padding: 8px 16px !important;
				height: auto !important;
				line-height: 1.4 !important;
			}
		}
	}

	/* PC端布局 - 为热门信息预留空间 */
	@media (min-width: 769px) {
		.news-container {
			position: relative;
			max-width: 1200px;
			margin: 10px auto;
			padding-right: 180px; /* 为150px宽的热门信息预留空间 */
		}

		.hot-section {
			position: absolute;
			right: 0;
			top: 0;
			width: 150px;
			z-index: 10;
		}
	}

	/* H5移动端适配 */
	@media (max-width: 768px) {
		.news-container {
			width: 100% !important;
			padding: 16px !important;
			padding-right: 16px !important;
			margin: 0 !important;
			position: relative !important;
			box-sizing: border-box !important;
		}

		.search-form {
			display: flex !important;
			align-items: center !important;
			justify-content: center !important;
			gap: 8px !important;
			width: 100% !important;
			max-width: none !important;
			margin: 10px 0 !important;
			padding: 6px 12px !important;
			background: #fff !important;
			border: 2px solid #FE6917 !important;
			border-radius: 12px !important;
			box-shadow: 0 2px 6px rgba(0,0,0,0.1) !important;
			box-sizing: border-box !important;
		}

		.search-input {
			flex: 1 !important;
			margin: 0 !important;
			min-width: 0 !important;
			max-width: 250px !important;

			::v-deep .el-form-item__content {
				width: 100% !important;
			}

			.el-input {
				width: 100% !important;

				.el-input__inner {
					width: 100% !important;
					border: none !important;
					background: transparent !important;
					padding: 6px 10px !important;
					height: 32px !important;
					line-height: 32px !important;
					font-size: 14px !important;

					&:focus {
						border: none !important;
						box-shadow: none !important;
					}
				}
			}
		}

		.search-btn {
			flex-shrink: 0 !important;
			margin: 0 !important;

			::v-deep .el-button {
				border-radius: 8px !important;
				padding: 6px 12px !important;
				height: 32px !important;
				line-height: 1.4 !important;
				font-size: 12px !important;
			}
		}

		.category-mobile {
			flex-wrap: wrap !important;
			padding: 15px 0 !important;
			gap: 10px !important;
			justify-content: flex-start !important;
		}

		.category-mobile .item {
			padding: 10px 18px !important;
			margin: 0 !important;
			font-size: 13px !important;
			line-height: 1.4 !important;
			border-radius: 20px !important;
			flex: none !important;
			min-height: 40px !important;
			display: flex !important;
			align-items: center !important;
			justify-content: center !important;
		}

		.news-list-mobile {
			margin-top: 15px !important;
		}

		.news-item {
			margin: 0 0 16px 0 !important;
			padding: 16px !important;
			border-radius: 12px !important;
			display: flex !important;
			flex-direction: column !important;
			gap: 15px !important;
		}

		.news-image {
			width: 100% !important;
			height: 180px !important;
			order: 1 !important;
		}

		.news-content {
			order: 2 !important;
			min-height: auto !important;
		}

		.news-title {
			font-size: 15px !important;
			line-height: 1.4 !important;
			margin-bottom: 8px !important;
		}

		.news-intro {
			font-size: 13px !important;
			line-height: 1.5 !important;
			color: #666 !important;
			margin-bottom: 12px !important;
		}

		.news-meta {
			flex-wrap: wrap !important;
			gap: 12px !important;
			margin-bottom: 0 !important;
		}

		.news-tag {
			position: static !important;
			order: 3 !important;
			align-self: flex-start !important;
			top: auto !important;
			right: auto !important;
			margin: 0 !important;
		}

		.meta-item {
			font-size: 12px !important;
		}

		.news-tag {
			padding: 4px 12px !important;
			font-size: 11px !important;
			border-radius: 12px !important;
			order: 4 !important;
			align-self: flex-start !important;
		}

		/* 触摸交互优化 */
		.news-item:active {
			transform: scale(0.98);
			transition: transform 0.1s;
		}

		.el-button:active {
			transform: scale(0.98);
			transition: transform 0.1s;
		}

		/* 分页器适配 */
		.el-pagination,
		#pagination.el-pagination {
			margin: 20px 0 !important;
			display: flex !important;
			justify-content: center !important;
			align-items: center !important;
			flex-wrap: wrap !important;
			width: 100% !important;
			text-align: center !important;
		}

		.el-pagination .btn-prev,
		.el-pagination .btn-next,
		.el-pagination .el-pager .number,
		#pagination.el-pagination .btn-prev,
		#pagination.el-pagination .btn-next,
		#pagination.el-pagination .el-pager .number {
			min-width: 40px !important;
			min-height: 40px !important;
			margin: 2px !important;
		}

		#pagination.el-pagination .el-pager {
			display: flex !important;
			justify-content: center !important;
			flex-wrap: wrap !important;
		}

		/* 防止输入缩放 */
		input, select, textarea {
			font-size: 16px !important;
		}

		/* 禁用hover效果 */
		.index-pv1 .animation-box:hover {
			transform: none !important;
			background: #fff !important;
			color: #000 !important;
		}

		/* 热门信息区域适配 */
		.hot-section {
			position: static !important;
			width: 100% !important;
			right: auto !important;
			margin: 20px 0 !important;
			border-radius: 12px !important;
			overflow: hidden !important;
		}

		.hot-title {
			font-size: 15px !important;
			line-height: 44px !important;
			border-radius: 0 !important;
		}

		.hot-content > div {
			margin: 8px 0 0 0 !important;
			padding: 12px !important;
			border-radius: 8px !important;
		}

		.hot-content img {
			height: 80px !important;
			border-radius: 6px !important;
		}

		.hot-content > div > div {
			font-size: 13px !important;
		}

		/* 最新动态区域适配 */
		.latest-news {
			margin: 20px 0 !important;
			border-radius: 12px !important;
			overflow: hidden !important;
		}

		.latest-title {
			font-size: 15px !important;
			line-height: 44px !important;
			text-align: center !important;
			padding: 0 20px !important;
		}

		.latest-content {
			flex-direction: column !important;
			padding: 15px 16px !important;
			gap: 12px !important;
		}

		.latest-item {
			width: 100% !important;
			padding: 12px !important;
			border-radius: 8px !important;
			box-shadow: 0 2px 8px rgba(0,0,0,0.1) !important;
		}

		.latest-image {
			height: 150px !important;
			border-radius: 6px !important;
		}

		.latest-item-title {
			font-size: 14px !important;
			line-height: 1.4 !important;
			padding: 8px 0 !important;
			text-align: left !important;
		}

		.latest-item-date {
			font-size: 12px !important;
			color: #666 !important;
			text-align: left !important;
			padding: 0 !important;
		}
	}
</style>
