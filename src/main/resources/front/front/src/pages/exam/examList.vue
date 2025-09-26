<template>
<div class="exam-list-container" :style='{"width":"80%","padding":"20px","margin":"10px auto","position":"relative","background":"#fff"}'>
    <el-button :style='{"border":"0","cursor":"pointer","padding":"0 10px","margin":"0 auto 10px","outline":"none","color":"#fff","borderRadius":"10px","background":"#FE6917","width":"40%","lineHeight":"40px","fontSize":"14px","height":"40px"}' type="warning" size="mini" @click="backClick" class="el-icon-back">返回</el-button>
    <div class="section-title" :style='{"margin":"0 auto","color":"#fff","textAlign":"center","background":"url(http://codegen.caihongy.cn/20240120/777684ebe3104d3cb040057bea6e001c.png) center center/100% 100% no-repeat","width":"100%","fontSize":"20px","lineHeight":"54px"}'>考试</div>

    <!-- 移动端卡片布局 -->
    <div class="mobile-exam-record-list" v-show="isMobile">
      <div class="exam-record-card" v-for="(item, index) in tableData" :key="index">
        <div class="record-info">
          <h3 class="exam-name">{{ item.papername }}</h3>
          <div class="record-details">
            <div class="score-info">
              <span class="label">考试得分:</span>
              <el-tag v-if="item.myscore==0&&item.ismark==0" type="danger">{{item.myscore}}</el-tag>
              <el-tag v-else-if="item.myscore>0&&item.ismark==0" type="success">{{item.myscore}}</el-tag>
              <el-tag v-else-if="item.ismark>0" type="warning">批阅中</el-tag>
            </div>
            <div class="accuracy-info" v-if="item.ismark==0">
              <span class="label">准确率:</span>
              <el-tag type="success">{{(item.accuracy * 100).toFixed(0)}}%</el-tag>
              <span class="label">错误率:</span>
              <el-tag type="danger">{{((1 - Number(item.accuracy)) * 100).toFixed(0)}}%</el-tag>
            </div>
          </div>
        </div>
        <div class="record-actions">
          <el-button type="danger" size="small" @click="handleView(index, item)">查看</el-button>
          <el-button v-if="isAuth('examrecord','批卷')&&item.ismark>0" type="primary" size="small" @click="gradeClick(item)">批卷</el-button>
        </div>
      </div>
    </div>

    <!-- 桌面端表格布局 -->
    <el-table
      :data="tableData"
      style="width: 100%"
      v-show="!isMobile">
      <el-table-column
        label="在线考试名称"
        prop="papername">
      </el-table-column>
      <el-table-column
        label="考试得分">
        <template slot-scope="scope">
            <el-tag v-if="scope.row.myscore==0&&scope.row.ismark==0" type="danger">{{scope.row.myscore}}</el-tag>
            <el-tag v-else-if="scope.row.myscore>0&&scope.row.ismark==0" type="success">{{scope.row.myscore}}</el-tag>
            <el-tag v-else-if="scope.row.ismark>0" type="warning">批阅中</el-tag>
        </template>
      </el-table-column>
      <el-table-column
        label="准确率">
        <template slot-scope="scope">
           <el-tag type="success" v-if="scope.row.ismark==0">{{(scope.row.accuracy * 100).toFixed(0)}}%</el-tag>
           <el-tag type="warning" v-if="scope.row.ismark>0">/</el-tag>
        </template>
      </el-table-column>
      <el-table-column
        label="错误率">
        <template slot-scope="scope">
            <el-tag type="danger" v-if="scope.row.ismark==0">{{((1 - Number(scope.row.accuracy)) * 100).toFixed(0)}}%</el-tag>
            <el-tag type="warning" v-if="scope.row.ismark>0">/</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="150">
        <template slot-scope="scope">
			<el-button
				type="danger"
				size="mini"
				@click="handleView(scope.$index, scope.row)">查看</el-button>
			<el-button v-if="isAuth('examrecord','批卷')&&scope.row.ismark>0" type="primary" size="mini" @click="gradeClick(scope.row)">
				批卷
			</el-button>
        </template>
      </el-table-column>
    </el-table>
	
	<el-pagination
		background
		id="pagination" class="pagination"
		:pager-count="5"
		:page-size="pageSize"
		:page-sizes="pageSizes"
		prev-text="<"
		next-text=">"
		:hide-on-single-page="false"
		:layout='["prev","pager","next"].join()'
		:total="total"
		:style='{"padding":"0","margin":"10px auto","whiteSpace":"nowrap","color":"#333","textAlign":"center","width":"100%","maxWidth":"100vw","fontWeight":"500"}'
		@current-change="curChange"
		@prev-click="prevClick"
		@next-click="nextClick"
		></el-pagination>
	<el-dialog title="批卷" :visible.sync="gradeVisible" fullscreen>
		<el-card v-for="(item,index) in gradeList" :key="index" style="width: 90%;margin: 10px auto">
			<div style="padding: 20px;box-sizing:border-box;border-bottom:1px solid #eee">
				{{index + 1}}、{{item.questionname}} （ {{item.score}} ） 				<el-tag type="success" v-if="item.type==0">单选题</el-tag>
				<el-tag type="warning" v-if="item.type==1">多选题</el-tag>
				<el-tag type="info" v-if="item.type==2">判断题</el-tag>
				<el-tag type="primary" v-if="item.type==3">填空题</el-tag>
				<el-tag type="danger" v-if="item.type==4">主观题</el-tag>
			</div>
			<div style="padding: 10px;box-sizing:border-box">
				考生答案：{{item.myanswer}}
			</div>
			<div style="padding: 10px;box-sizing:border-box" v-if="item.type!=4">
				正确答案：{{item.answer}}
			</div>
			<div style="padding: 20px;box-sizing:border-box">
				解析：{{item.analysis}}
			</div>
			<div style="padding: 20px;box-sizing:border-box;display:flex;align-items:center" v-if="item.type==4">
				评分：<el-input-number v-model="item.myscore" :min="0" :max="item.score"></el-input-number>
			</div>
		</el-card>
		<span slot="footer" class="dialog-footer">
			<el-button @click="gradeVisible=false">取 消</el-button>
			<el-button type="primary" @click="gradeSave">确 定</el-button>
		</span>
	</el-dialog>
