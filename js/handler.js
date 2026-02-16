 document.getElementById('btn-title')
        .addEventListener('click', function(){
            
            const pageTitleElement = document.getElementById('page-title');
            pageTitleElement.innerText = 'Title Has been changed'
        })

  document.getElementById('btn-login')
       .addEventListener('click', function(){
        // console.log('logged')
        const userInfoElement = document.getElementById('user-info');
        userInfoElement.innerText = 'User has been login'
       })

document.getElementById('btn-submit')
     .addEventListener('click', function(){
        // console.log('clicked')
    
        const inputName = document.getElementById('input-name');
        const name = inputName.value;
        // console.log(name)

        const userP = document.getElementById('user-p');
        userP.innerText = name;
     })