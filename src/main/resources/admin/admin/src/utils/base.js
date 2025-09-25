const base = {
    get() {
        return {
            url : "http://localhost:8080/springboot3ogiiv49/",
            name: "springboot3ogiiv49",
            // 退出到首页链接
            indexUrl: 'http://localhost:8080/springboot3ogiiv49/front/dist/index.html'
        };
    },
    getProjectName(){
        return {
            projectName: "在线考试管理系统"
        } 
    }
}
export default base
