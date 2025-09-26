<template>
  <div class="storeup-container" :style="{ width: '80%', padding: '20px', margin: '10px auto', position: 'relative', background: '#fff' }">
    <el-button
      :style="{
        border: '0',
        cursor: 'pointer',
        padding: '0 10px',
        margin: '0 auto 10px',
        outline: 'none',
        color: '#fff',
        borderRadius: '10px',
        background: '#FE6917',
        width: '40%',
        lineHeight: '40px',
        fontSize: '14px',
        height: '40px',
      }"
      type="warning"
      size="mini"
      @click="backClick"
      class="el-icon-back"
      >返回</el-button
    >
    <div
      v-if="storeupType == 1"
      class="section-title"
      :style="{
        margin: '0 auto',
        color: '#fff',
        textAlign: 'center',
        background: 'url(http://codegen.caihongy.cn/20240120/777684ebe3104d3cb040057bea6e001c.png) center center/100% 100% no-repeat',
        width: '100%',
        fontSize: '20px',
        lineHeight: '54px',
      }"
    >
      我的收藏
    </div>
    <el-form :inline="true" :model="formSearch" class="formSearch" :style='{"border":"2px solid #FE6917","padding":"8px 16px","boxShadow":"0 2px 8px rgba(0,0,0,0.1)","margin":"16px auto","alignItems":"center","borderRadius":"16px","flexWrap":"wrap","background":"#fff","display":"flex","justifyContent":"center","height":"auto","maxWidth":"600px"}'>
      <el-form-item class="search-input" :style='{"margin":"0","flex":"1"}'>
        <el-input v-model="formSearch.name" placeholder="名称"></el-input>
      </el-form-item>
      <el-form-item class="search-btn">
        <el-button type="primary" @click="getStoreupList(1)" :style='{"cursor":"pointer","border":"0","padding":"8px 16px","margin":"0","outline":"none","color":"#fff","borderRadius":"10px","background":"#FE6917","width":"auto","fontSize":"14px","lineHeight":"1.4","height":"auto"}'>查询</el-button>
      </el-form-item>
    </el-form>
    <el-row :gutter="20">
      <el-col :span="6" v-for="(item, index) in storeupList" :key="index" @click.native="toDetail(item)">
        <el-card :body-style="{ padding: '0px', cursor: 'pointer' }">
          <el-image v-if="item.picture && item.picture.substr(0, 4) == 'http'" :src="item.picture" fit="fill" class="image"></el-image>
          <el-image v-else :src="baseUrl + item.picture" fit="fill" class="image"></el-image>
          <div style="padding: 14px">
            <span v-if="item.remark">{{ item.name }}</span>
            <span v-if="!item.remark">{{ item.name }}</span>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-pagination
      background
      id="pagination"
      class="pagination"
      :pager-count="5"
      :page-size="pageSize"
      :page-sizes="pageSizes"
      prev-text="<"
      next-text=">"
      :hide-on-single-page="false"
      :layout="['prev', 'pager', 'next'].join()"
      :total="total"
      :style="{
        padding: '0',
        margin: '10px auto',
        whiteSpace: 'nowrap',
        color: '#333',
        textAlign: 'center',
        width: '100%',
        maxWidth: '100vw',
        fontWeight: '500',
      }"
      @current-change="curChange"
      @prev-click="prevClick"
      @next-click="nextClick"
    ></el-pagination>
  </div>
</template>

