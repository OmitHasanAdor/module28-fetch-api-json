const loadPost=()=>{
const url='https://jsonplaceholder.typicode.com/posts';
fetch(url)
.then((res)=>res.json())
.then((json)=>{
    console.log(json)
    DisplayPost(json)
})

}

const DisplayPost =(posts)=>{
const postCont=document.getElementById('postCont')
postCont.innerHTML=''

posts.forEach(post  => {
    // console.log(post)
    const li =document.createElement('li')
    li.innerText=post.title
    postCont.appendChild(li)
});
}