const menu = {
	list() {
		return [{
			"backMenu": [{
				"child": [{
					"allButtons": ["新增", "查看", "修改", "删除"],
					"appFrontIcon": "cuIcon-pay",
					"buttons": ["新增", "查看", "修改", "删除"],
					"menu": "学生",
					"menuJump": "列表",
					"tableName": "yonghu"
				}],
				"menu": "学生管理"
			}, {
				"child": [{
					"allButtons": ["新增", "查看", "修改", "删除"],
					"appFrontIcon": "cuIcon-vipcard",
					"buttons": ["新增", "查看", "修改", "删除"],
					"menu": "教师",
					"menuJump": "列表",
					"tableName": "jiaoshi"
				}],
				"menu": "教师管理"
			}, {
				"child": [{
					"allButtons": ["新增", "查看", "修改", "删除"],
					"appFrontIcon": "cuIcon-copy",
					"buttons": ["新增", "查看", "修改", "删除"],
					"menu": "资料类型",
					"menuJump": "列表",
					"tableName": "ziliaoleixing"
				}],
				"menu": "资料类型管理"
			}, {
				"child": [{
					"allButtons": ["新增", "查看", "修改", "删除", "查看评论"],
					"appFrontIcon": "cuIcon-wenzi",
					"buttons": ["新增", "查看", "修改", "删除", "查看评论"],
					"menu": "学习资料",
					"menuJump": "列表",
					"tableName": "xuexiziliao"
				}],
				"menu": "学习资料管理"
			}, {
				"child": [{
					"allButtons": ["新增", "查看", "修改", "删除", "组卷", "调查统计"],
					"appFrontIcon": "cuIcon-copy",
					"buttons": ["新增", "查看", "修改", "删除", "组卷", "调查统计"],
					"menu": "在线考试管理",
					"tableName": "exampaper"
				},{
					"allButtons": ["新增", "查看", "修改", "删除", "导出", "打印"],
					"appFrontIcon": "cuIcon-rank",
					"buttons": ["新增", "查看", "修改", "删除"],
					"menu": "试题管理",
					"tableName": "examquestion"
				},{
					"allButtons": ["新增", "查看", "修改", "删除", "导出", "打印"],
					"appFrontIcon": "cuIcon-addressbook",
					"buttons": ["新增", "查看", "修改", "删除"],
					"menu": "试题库管理",
					"tableName": "examquestionbank"
				}],
				"menu": "考试管理"
			}, {
				"child": [{
					"allButtons": ["新增", "查看", "修改", "删除"],
					"appFrontIcon": "cuIcon-news",
					"buttons": ["新增", "查看", "修改", "删除"],
					"menu": "通知公告",
					"tableName": "news"
				}, {
					"allButtons": ["新增", "查看", "修改", "删除"],
					"appFrontIcon": "cuIcon-news",
					"buttons": ["新增", "查看", "修改", "删除"],
					"menu": "通知公告分类",
					"tableName": "newstype"
				}],
				"menu": "系统管理"
			}, {
				"child": [{
					"allButtons": ["新增", "查看", "修改", "删除", "导出", "打印", "批卷"],
					"appFrontIcon": "cuIcon-pic",
					"buttons": ["查看"],
					"menu": "考试记录",
					"tableName": "examrecord"
				}, {
					"allButtons": ["新增", "查看", "修改", "删除"],
					"appFrontIcon": "cuIcon-explore",
					"buttons": ["查看"],
					"menu": "错题本",
					"tableName": "examfailrecord"
				}],
				"menu": "考试管理"
			}],
			"frontMenu": [{
				"child": [{
					"allButtons": ["新增", "查看", "修改", "删除", "查看评论"],
					"appFrontIcon": "cuIcon-pic",
					"buttons": ["查看", "查看评论"],
					"menu": "学习资料列表",
					"menuJump": "列表",
					"tableName": "xuexiziliao"
				}],
				"menu": "学习资料模块"
			}, {
				"child": [{
					"allButtons": ["新增", "查看", "修改", "删除"],
					"appFrontIcon": "cuIcon-similar",
					"buttons": ["查看"],
					"menu": "考试信息列表",
					"menuJump": "列表",
					"tableName": "kaoshixinxi"
				}],
				"menu": "考试信息模块"
			}],
			"hasBackLogin": "是",
			"hasBackRegister": "否",
			"hasFrontLogin": "否",
			"hasFrontRegister": "否",
			"roleName": "管理员",
			"tableName": "users"
		}, {
			"backMenu": [],
			"frontMenu": [{
				"child": [{
					"allButtons": ["新增", "查看", "修改", "删除", "查看评论"],
					"appFrontIcon": "cuIcon-pic",
					"buttons": ["查看", "查看评论"],
					"menu": "学习资料列表",
					"menuJump": "列表",
					"tableName": "xuexiziliao"
				}],
				"menu": "学习资料模块"
			}, {
				"child": [{
					"allButtons": ["新增", "查看", "修改", "删除"],
					"appFrontIcon": "cuIcon-similar",
					"buttons": ["查看"],
					"menu": "考试信息列表",
					"menuJump": "列表",
					"tableName": "kaoshixinxi"
				}],
				"menu": "考试信息模块"
			}],
			"hasBackLogin": "否",
			"hasBackRegister": "否",
			"hasFrontLogin": "是",
			"hasFrontRegister": "是",
			"roleName": "用户",
			"tableName": "yonghu"
		}, {
			"backMenu": [{
				"child": [{
					"allButtons": ["新增", "查看", "修改", "删除", "查看评论"],
					"appFrontIcon": "cuIcon-wenzi",
					"buttons": ["新增", "查看", "修改", "删除", "查看评论"],
					"menu": "学习资料",
					"menuJump": "列表",
					"tableName": "xuexiziliao"
				}],
				"menu": "学习资料管理"
			}, {
				"child": [{
					"allButtons": ["新增", "查看", "修改", "删除", "组卷", "调查统计"],
					"appFrontIcon": "cuIcon-copy",
					"buttons": ["新增", "查看", "修改", "删除", "组卷"],
					"menu": "在线考试管理",
					"tableName": "exampaper"
				},{
					"allButtons": ["新增", "查看", "修改", "删除", "导出", "打印"],
					"appFrontIcon": "cuIcon-rank",
					"buttons": ["新增", "查看", "修改", "删除"],
					"menu": "试题管理",
					"tableName": "examquestion"
				},{
					"allButtons": ["新增", "查看", "修改", "删除", "导出", "打印"],
					"appFrontIcon": "cuIcon-addressbook",
					"buttons": ["新增", "查看", "修改", "删除"],
					"menu": "试题库管理",
					"tableName": "examquestionbank"
				}],
				"menu": "在线考试管理"
			}, {
				"child": [{
					"allButtons": ["新增", "查看", "修改", "删除", "导出", "打印", "批卷"],
					"appFrontIcon": "cuIcon-pic",
					"buttons": ["查看", "批卷"],
					"menu": "考试记录",
					"tableName": "examrecord"
				}, {
					"allButtons": ["新增", "查看", "修改", "删除"],
					"appFrontIcon": "cuIcon-explore",
					"buttons": ["查看"],
					"menu": "错题本",
					"tableName": "examfailrecord"
				}],
				"menu": "考试管理"
			}],
			"frontMenu": [{
				"child": [{
					"allButtons": ["新增", "查看", "修改", "删除", "查看评论"],
					"appFrontIcon": "cuIcon-pic",
					"buttons": ["查看", "查看评论"],
					"menu": "学习资料列表",
					"menuJump": "列表",
					"tableName": "xuexiziliao"
				}],
				"menu": "学习资料模块"
			}, {
				"child": [{
					"allButtons": ["新增", "查看", "修改", "删除"],
					"appFrontIcon": "cuIcon-similar",
					"buttons": ["查看"],
					"menu": "考试信息列表",
					"menuJump": "列表",
					"tableName": "kaoshixinxi"
				}],
				"menu": "考试信息模块"
			}],
			"hasBackLogin": "是",
			"hasBackRegister": "是",
			"hasFrontLogin": "否",
			"hasFrontRegister": "否",
			"roleName": "教师",
			"tableName": "jiaoshi"
		}]
	}
}
export default menu;