<script>
  import config from '@/config/config'
  export default {
    data() {
      return {
        layouts: '',
        baseUrl: config.baseUrl,
        formSearch: {
          name: '',
        },
        storeupType: 1,
        storeupList: [],
        total: 1,
        pageSize: 8,
        pageSizes: [10, 20, 30, 50],
        totalPage: 1,
      }
    },
    created() {
      this.storeupType = localStorage.getItem('storeupType')
      this.getStoreupList(1)
    },
    methods: {
      backClick() {
        this.$router.push('/index/center')
      },
      getStoreupList(page) {
        let params = { page, limit: this.pageSize, type: this.storeupType, userid: localStorage.getItem('frontUserid'), sort: 'addtime', order: 'desc' }
        let searchWhere = {}
        if (this.formSearch.name != '') searchWhere.name = '%' + this.formSearch.name + '%'
        this.$http.get('storeup/list', { params: Object.assign(params, searchWhere) }).then(res => {
          if (res.data.code == 0) {
            this.storeupList = res.data.data.list
            this.total = res.data.data.total
            this.pageSize = res.data.data.pageSize
            this.pageSizes = [this.pageSize, this.pageSize * 2, this.pageSize * 3, this.pageSize * 5]
            this.totalPage = res.data.data.totalPage
          }
        })
      },
      curChange(page) {
        this.getStoreupList(page)
      },
      prevClick(page) {
        this.getStoreupList(page)
      },
      nextClick(page) {
        this.getStoreupList(page)
      },
      toDetail(item) {
        this.$router.push({ path: `/index/${item.tablename}Detail`, query: { id: item.refid } })
      },
    },
  }
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
  .section {
    width: 900px;
    margin: 0 auto;
  }

  .formSearch {
    margin: 16px auto !important;
    display: flex !important;
    align-items: center !important;
    gap: 12px !important;
    background: #fff !important;
    border: 2px solid #FE6917 !important;
    border-radius: 16px !important;
    padding: 8px 16px !important;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1) !important;
    max-width: 600px !important;
    text-align: right;

    .search-input {
      flex: 1 !important;
      min-width: 0 !important;
      margin: 0 !important;

      ::v-deep .el-form-item__content {
        width: 100% !important;
      }

      ::v-deep .el-input {
        width: 100% !important;

        .el-input__inner {
          width: 100% !important;
          border: none !important;
          background: transparent !important;
          padding: 8px 12px !important;
          font-size: 14px !important;
          height: 36px !important;
          line-height: 36px !important;
          box-sizing: border-box !important;
          color: #333 !important;
          border-radius: 0 !important;

          &:focus {
            border: none !important;
            box-shadow: none !important;
          }

          &:hover {
            border: none !important;
          }
        }
      }
    }

    .search-btn {
      flex-shrink: 0 !important;
      margin: 0 !important;

      ::v-deep .el-button {
        cursor: pointer !important;
        border: 0 !important;
        padding: 8px 16px !important;
        margin: 0 !important;
        outline: none !important;
        color: #fff !important;
        border-radius: 10px !important;
        background: #FE6917 !important;
        width: auto !important;
        font-size: 14px !important;
        height: 36px !important;
        line-height: 1.4 !important;

        &:hover {
          background: #E55A15 !important;
          border: 0 !important;
        }

        &:focus {
          background: #FE6917 !important;
          border: 0 !important;
        }
      }
    }
  }

  .image {
    height: 233px;
    width: 100%;
    display: block;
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

  // H5移动端适配
  @media (max-width: 768px) {
    // 整体容器宽度修复
    .storeup-container {
      width: 100% !important;
      padding: 4vw !important;
      margin: 0 !important;
      box-sizing: border-box !important;
    }

    // 返回按钮
    .el-button[style*='width:40%'] {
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

    // 搜索表单 - 卡片样式
    .formSearch {
      display: flex !important;
      justify-content: center !important;
      align-items: center !important;
      gap: 8px !important;
      margin: 10px 0 15px 0 !important;
      padding: 6px 12px !important;
      background: #fff !important;
      border: 2px solid #FE6917 !important;
      border-radius: 12px !important;
      box-shadow: 0 2px 6px rgba(0,0,0,0.1) !important;
      box-sizing: border-box !important;

      .search-input {
        flex: 1 !important;
        min-width: 0 !important;
        margin: 0 !important;
        max-width: 250px !important;

        ::v-deep .el-form-item__content {
          width: 100% !important;
        }

        ::v-deep .el-input {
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
          cursor: pointer !important;
          border: 0 !important;
          padding: 6px 12px !important;
          margin: 0 !important;
          outline: none !important;
          color: #fff !important;
          border-radius: 8px !important;
          background: #FE6917 !important;
          width: auto !important;
          font-size: 12px !important;
          height: 32px !important;
          line-height: 1.4 !important;

          &:hover {
            background: #E55A15 !important;
          }

          &:focus {
            background: #FE6917 !important;
          }
        }
      }

      .el-form-item {
        margin-bottom: 0 !important;
        margin-right: 0 !important;
      }
    }

    // 卡片网格 - 移动端改为2列
    .el-row {
      .el-col-6 {
        width: 48% !important;
        margin: 1% !important;
      }

      .el-card {
        margin-bottom: 15px !important;

        .image {
          height: 150px !important;
        }

        div[style*='padding: 14px'] {
          padding: 10px !important;
          font-size: 13px !important;
          line-height: 1.3 !important;
        }
      }
    }

    // 分页器移动端优化
    #pagination.el-pagination {
      ::v-deep .el-pager {
        .number {
          margin: 0 2px !important;
          padding: 0 6px !important;
          min-width: 28px !important;
          height: 28px !important;
          line-height: 28px !important;
          font-size: 12px !important;
        }
      }

      ::v-deep .btn-prev,
      ::v-deep .btn-next {
        min-width: 28px !important;
        height: 28px !important;
        line-height: 28px !important;
        font-size: 12px !important;
        margin: 0 2px !important;
      }

      ::v-deep .btn-prev:disabled,
      ::v-deep .btn-next:disabled {
        min-width: 28px !important;
        height: 28px !important;
        line-height: 28px !important;
      }

      ::v-deep .el-pagination__total {
        font-size: 11px !important;
        margin: 0 5px 0 0 !important;
      }
    }
  }

  @media (max-width: 480px) {
    // 超小屏幕优化
    .storeup-container {
      width: 100% !important;
      padding: 3vw !important;
    }

    .formSearch {
      display: flex !important;
      justify-content: center !important;
      align-items: center !important;
      gap: 6px !important;
      margin: 8px 0 12px 0 !important;
      padding: 4px 8px !important;
      background: #fff !important;
      border: 2px solid #FE6917 !important;
      border-radius: 10px !important;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1) !important;
      box-sizing: border-box !important;

      .search-input {
        flex: 1 !important;
        min-width: 0 !important;
        margin: 0 !important;

        ::v-deep .el-form-item__content {
          width: 100% !important;
        }

        ::v-deep .el-input {
          width: 100% !important;

          .el-input__inner {
            width: 100% !important;
            border: none !important;
            background: transparent !important;
            padding: 4px 8px !important;
            height: 28px !important;
            line-height: 28px !important;
            font-size: 13px !important;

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
          cursor: pointer !important;
          border: 0 !important;
          padding: 4px 8px !important;
          margin: 0 !important;
          outline: none !important;
          color: #fff !important;
          border-radius: 6px !important;
          background: #FE6917 !important;
          width: auto !important;
          font-size: 11px !important;
          height: 28px !important;
          line-height: 1.4 !important;

          &:hover {
            background: #E55A15 !important;
          }

          &:focus {
            background: #FE6917 !important;
          }
        }
      }

      .el-form-item {
        margin-bottom: 0 !important;
        margin-right: 0 !important;
      }
    }

    .el-row {
      .el-col-6 {
        width: 98% !important;
        margin: 1% !important;
      }

      .el-card {
        .image {
          height: 120px !important;
        }

        div[style*='padding: 14px'] {
          padding: 8px !important;
          font-size: 12px !important;
        }
      }
    }

    #pagination.el-pagination {
      ::v-deep .el-pager {
        .number {
          min-width: 24px !important;
          height: 24px !important;
          line-height: 24px !important;
          font-size: 11px !important;
          margin: 0 1px !important;
          padding: 0 4px !important;
        }
      }

      ::v-deep .btn-prev,
      ::v-deep .btn-next {
        min-width: 24px !important;
        height: 24px !important;
        line-height: 24px !important;
        font-size: 11px !important;
      }

      ::v-deep .btn-prev:disabled,
      ::v-deep .btn-next:disabled {
        min-width: 24px !important;
        height: 24px !important;
        line-height: 24px !important;
      }
    }
  }
</style>

<style>
/* 全局样式确保覆盖Element UI */
.formSearch .el-input .el-input__inner {
  border: none !important;
  background: transparent !important;
  height: 36px !important;
  line-height: 36px !important;
  padding: 8px 12px !important;
  font-size: 14px !important;
  color: #333 !important;
  border-radius: 0 !important;
  box-sizing: border-box !important;
}

.formSearch .el-input .el-input__inner:focus {
  border: none !important;
  box-shadow: none !important;
}

.formSearch .el-input .el-input__inner:hover {
  border: none !important;
}

.formSearch .el-button {
  cursor: pointer !important;
  border: 0 !important;
  padding: 8px 16px !important;
  margin: 0 !important;
  outline: none !important;
  color: #fff !important;
  border-radius: 10px !important;
  background: #FE6917 !important;
  width: auto !important;
  font-size: 14px !important;
  height: 36px !important;
  line-height: 1.4 !important;
}

.formSearch .el-button:hover {
  background: #E55A15 !important;
  border: 0 !important;
}

.formSearch .el-button:focus {
  background: #FE6917 !important;
  border: 0 !important;
}
</style>