</div>
</template>

<script>
  export default {
    data() {
      return {
		  layouts: '',
        tableData: [],
        total: 1,
        pageSize: 10,
		pageSizes: [10,20,30,50],
        totalPage: 1,
		gradeList: [],
		gradeVisible: false,
		isMobile: false
      }
    },
    created() {
      this.getExamList(1);
      this.checkMobile();
      window.addEventListener('resize', this.checkMobile);
    },
    beforeDestroy() {
      window.removeEventListener('resize', this.checkMobile);
    },
    methods: {
      backClick() {
          this.$router.push('/index/center')
      },
      getExamList(page) {
        this.$http.get('examrecord/groupby', {params: {page, limit: this.pageSize, userid: localStorage.getItem('frontUserid')}}).then(res => {
          if (res.data.code == 0) {
            this.tableData = res.data.data.list;
            this.total = res.data.data.total;
            this.pageSize = res.data.data.pageSize;
            this.totalPage = res.data.data.totalPage;
			this.pageSizes = [this.pageSize, this.pageSize*2, this.pageSize*3, this.pageSize*5];
          }
        });
      },
      curChange(page) {
        this.getExamList(page);
      },
      prevClick(page) {
        this.getExamList(page);
      },
      nextClick(page) {
        this.getExamList(page);
      },
      handleView(index, row) {
        this.$router.push({path: '/index/examRecord/1', query: {paperid: row.paperid}})
      },
	  
		// 批卷
		gradeClick(row) {
			this.$http.get('examrecord/page',{params:{page:1,limit:100,paperid:row.paperid,userid:row.userid}}).then(res=>{
				if (res.data.code == 0) {
					for(let x in res.data.data.list){
						if(res.data.data.list[x].type==4){
							res.data.data.list[x].myscore = 0
						}
					}
					this.gradeList = res.data.data.list
					this.gradeVisible = true
				}
			})
		},
		gradeSave(){
			for(let i in this.gradeList){
				this.updaterecord(this.gradeList[i])
			}
			this.$message({
				message: "批卷成功",
				type: "success",
				duration: 1500,
				onClose: () => {
					this.getDataList()
					this.gradeVisible = false
				}
			});
		},
		updaterecord(item) {
			item.ismark = 1
			this.$http.post('examrecord/update',item).then(res=>{})
		},
		checkMobile() {
			this.isMobile = window.innerWidth <= 768;
		},
    }
  }
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
  .section {
    width: 900px;
    margin: 0 auto;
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

  // H5移动端适配
  @media (max-width: 768px) {
    // 整体容器宽度修复
    .exam-list-container {
      width: 100% !important;
      padding: 4vw !important;
      margin: 0 !important;
      box-sizing: border-box !important;
    }

    // 移动端卡片布局
    .mobile-exam-record-list {
      margin-top: 20px;
      width: 100%;
      box-sizing: border-box;
    }

    .exam-record-card {
      display: flex;
      flex-direction: column;
      padding: 16px;
      margin-bottom: 15px;
      background: #fff;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      border: 1px solid #eee;
      width: 100%;
      box-sizing: border-box;
    }

    .record-info {
      margin-bottom: 15px;
    }

    .exam-name {
      font-size: 16px;
      color: #333;
      margin: 0 0 12px 0;
      font-weight: 500;
      line-height: 1.4;
    }

    .record-details {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .score-info, .accuracy-info {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }

    .label {
      font-size: 13px;
      color: #666;
      white-space: nowrap;
    }

    .record-actions {
      display: flex;
      gap: 10px;
      justify-content: flex-end;
    }

    .record-actions .el-button {
      flex: none;
      min-height: 36px;
      padding: 8px 16px;
      font-size: 13px;
    }
    // 整体容器
    div[style*="width:80%"] {
      width: 95% !important;
      padding: 10px !important;
      margin: 5px auto !important;
    }

    // 返回按钮
    .el-button[style*="width:40%"] {
      width: 100px !important;
      height: 36px !important;
      line-height: 36px !important;
      font-size: 13px !important;
      margin-bottom: 15px !important;
    }

    // 标题
    .section-title {
      font-size: 16px !important;
      line-height: 44px !important;
      margin-bottom: 15px !important;
    }

    // 表格适配
    .el-table {
      font-size: 12px !important;

      .el-table__header th {
        padding: 8px 4px !important;
        font-size: 12px !important;
      }

      .el-table__body td {
        padding: 8px 4px !important;
        font-size: 12px !important;
      }

      .el-button {
        padding: 4px 8px !important;
        font-size: 11px !important;
        height: 28px !important;
        line-height: 18px !important;
      }

      .el-tag {
        font-size: 11px !important;
        padding: 2px 6px !important;
        height: auto !important;
        line-height: 1.2 !important;
      }
    }

    // 分页器移动端优化
    #pagination.el-pagination {
      .el-pager {
        li {
          min-width: 28px !important;
          height: 28px !important;
          line-height: 28px !important;
          font-size: 12px !important;
          margin: 0 2px !important;
        }
      }

      .btn-prev, .btn-next {
        min-width: 28px !important;
        height: 28px !important;
        line-height: 28px !important;
        font-size: 12px !important;
      }

      ::v-deep .el-pagination__total {
        font-size: 11px !important;
        margin: 0 5px 0 0 !important;
      }
    }
  }

  @media (max-width: 480px) {
    // 移动端卡片布局优化
    .exam-record-card {
      padding: 12px;
      margin-bottom: 12px;
    }

    .exam-name {
      font-size: 15px;
      margin-bottom: 10px;
    }

    .score-info, .accuracy-info {
      gap: 6px;
    }

    .label {
      font-size: 12px;
    }

    .record-actions {
      gap: 8px;
    }

    .record-actions .el-button {
      flex: 1;
      min-height: 40px;
      font-size: 14px;
      padding: 10px 12px;
    }

    // 超小屏幕优化
    .exam-list-container {
      width: 100% !important;
      padding: 3vw !important;
    }

    .el-table {
      // 隐藏部分列以节省空间
      .el-table-column:nth-child(3),
      .el-table-column:nth-child(4) {
        display: none !important;
      }
    }

    #pagination.el-pagination {
      .el-pager {
        li {
          min-width: 24px !important;
          height: 24px !important;
          line-height: 24px !important;
          font-size: 11px !important;
          margin: 0 1px !important;
        }
      }

      .btn-prev, .btn-next {
        min-width: 24px !important;
        height: 24px !important;
        line-height: 24px !important;
        font-size: 11px !important;
      }
    }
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
</style>
