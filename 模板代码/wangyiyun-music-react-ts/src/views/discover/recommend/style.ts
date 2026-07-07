import styled from 'styled-components'

export const RecommendWrapper = styled.div``

export const RecommendSection = styled.div`
  border: 1px solid #d3d3d3;
  background-image: url(${require('@/assets/img/wrap-bg.png')});
  display: flex;
`

// 左侧内容
export const RecommendLeft = styled.div`
  padding: 20px;
  width: 729px;
  box-sizing: border-box;
`

// 右侧内容
export const RecommendRight = styled.div`
  margin-left: 1px;
  width: 250px;
`
