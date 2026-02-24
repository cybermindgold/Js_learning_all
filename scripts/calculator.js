        let calcul=localStorage.getItem('calcul')|| '';

        function updateCalculation(value){
            calcul+=value;
            document.querySelector('.recap').innerHTML=calcul;
            console.log(calcul);
            localStorage.setItem('calcul',calcul);
        }
        function display(){
            document.querySelector('.recap').innerHTML=calcul;
        }