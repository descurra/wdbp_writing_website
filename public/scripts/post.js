let postForm = document.getElementById('postForm')
postForm.addEventListener('submit', post)

function post(e){
    e.preventDefault()
    let postContent = document.getElementById('item').value;
    let typeOfWriting = document.getElementById('item').value

    const userPost = {
        postContent: postContent,
        typeOfWriting: typeOfWriting
    }

    console.log(userPost);
    
}


