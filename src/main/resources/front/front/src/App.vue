<template>
  <router-view></router-view>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>
  * {
	  box-sizing: border-box;
  }

  html, body {
    width: 100%;
    height: 100%;
    margin: 0;
    padding: 0;
    /* H5移动端优化 */
    -webkit-text-size-adjust: 100%;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    /* 禁止选中文字 */
    -webkit-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    user-select: none;
    /* 禁止长按菜单 */
    -webkit-touch-callout: none;
    /* 禁止点击高亮 */
    -webkit-tap-highlight-color: transparent;
    /* 移动端滚动优化 */
    -webkit-overflow-scrolling: touch;
    overflow-scrolling: touch;
  }

  /* 允许表单元素和可编辑内容选中 */
  input, textarea, [contenteditable="true"] {
    -webkit-user-select: text;
    -moz-user-select: text;
    -ms-user-select: text;
    user-select: text;
  }

  /* H5移动端基础样式优化 */
  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Helvetica Neue', Helvetica, Arial, sans-serif;
    line-height: 1.5;
    background-color: #f8f9fa;
  }

  /* 移动端按钮和链接优化 */
  button, a, [role="button"] {
    min-height: 44px;
    min-width: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    -webkit-appearance: none;
    appearance: none;
  }

  /* 输入框移动端优化 */
  input, select, textarea {
    -webkit-appearance: none;
    appearance: none;
    border-radius: 0;
    font-size: 16px; /* 防止iOS缩放 */
  }

  /* Element UI 移动端优化 */
  .el-button {
    min-height: 44px !important;
    padding: 0 16px !important;
    touch-action: manipulation;
  }

  .el-input__inner {
    font-size: 16px !important; /* 防止iOS缩放 */
    min-height: 44px !important;
  }

  .el-select .el-input__inner {
    font-size: 16px !important;
    min-height: 44px !important;
  }

  .el-form-item__label {
    font-size: 16px !important;
    line-height: 1.4 !important;
  }

  /* 移动端尺寸适配 */
  @media (max-width: 768px) {
    .el-tabs__item {
      font-size: 16px !important;
      min-height: 44px !important;
    }

    .el-breadcrumb {
      line-height: 50px !important;
      font-size: 16px !important;
      padding: 0 4vw !important;
    }

    .el-dialog {
      width: 90% !important;
      margin: 5vh auto !important;
    }

    .el-message-box {
      width: 85% !important;
    }

    /* Quill编辑器移动端优化 */
    .ql-toolbar {
      border: 1px solid #ccc !important;
      position: sticky !important;
      top: 0 !important;
      z-index: 10 !important;
      background: #fff !important;
    }

    .ql-container {
      min-height: 200px !important;
      font-size: 16px !important;
    }

    .ql-editor {
      min-height: 200px !important;
      font-size: 16px !important;
      line-height: 1.6 !important;
    }
  }

  /* 小屏幕设备优化 */
  @media (max-width: 480px) {
    .el-dialog {
      width: 95% !important;
      margin: 2vh auto !important;
    }

    .el-message-box {
      width: 90% !important;
    }

    .el-breadcrumb {
      font-size: 14px !important;
      padding: 0 3vw !important;
    }
  }

  /* 横屏适配 */
  @media (orientation: landscape) and (max-height: 500px) {
    .el-dialog {
      margin: 2vh auto !important;
      max-height: 90vh !important;
      overflow-y: auto !important;
    }
  }

  [v-cloak]{
    display:none
  }

  /* 保留原有样式 */
  .el-loading-spinner .el-loading-text {
    color: #4169E1;
  }
  .el-loading-spinner .path {
    stroke: #4169E1;
  }

  /* 保留原有Quill编辑器样式 */

  .ql-editor {
    /*height: 500px;*/
  }
  .ql-snow .ql-tooltip[data-mode="link"]::before {
    content: "请输入链接地址:";
  }
  .ql-snow .ql-tooltip.ql-editing a.ql-action::after {
    border-right: 0px;
    content: "保存";
    padding-right: 0px;
  }
  .ql-snow .ql-tooltip[data-mode="video"]::before {
    content: "请输入视频地址:";
  }
  .ql-snow .ql-picker.ql-size .ql-picker-label::before,
  .ql-snow .ql-picker.ql-size .ql-picker-item::before {
    content: "14px";
  }
  .ql-snow .ql-picker.ql-size .ql-picker-label[data-value="small"]::before,
  .ql-snow .ql-picker.ql-size .ql-picker-item[data-value="small"]::before {
    content: "10px";
  }
  .ql-snow .ql-picker.ql-size .ql-picker-label[data-value="large"]::before,
  .ql-snow .ql-picker.ql-size .ql-picker-item[data-value="large"]::before {
    content: "18px";
  }
  .ql-snow .ql-picker.ql-size .ql-picker-label[data-value="huge"]::before,
  .ql-snow .ql-picker.ql-size .ql-picker-item[data-value="huge"]::before {
    content: "32px";
  }
  .ql-snow .ql-picker.ql-header .ql-picker-label::before,
  .ql-snow .ql-picker.ql-header .ql-picker-item::before {
    content: "文本";
  }
  .ql-snow .ql-picker.ql-header .ql-picker-label[data-value="1"]::before,
  .ql-snow .ql-picker.ql-header .ql-picker-item[data-value="1"]::before {
    content: "标题1";
  }
  .ql-snow .ql-picker.ql-header .ql-picker-label[data-value="2"]::before,
  .ql-snow .ql-picker.ql-header .ql-picker-item[data-value="2"]::before {
    content: "标题2";
  }
  .ql-snow .ql-picker.ql-header .ql-picker-label[data-value="3"]::before,
  .ql-snow .ql-picker.ql-header .ql-picker-item[data-value="3"]::before {
    content: "标题3";
  }
  .ql-snow .ql-picker.ql-header .ql-picker-label[data-value="4"]::before,
  .ql-snow .ql-picker.ql-header .ql-picker-item[data-value="4"]::before {
    content: "标题4";
  }
  .ql-snow .ql-picker.ql-header .ql-picker-label[data-value="5"]::before,
  .ql-snow .ql-picker.ql-header .ql-picker-item[data-value="5"]::before {
    content: "标题5";
  }
  .ql-snow .ql-picker.ql-header .ql-picker-label[data-value="6"]::before,
  .ql-snow .ql-picker.ql-header .ql-picker-item[data-value="6"]::before {
    content: "标题6";
  }
  .ql-snow .ql-picker.ql-font .ql-picker-label::before,
  .ql-snow .ql-picker.ql-font .ql-picker-item::before {
    content: "标准字体";
  }
  .ql-snow .ql-picker.ql-font .ql-picker-label[data-value="serif"]::before,
  .ql-snow .ql-picker.ql-font .ql-picker-item[data-value="serif"]::before {
    content: "衬线字体";
  }
  .ql-snow .ql-picker.ql-font .ql-picker-label[data-value="monospace"]::before,
  .ql-snow .ql-picker.ql-font .ql-picker-item[data-value="monospace"]::before {
    content: "等宽字体";
  }
</style>
