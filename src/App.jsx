/* eslint-disable */

import './App.css';
import {useState} from 'react'

function App() {

    let post = '강남 우동 맛집';
    let [글제목, b] = useState('남자 코트 추천');
    let [logo, setLogo] = useState('ReactBolog');
    let [따봉, 따봉변경] = useState(0);

    function 함수(){
      console.log(1);
    }

    let num = [1, 2];

    let[a, c] = [1, 2];

    // let a = num[0];
    // let c = num[1];

    return (
        <div className='App'>
            <div className='black-nav'>
                <h4>ReactBlog</h4>
            </div>
            <div className='list'>
                <h4>{ 글제목 } <span onClick={()=>{ 따봉변경(따봉+1) }}>좋아요</span> {따봉} </h4>
                <p>2월 17일 발행</p>
            </div>
        </div>
    );
}

export default App;