        function aminate(){
            playGame()
        }

        function calculateTotal(){
           const inputElement = document.querySelector('.js-cost-input');
           console.log(inputElement.value);
        }

        let score = JSON.parse(localStorage.getItem('score'))||{
                wins:0,
                loses: 0,
                ties:0
            };

        updateScoreElement();
        

        function playGame(playerMove){
            const computerMove=pickComp();

            let result='';

            if(playerMove==='Scissors'){
                if(computerMove==='Rock'){
                    result='You lose.';
                }
                else if(computerMove==='Paper'){
                    result='You win.';

                }
                else if(computerMove==='Scissors'){
                    result='Tie.';

                }
            }
            else if(playerMove==='Paper'){
                if(computerMove==='Rock'){
                    result='You win.';
                }
                else if(computerMove==='Paper'){
                    result='Tie.';
                }
                else if(computerMove==='Scissors'){
                    result='You lose.';
                }
            }
            else if(playerMove==='Rock'){
                if(computerMove==='Rock'){
                    result='Tie.';
                }
                else if(computerMove==='Paper'){
                    result='You lose.';
                }
                else if(computerMove==='Scissors'){
                    result='You win.';
                }
            }

            if(result==='You win.'){
                score.wins+=1;
            }
            else if (result==='You lose.'){
                score.loses+=1;
            }
            else if(result==='Tie.'){
                score.ties+=1;
            }
            localStorage.setItem('score',JSON.stringify(score));
    
            updateScoreElement();
                document.querySelector('.js-moves').
                innerHTML= result;
                document.querySelector('.js-result').
                innerHTML=`You
        <img src="img/${playerMove}-emoji.png" alt="" srcset="" class="move-icon">
        <img src="img/${computerMove}-emoji.png" alt="" class="move-icon">
        Computer`;

            /*alert(`You picked ${playerMove}. Computer picked ${computerMove}. ${result}
            Wins:${score.wins}, lose: ${score.loses}, ties: ${score.ties}`)
            */
        }
        function updateScoreElement(){
            document.querySelector('.js-score')
            .innerHTML =`Wins:${score.wins}, lose: ${score.loses}, ties: ${score.ties}`
        }
        
        
        function pickComp(){
            let computerMove='';      
            const randomNumber=Math.random();   

            if(randomNumber>= 0 && randomNumber<1/3){
                computerMove='Rock';
            }
            else if(randomNumber>= 1/3 && randomNumber<2/3){
                computerMove='Paper';
            }
            else if (randomNumber>= 2/3 && randomNumber<1){
                computerMove='Scissors';
            }
            return computerMove;
        }