const currentUser = getCurrentUser();
if (!currentUser) {
  window.location.href = 'login.html';
}

let postForm = document.getElementById('postForm')
postForm.addEventListener('submit', post)

async function post(e){
    e.preventDefault()
    const user = getCurrentUser();
    if(!user){
        window.location.href = 'login.html';
        return;
    }
    let postContent = document.getElementById('postContent').value;
    let typeOfWriting = document.getElementById('writingType').value

    const userPost = {
        userID: user.userID,
        postContent: postContent,
        typeOfWriting: typeOfWriting
    }

    console.log(userPost);

    try {
    // Verify '/posts/createPost' matches how post.js is mounted in index.js / app.js
    const savedPost = await fetchData('/posts/createPost', userPost, 'POST');
    console.log('Saved post:', savedPost);
    postForm.reset();
  } catch (err) {
    console.error('Post error:', err.message);
    alert(err.message);
  }
    
}


