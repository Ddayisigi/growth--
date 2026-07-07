/// <reference types="react-scripts" />
//引入了node.js和react的类型定义，各种png、jpg、jpeg、gif、webp等图片文件的类型定义

declare namespace NodeJS {
  interface ProcessEnv {
    readonly REACT_APP_BASE_URL: string;
  }
}
