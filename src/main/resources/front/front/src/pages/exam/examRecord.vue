<template>
<div class="exam-record-container" :style='{"width":"80%","padding":"20px","margin":"10px auto","position":"relative","background":"#fff"}'>
    <el-button :style='{"border":"0","cursor":"pointer","padding":"0 10px","margin":"0 auto 10px","outline":"none","color":"#fff","borderRadius":"10px","background":"#FE6917","width":"40%","lineHeight":"40px","fontSize":"14px","height":"40px"}' type="warning" size="mini" @click="backClick" class="el-icon-back">返回</el-button>
    <div class="section-title" :style='{"margin":"0 auto","color":"#fff","textAlign":"center","background":"url(http://codegen.caihongy.cn/20240120/777684ebe3104d3cb040057bea6e001c.png) center center/100% 100% no-repeat","width":"100%","fontSize":"20px","lineHeight":"54px"}'>{{title}}</div>

    <!-- 移动端卡片布局 -->
    <div class="mobile-record-list" v-show="isMobile">
      <div class="record-card" v-for="(item, index) in tableData" :key="index">
        <div class="card-header">
          <span class="question-number">第{{ index + 1 }}题</span>
          <el-tag type="success" v-if="item.type==0">单选题</el-tag>
          <el-tag type="warning" v-if="item.type==1">多选题</el-tag>
          <el-tag type="info" v-if="item.type==2">判断题</el-tag>
          <el-tag type="primary" v-if="item.type==3">填空题</el-tag>
          <el-tag type="danger" v-if="item.type==4">主观题</el-tag>
          <span class="score">{{ item.score }}分</span>
        </div>
        <div class="card-body">
          <div class="question-title">{{ item.questionname }}</div>
          <div class="answer-section">
            <div class="answer-item">
              <span class="answer-label">正确答案:</span>
              <span class="answer-value correct">{{ item.right }}</span>
            </div>
            <div class="answer-item">
              <span class="answer-label">考生答案:</span>
              <span class="answer-value user">{{ item.myanswer }}</span>
            </div>
          </div>
        </div>
        <div class="card-footer">
          <span class="paper-name">{{ item.papername }}</span>
          <span class="final-score" :class="item.myscore > 0 ? 'pass' : 'fail'">
            得分: {{ item.myscore }}分
          </span>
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
        label="试题"
        prop="questionname">
      </el-table-column>
	  <el-table-column
		prop="type"
		label="试题类型"
	  >
		<template slot-scope="scope">
		  <el-tag type="success" v-if="scope.row.type==0">单选题</el-tag>
		  <el-tag type="warning" v-if="scope.row.type==1">多选题</el-tag>
		  <el-tag type="info" v-if="scope.row.type==2">判断题</el-tag>
		  <el-tag type="primary" v-if="scope.row.type==3">填空题</el-tag>
		  <el-tag type="danger" v-if="scope.row.type==4">主观题</el-tag>
		</template>
	  </el-table-column>
      <el-table-column
        label="分值">
        <template slot-scope="scope">
            {{ scope.row.score }}分
        </template>
      </el-table-column>
      <el-table-column
        label="正确答案"
        prop="right">
      </el-table-column>
      <el-table-column
        label="考生答案"
        prop="myanswer">
      </el-table-column>
      <el-table-column
        label="考试得分">
        <template slot-scope="scope">
            {{ scope.row.myscore }}分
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
	
</div>
</template>

