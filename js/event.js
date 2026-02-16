console.log("js external")

function makeYellow(){
            document.body.style.backgroundColor = 'yellow'
        }

  function makeRed(){
      document.body.style.backgroundColor = 'red'
    }

const btnMakeCyan = document.getElementById('btn-make-cyan');
        btnMakeCyan.onclick = function(){
            document.body.style.backgroundColor = 'cyan'
        }

const btnMakePink = document.getElementById('btn-make-pink')
        btnMakePink.onclick = makePink;
        function makePink(){
            document.body.style.backgroundColor = 'pink'
        }

document.getElementById('btn-make-green')
        .addEventListener('click', function(){
            document.body.style.backgroundColor = 'green'
        })