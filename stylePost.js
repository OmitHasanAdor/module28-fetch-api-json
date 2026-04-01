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

posts.forEach(post => {
    // console.log(post)
    const div =document.createElement('div')
    div.innerHTML=`
    <div class="postCard">
    <h2>${post.title}</h2>
    <p>${post.body}</p>
</div>
    `
    postCont.appendChild(div)
});
}