<script>
  export default {
    data() {
      return {
		  layouts: '',
        title: '考试记录',
        tableData: [],
        total: 1,
        pageSize: 10,pageSizes: [10,20,30,50],
        totalPage: 1,
        isMobile: false
      }
    },
    created() {
      this.getExamRecord(1);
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
      getExamRecord(page) {
        let otherParams = {};
        if (this.$route.params.type == 0) {
          this.title = '错题本';
          otherParams.myscore = 0;
		  otherParams.ismark = 1
        }
        this.$http.get('examrecord/list', {params: Object.assign({page, limit: this.pageSize, paperid: this.$route.query.paperid, userid: localStorage.getItem('frontUserid')}, otherParams)}).then(res => {
          if (res.data.code == 0) {
			  let arr = []
			  for(let x in res.data.data.list){
			  	if(res.data.data.list[x].type==0||res.data.data.list[x].type==2){
			  		arr = JSON.parse(res.data.data.list[x].options)
			  		for(let i in arr){
			  			if(res.data.data.list[x].answer == arr[i].code){
			  				res.data.data.list[x].right = arr[i].text
			  			}
			  		}
			  	}else if(res.data.data.list[x].type==1){
			  		arr = JSON.parse(res.data.data.list[x].options)
			  		res.data.data.list[x].answer.split(',').forEach(item=>{
			  			for(let i in arr){
			  				if (item == arr[i].code) {
			  					if (res.data.data.list[x].right) {
			  						res.data.data.list[x].right += ','
			  						res.data.data.list[x].right = res.data.data.list[x].right + arr[i].text
			  					}else{
			  						res.data.data.list[x].right = arr[i].text
			  					}
			  				}
			  			}
			  		})
			  	}else if(res.data.data.list[x].type==3){
			  		res.data.data.list[x].right = res.data.data.list[x].answer
			  	}else if(res.data.data.list[x].type==4){
			  		res.data.data.list[x].right = '略'
			  	}
			  }
            this.tableData = res.data.data.list;
            this.total = res.data.data.total;
            this.pageSize = res.data.data.pageSize;
            this.totalPage = res.data.data.totalPage;
			this.pageSizes = [this.pageSize, this.pageSize*2, this.pageSize*3, this.pageSize*5];
          }
        });
      },
      curChange(page) {
        this.getExamRecord(page);
      },
      prevClick(page) {
        this.getExamRecord(page);
      },
      nextClick(page) {
        this.getExamRecord(page);
      },
      handleView(index, row) {
        this.$router.push({path: '/index/examRecord', query: {id: row.id}})
      },
      checkMobile() {
        this.isMobile = window.innerWidth <= 768;
      }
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
    .exam-record-container {
      width: 100% !important;
      padding: 4vw !important;
      margin: 0 !important;
      box-sizing: border-box !important;
    }

    // 移动端卡片布局
    .mobile-record-list {
      margin-top: 20px;
      width: 100%;
      box-sizing: border-box;
    }

    .record-card {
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

    .card-header {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 12px;
      padding-bottom: 10px;
      border-bottom: 1px solid #f0f0f0;
    }

    .question-number {
      font-size: 14px;
      font-weight: 600;
      color: #3554A4;
    }

    .score {
      margin-left: auto;
      font-size: 14px;
      font-weight: 600;
      color: #FE6917;
    }

    .card-body {
      margin-bottom: 12px;
    }

    .question-title {
      font-size: 14px;
      color: #333;
      line-height: 1.6;
      margin-bottom: 12px;
      padding: 10px;
      background: #f8f9fa;
      border-radius: 4px;
    }

    .answer-section {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .answer-item {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }

    .answer-label {
      font-size: 12px;
      color: #666;
      font-weight: 500;
    }

    .answer-value {
      font-size: 13px;
      padding: 8px;
      border-radius: 4px;
      line-height: 1.5;
    }

    .answer-value.correct {
      background: #f0f9ff;
      color: #1890ff;
      border: 1px solid #d6e4ff;
    }

    .answer-value.user {
      background: #fff7e6;
      color: #fa8c16;
      border: 1px solid #ffd591;
    }

    .card-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 10px;
      border-top: 1px solid #f0f0f0;
      gap: 10px;
    }

    .paper-name {
      font-size: 12px;
      color: #999;
      flex: 1;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .final-score {
      font-size: 14px;
      font-weight: 600;
      white-space: nowrap;
    }

    .final-score.pass {
      color: #52c41a;
    }

    .final-score.fail {
      color: #ff4d4f;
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

    // 表格适配 - 错题本表格列较多，需要特殊处理
    .el-table {
      font-size: 11px !important;

      .el-table__header th {
        padding: 6px 2px !important;
        font-size: 11px !important;
        line-height: 1.2 !important;
      }

      .el-table__body td {
        padding: 6px 2px !important;
        font-size: 11px !important;
        line-height: 1.3 !important;
        word-break: break-all !important;
      }

      .el-tag {
        font-size: 10px !important;
        padding: 1px 4px !important;
        height: auto !important;
        line-height: 1.1 !important;
      }

      // 试题列隐藏部分文本
      .el-table-column[prop="questionname"] .cell {
        max-width: 80px !important;
        overflow: hidden !important;
        text-overflow: ellipsis !important;
        white-space: nowrap !important;
      }

      // 答案列优化
      .el-table-column[prop="right"] .cell,
      .el-table-column[prop="myanswer"] .cell {
        max-width: 60px !important;
        overflow: hidden !important;
        text-overflow: ellipsis !important;
        white-space: nowrap !important;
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

      ::v-deep .btn-prev, ::v-deep .btn-next {
        min-width: 28px !important;
        height: 28px !important;
        line-height: 28px !important;
        font-size: 12px !important;
        margin: 0 2px !important;
      }

      ::v-deep .el-pagination__total {
        font-size: 11px !important;
        margin: 0 5px 0 0 !important;
      }
    }
  }

  @media (max-width: 480px) {
    // 超小屏幕优化
    .exam-record-container {
      width: 100% !important;
      padding: 3vw !important;
    }

    .el-table {
      // 隐藏不重要的列
      .el-table__header-wrapper .el-table__header .has-gutter tr th:nth-child(3),
      .el-table__header-wrapper .el-table__header .has-gutter tr th:nth-child(4),
      .el-table__header-wrapper .el-table__header .has-gutter tr th:nth-child(5),
      .el-table__body-wrapper .el-table__body tbody tr td:nth-child(3),
      .el-table__body-wrapper .el-table__body tbody tr td:nth-child(4),
      .el-table__body-wrapper .el-table__body tbody tr td:nth-child(5) {
        display: none !important;
      }

      .el-table__header th {
        padding: 4px 1px !important;
        font-size: 10px !important;
      }

      .el-table__body td {
        padding: 4px 1px !important;
        font-size: 10px !important;
      }

      .el-tag {
        font-size: 9px !important;
        padding: 1px 3px !important;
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

      ::v-deep .btn-prev, ::v-deep .btn-next {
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
