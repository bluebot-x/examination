<template>
  <div class="exam-container">
    <div
      class="section-title"
      :style="{
        margin: '0 auto',
        color: '#fff',
        textAlign: 'center',
        background: 'url(http://codegen.caihongy.cn/20240120/777684ebe3104d3cb040057bea6e001c.png) center center/100% 100% no-repeat',
        width: '100%',
        fontSize: '18px',
        lineHeight: '54px',
      }"
    >
      在线考试
    </div>
    <!-- 移动端卡片布局 -->
    <div class="mobile-exam-list" v-show="isMobile">
      <div class="exam-card" v-for="(item, index) in tableData" :key="index">
        <div class="exam-info">
          <h3 class="exam-name">{{ item.name }}</h3>
          <div class="exam-details">
            <span class="exam-time">考试时长: {{ item.time }}分钟</span>
            <span class="exam-date">创建时间: {{ item.addtime }}</span>
          </div>
        </div>
        <div class="exam-action">
          <el-button type="success" size="medium" @click="handleExam(index, item)">开始考试</el-button>
        </div>
      </div>
    </div>
    <!-- 桌面端表格布局 -->
    <el-table :data="tableData" style="width: 100%" v-show="!isMobile">
      <el-table-column label="在线考试名称" prop="name"> </el-table-column>
      <el-table-column label="考试时长">
        <template slot-scope="scope"> {{ scope.row.time }}分钟 </template>
      </el-table-column>
      <el-table-column label="创建时间" prop="addtime"> </el-table-column>
      <el-table-column label="操作" width="150">
        <template slot-scope="scope">
          <el-button type="success" size="mini" @click="handleExam(scope.$index, scope.row)">考试</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-pagination
      background
      id="pagination"
      class="pagination"
      :pager-count="7"
      :page-size="pageSize"
      :page-sizes="pageSizes"
      prev-text="<"
      next-text=">"
      :hide-on-single-page="false"
      :layout="['prev', 'pager', 'next'].join()"
      :total="total"
      :style="{ padding: '0', margin: '10px auto', whiteSpace: 'nowrap', color: '#333', textAlign: 'center', width: '100%', fontWeight: '500' }"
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
        tableData: [],
        total: 1,
        pageSize: 5,
        pageSizes: [10, 20, 30, 50],
        totalPage: 1,
        isMobile: false,
      }
    },

    created() {
      this.getExamList(1)
      this.checkMobile()
      window.addEventListener('resize', this.checkMobile)
    },
    beforeDestroy() {
      window.removeEventListener('resize', this.checkMobile)
    },
    computed: {
      username() {
        return localStorage.getItem('username')
      },
    },
    methods: {
      getExamList(page) {
        this.$http
          .get('exampaper/list', {
            params: {
              page,
              limit: this.pageSize,
              status: 1,
            },
          })
          .then(res => {
            if (res.data.code == 0) {
              let arr = []
              for (let x in res.data.data.list) {
                if (res.data.data.list[x].usernames) {
                  console.log(res.data.data.list[x].usernames.indexOf(this.username))
                  if (res.data.data.list[x].usernames.indexOf(this.username) != -1) {
                    arr.push(res.data.data.list[x])
                  }
                } else {
                  arr.push(res.data.data.list[x])
                }
              }
              this.tableData = arr
              this.total = res.data.data.total
              this.pageSize = res.data.data.pageSize
              this.totalPage = res.data.data.totalPage
              this.pageSizes = [this.pageSize, this.pageSize * 2, this.pageSize * 3, this.pageSize * 5]
            }
          })
      },
      curChange(page) {
        this.getExamList(page)
      },
      prevClick(page) {
        this.getExamList(page)
      },
      nextClick(page) {
        this.getExamList(page)
      },
      handleExam(index, row) {
        this.$router.push({
          path: '/exam',
          query: {
            id: row.id,
            time: row.time,
          },
        })
      },
      checkMobile() {
        this.isMobile = window.innerWidth <= 768
      },
    },
  }
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
  .exam-container {
    width: 90%;
    padding: 20px;
    margin: 10px auto;
    position: relative;
    background: #fff;
    box-sizing: border-box;
  }

  .section {
    width: 900px;
    margin: 0 auto;
  }

  /* 移动端卡片布局 */
  .mobile-exam-list {
    margin-top: 20px;
  }

  .exam-card {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20px;
    margin-bottom: 15px;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    border: 1px solid #eee;
  }

  .exam-info {
    flex: 1;
  }

  .exam-name {
    font-size: 16px;
    color: #333;
    margin: 0 0 10px 0;
    font-weight: 500;
  }

  .exam-details {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }

  .exam-time, .exam-date {
    font-size: 13px;
    color: #666;
  }

  .exam-action {
    flex-shrink: 0;
    margin-left: 15px;
  }

  /* H5移动端适配 */
  @media (max-width: 768px) {
    .exam-container {
      width: 100%;
      padding: 4vw;
      margin: 0;
    }

    .section-title {
      font-size: 16px !important;
      line-height: 48px !important;
    }

    .exam-card {
      flex-direction: column;
      align-items: flex-start;
      padding: 16px;
      margin-bottom: 12px;
    }

    .exam-info {
      width: 100%;
      margin-bottom: 15px;
    }

    .exam-name {
      font-size: 15px;
    }

    .exam-action {
      width: 100%;
      margin-left: 0;
    }

    .exam-action .el-button {
      width: 100%;
      min-height: 44px;
      font-size: 16px;
    }

    /* 分页器适配 */
    .el-pagination {
      width: 100% !important;
      padding: 10px 0 !important;
      margin: 20px 0 !important;
      text-align: center !important;
      display: flex !important;
      justify-content: center !important;
      align-items: center !important;
      min-height: 50px !important;
    }

    .el-pagination .el-pager {
      display: flex !important;
      justify-content: center !important;
      align-items: center !important;
    }

    .el-pagination .btn-prev,
    .el-pagination .btn-next,
    .el-pagination .el-pager li {
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      min-width: 40px !important;
      min-height: 40px !important;
      vertical-align: middle !important;
    }

    /* 触摸交互优化 */
    .exam-card:active {
      transform: scale(0.98);
      transition: transform 0.1s;
    }

    .el-button:active {
      transform: scale(0.98);
      transition: transform 0.1s;
    }

    /* 滚动优化 */
    .mobile-exam-list {
      -webkit-overflow-scrolling: touch;
    }

    /* 防止缩放 */
    input, select, textarea {
      font-size: 16px !important;
    }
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

  #pagination.el-pagination ::v-deep .btn-prev,
  #pagination.el-pagination ::v-deep .btn-next,
  #pagination.el-pagination ::v-deep .el-pager li {
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    vertical-align: middle !important;
  }

  #pagination.el-pagination ::v-deep .btn-prev {
    border: none;
    border-radius: 30px;
    padding: 0;
    margin: 0 5px;
    color: #fff;
    background: #3554a4;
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
    background: #3554a4;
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
    color: #c0c4cc;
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
    color: #c0c4cc;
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
    background: #cbcbcb;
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
    background: #fe6917;
    text-align: center;
    min-width: 30px;
    height: 28px;
  }

  #pagination.el-pagination ::v-deep .el-pager .number.active {
    cursor: default;
    padding: 0 4px;
    margin: 0 5px;
    color: #fff;
    display: inline-block;
    vertical-align: top;
    font-size: 13px;
    line-height: 28px;
    border-radius: 30px;
    background: #fe6917;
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
    border: 1px solid #dcdfe6;
    cursor: pointer;
    padding: 0 25px 0 8px;
    color: #606266;
    display: inline-block;
    font-size: 13px;
    line-height: 28px;
    border-radius: 3px;
    outline: 0;
    background: #fff;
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
    color: #c0c4cc;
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
    border: 1px solid #dcdfe6;
    cursor: pointer;
    padding: 0 3px;
    color: #606266;
    display: inline-block;
    font-size: 14px;
    line-height: 28px;
    border-radius: 3px;
    outline: 0;
    background: #fff;
    width: 100%;
    text-align: center;
    height: 28px;
  }
</style>
